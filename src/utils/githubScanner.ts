import { MAX_NODES_PER_REPO } from './repoTrust';
import type { AtlasGraph } from './atlasLayout';

export interface GithubApiRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  fork: boolean;
  archived?: boolean;
  private?: boolean;
  size: number; // KB
  stargazers_count: number;
  created_at: string;
  pushed_at: string;
  owner?: { login?: string };
}

export type RepoQualityGrade = 'solid' | 'light' | 'low-signal';

export interface RepoQualityReport {
  grade: RepoQualityGrade;
  score: number;
  flags: string[];
  highlights: string[];
}

export interface ScannedGithubRepo {
  repo: GithubApiRepo;
  quality: RepoQualityReport;
  suggestedSkillIds: string[];
  matchReasons: string[];
  rootFiles: string[];
}

const TOY_NAME_PATTERNS = [
  /^hello[-_]?world/i,
  /^test([-_\d]*)$/i,
  /^tmp([-_\d]*)$/i,
  /^temp([-_\d]*)$/i,
  /^sandbox/i,
  /^playground/i,
  /^scratch/i,
  /^my[-_]?first/i,
  /^demo([-_\d]*)$/i,
  /^learning[-_]?git/i,
  /^git[-_]?test/i,
  /^starter[-_]?template/i,
  /^(tp|td|exo|ex)[-_]?\d+$/i,
];

const SOURCE_DIR_NAMES = new Set([
  'src',
  'lib',
  'app',
  'pkg',
  'cmd',
  'crates',
  'packages',
  'include',
  'core',
  'engine',
  'server',
  'client',
  'web',
  'api',
  'firmware',
  'rtl',
  'contracts',
  'notebooks',
  'scripts',
]);

/**
 * Evaluates repository substance to separate genuine engineering projects from
 * empty repos, unmodified forks, profile READMEs, and low-signal throwaway snippets.
 */
export function analyzeRepoQuality(
  repo: GithubApiRepo,
  rootFiles: string[] = []
): RepoQualityReport {
  let score = 62;
  const flags: string[] = [];
  const highlights: string[] = [];

  const lowerName = repo.name.toLowerCase();
  const ownerLogin = (repo.owner?.login ?? repo.full_name.split('/')[0] ?? '').toLowerCase();

  // 1. Unmodified fork check
  if (repo.fork) {
    score -= 48;
    flags.push('Forked repository (may not be original code)');
  }

  // 2. GitHub profile README or meta repo (owner/owner or .github)
  if (lowerName === ownerLogin || lowerName === '.github') {
    score -= 55;
    flags.push('Profile README / meta config repository');
  }

  // 3. Empty or tiny repo size / missing code language
  if (repo.size === 0) {
    score -= 60;
    flags.push('Empty repository (0 KB)');
  } else if (repo.size < 15) {
    score -= 40;
    flags.push(`Very small codebase (${repo.size} KB)`);
  } else if (repo.size >= 150) {
    score += 10;
    highlights.push('Substantial codebase');
  }

  if (!repo.language) {
    score -= 30;
    flags.push('No programming language detected');
  }

  // 4. Toy / sandbox / throwaway naming heuristic (only penalize strongly if small)
  if (TOY_NAME_PATTERNS.some((re) => re.test(lowerName)) && repo.size < 120) {
    score -= 35;
    flags.push('Sandbox / test / throwaway naming');
  }

  // 5. Commit lifespan check (created vs pushed)
  const createdMs = Date.parse(repo.created_at);
  const pushedMs = Date.parse(repo.pushed_at);
  const lifespanHours =
    Number.isFinite(createdMs) && Number.isFinite(pushedMs)
      ? Math.max(0, (pushedMs - createdMs) / 3600000)
      : 0;

  if (
    lifespanHours < 2 &&
    repo.size < 45 &&
    !(repo.description && repo.description.trim().length > 10) &&
    (!repo.topics || repo.topics.length === 0)
  ) {
    score -= 24;
    flags.push('Single-session undocumented snippet');
  } else if (lifespanHours >= 72) {
    score += 10;
    highlights.push('Multi-day iteration history');
  }

  if (repo.description && repo.description.trim().length >= 15) {
    score += 6;
  }
  if (repo.topics && repo.topics.length >= 2) {
    score += 6;
  }
  if (repo.stargazers_count >= 3) {
    score += 8;
    highlights.push(`${repo.stargazers_count} stars`);
  }

  // 6. Optional root file-structure inspection (deep signal)
  if (rootFiles.length > 0) {
    const lowerFiles = rootFiles.map((f) => f.toLowerCase());
    const hasReadme = lowerFiles.some((f) => f.startsWith('readme'));
    const hasTests = lowerFiles.some(
      (f) => f === 'test' || f === 'tests' || f === '__tests__' || f === 'spec' || f.includes('playwright') || f.includes('vitest')
    );
    const hasCi = lowerFiles.includes('.github');
    const hasSourceDir = lowerFiles.some((f) => SOURCE_DIR_NAMES.has(f));
    const hasManifest = lowerFiles.some((f) =>
      ['package.json', 'cargo.toml', 'pyproject.toml', 'go.mod', 'cmakelists.txt', 'makefile', 'pom.xml', 'build.gradle', 'dockerfile'].includes(f)
    );

    if (rootFiles.length <= 2 && !hasSourceDir && !hasManifest) {
      score -= 30;
      flags.push('Minimal structure (only 1–2 root files, no src/manifest)');
    } else {
      if (hasReadme) {
        score += 6;
        highlights.push('Documented README');
      }
      if (hasTests) {
        score += 12;
        highlights.push('Has test suite');
      }
      if (hasCi) {
        score += 8;
        highlights.push('Has CI workflows');
      }
      if (hasSourceDir && hasManifest) {
        score += 8;
        highlights.push('Structured project');
      }
    }
  }

  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const grade: RepoQualityGrade =
    clamped >= 55 && !repo.fork ? 'solid' : clamped >= 35 ? 'light' : 'low-signal';

  return { grade, score: clamped, flags, highlights };
}

interface MatchRule {
  skillId: string;
  weight: number;
  reason: string;
  languages?: string[];
  keywords?: string[];
  files?: string[];
}

const MATCH_RULES: MatchRule[] = [
  // Web & UI
  { skillId: 'web-js-ts', weight: 10, reason: 'TypeScript / JavaScript', languages: ['typescript', 'javascript'], files: ['tsconfig.json', 'package.json'] },
  { skillId: 'web-component-model', weight: 12, reason: 'Frontend UI framework', keywords: ['react', 'vue', 'svelte', 'angular', 'solidjs', 'frontend', 'ui'], files: ['vite.config.ts', 'vite.config.js'] },
  { skillId: 'web-canvas-svg', weight: 15, reason: 'Interactive Canvas / SVG / Viz', keywords: ['canvas', 'svg', 'd3', 'skill-tree', 'skill_tree', 'graph-viz', 'diagram', 'whiteboard'] },
  { skillId: 'web-rendering-strategies', weight: 14, reason: 'SSR / Next.js / Astro', keywords: ['nextjs', 'next.js', 'remix', 'astro', 'ssr'], files: ['next.config.js', 'next.config.mjs', 'next.config.ts'] },
  { skillId: 'web-http-apis', weight: 12, reason: 'Web APIs / REST / GraphQL', keywords: ['api', 'rest', 'graphql', 'trpc', 'backend', 'express', 'fastapi', 'nest'] },
  { skillId: 'web-wasm', weight: 15, reason: 'WebAssembly', keywords: ['wasm', 'webassembly', 'wasm-bindgen'] },
  { skillId: 'web-pwa-apis', weight: 13, reason: 'PWA / Offline Web', keywords: ['pwa', 'service-worker', 'offline'], files: ['manifest.webmanifest'] },

  // Systems & OS
  { skillId: 'sys-c-cpp-rust', weight: 11, reason: 'Systems language (Rust / C / C++)', languages: ['rust', 'c', 'c++', 'zig'], files: ['cargo.toml', 'cmakelists.txt'] },
  { skillId: 'sys-parsing-ast', weight: 16, reason: 'Compiler / Parser / AST', keywords: ['compiler', 'parser', 'lexer', 'ast', 'interpreter', 'lang', 'bytecode', 'llvm'] },
  { skillId: 'sys-custom-os', weight: 16, reason: 'OS / Kernel / Bootloader', keywords: ['kernel', 'osdev', 'operating-system', 'bootloader', 'ebpf', 'syscall', 'filesystem'] },
  { skillId: 'sys-emulators', weight: 16, reason: 'Hardware Emulator', keywords: ['emulator', 'chip8', 'gameboy', 'nes', 'riscv-emu', 'vm'] },
  { skillId: 'sys-gpu-compute', weight: 15, reason: 'CUDA / GPU Compute', languages: ['cuda'], keywords: ['cuda', 'triton', 'gpu', 'opencl', 'rocm'] },

  // Data & AI
  { skillId: 'ai-gateway', weight: 9, reason: 'Python / Data tooling', languages: ['python', 'jupyter notebook'], files: ['pyproject.toml', 'requirements.txt'] },
  { skillId: 'ai-neural-foundations', weight: 15, reason: 'Deep Learning / PyTorch', keywords: ['pytorch', 'tensorflow', 'jax', 'neural', 'deep-learning', 'autograd', 'cnn', 'vision', 'yolo'] },
  { skillId: 'ai-llm-engineering', weight: 16, reason: 'LLM / RAG / AI Agents', keywords: ['llm', 'rag', 'agent', 'openai', 'gemini', 'langchain', 'mcp', 'vllm', 'gpt', 'ollama'] },
  { skillId: 'ai-classical-ml', weight: 14, reason: 'Machine Learning / Statistics', keywords: ['machine-learning', 'sklearn', 'xgboost', 'kaggle', 'forecasting', 'data-science', 'ml'] },

  // Security & Crypto
  { skillId: 'sec-sym-asym', weight: 15, reason: 'Applied Cryptography', keywords: ['crypto', 'cipher', 'encryption', 'aes', 'tls', 'zk', 'zkp', 'snark', 'hash'] },
  { skillId: 'sec-web-appsec', weight: 15, reason: 'Security / Pentest / CTF', keywords: ['security', 'ctf', 'exploit', 'pentest', 'owasp', 'fuzz', 'reverse-engineering', 'ghidra', 'pwn'] },

  // Cloud & Distributed
  { skillId: 'cloud-containers-ci', weight: 12, reason: 'Docker / Containers', languages: ['dockerfile'], keywords: ['docker', 'container', 'ci-cd'], files: ['dockerfile', 'docker-compose.yml', 'compose.yaml'] },
  { skillId: 'cloud-kubernetes', weight: 15, reason: 'Kubernetes / Cloud Native', keywords: ['kubernetes', 'k8s', 'helm', 'argocd', 'operator'] },
  { skillId: 'cloud-iac', weight: 15, reason: 'Infrastructure as Code', languages: ['hcl'], keywords: ['terraform', 'opentofu', 'pulumi', 'ansible', 'iac'], files: ['main.tf', 'terraform.tf'] },
  { skillId: 'cloud-consensus', weight: 16, reason: 'Distributed Systems / Raft / Kafka', keywords: ['raft', 'paxos', 'distributed', 'consensus', 'kafka', 'grpc', 'crdt', 'microservice'] },
  { skillId: 'cloud-tcp-ip', weight: 14, reason: 'Networking / Proxy / Go', languages: ['go'], keywords: ['proxy', 'tcp', 'udp', 'http', 'dns', 'quic', 'network', 'socket', 'vpn'] },

  // Algorithms & Theory
  { skillId: 'algo-graphs', weight: 14, reason: 'Algorithms / Graphs / Pathfinding', keywords: ['algorithm', 'algorithms', 'graph', 'dijkstra', 'astar', 'pathfinding', 'leetcode', 'competitive', 'data-structures'] },
  { skillId: 'algo-sql-relational', weight: 14, reason: 'Databases / SQL / Storage', languages: ['sql'], keywords: ['sql', 'postgres', 'postgresql', 'sqlite', 'database', 'dbms', 'lsm', 'btree', 'duckdb', 'redis'] },
  { skillId: 'algo-proof-assistants', weight: 16, reason: 'Formal Methods / Functional', languages: ['lean', 'coq', 'haskell', 'ocaml'], keywords: ['lean4', 'coq', 'tla+', 'formal', 'type-theory', 'lambda'] },

  // Graphics & Media
  { skillId: 'gfx-gpu-apis', weight: 16, reason: '3D Graphics / Shaders / Vulkan', languages: ['glsl', 'wgsl', 'hlsl'], keywords: ['vulkan', 'opengl', 'webgpu', 'webgl', 'threejs', 'shader', 'raytracer', 'path-tracer', '3d'] },
  { skillId: 'gfx-game-loop-ecs', weight: 15, reason: 'Game Engine / Simulation', languages: ['gdscript', 'c#'], keywords: ['game', 'gamedev', 'bevy', 'godot', 'unity', 'unreal', 'ecs', 'physics', 'simulation'] },
  { skillId: 'gfx-video-codecs', weight: 15, reason: 'Audio / Video / DSP', keywords: ['ffmpeg', 'audio', 'synth', 'dsp', 'fft', 'webrtc', 'streaming', 'video'] },

  // Embedded & IoT
  { skillId: 'emb-baremetal', weight: 16, reason: 'Embedded / Microcontrollers', keywords: ['stm32', 'esp32', 'arduino', 'embedded', 'firmware', 'rtos', 'zephyr', 'rp2040', 'bare-metal'] },
  { skillId: 'emb-hdl', weight: 16, reason: 'FPGA / Verilog / Hardware', languages: ['verilog', 'systemverilog', 'vhdl'], keywords: ['fpga', 'verilog', 'riscv', 'pcb', 'kicad', 'asic'] },
  { skillId: 'emb-ros2', weight: 16, reason: 'Robotics / IoT / SLAM', keywords: ['ros', 'ros2', 'robotics', 'slam', 'drone', 'iot', 'mqtt', 'lora'] },

  // Engineering & Pro Tools
  { skillId: 'eng-testing-pyramid', weight: 12, reason: 'Automated Testing / QA', keywords: ['playwright', 'pytest', 'vitest', 'testing', 'e2e', 'k6'], files: ['playwright.config.ts', 'vitest.config.ts', 'pytest.ini'] },
  { skillId: 'eng-cli-design', weight: 13, reason: 'CLI / Developer Tooling', keywords: ['cli', 'tui', 'terminal', 'dotfiles', 'devtools', 'linter'] },
  { skillId: 'eng-git-mastery', weight: 9, reason: 'CI / Open-Source Workflow', files: ['.github'] },
];

/**
 * Maps a GitHub repository to up to MAX_NODES_PER_REPO (3) best-matching CS Atlas skill IDs.
 */
export function suggestSkillsForRepo(
  repo: GithubApiRepo,
  rootFiles: string[],
  graph: AtlasGraph
): { skillIds: string[]; reasons: string[] } {
  const lang = (repo.language ?? '').toLowerCase();
  const text = `${repo.name} ${repo.description ?? ''} ${(repo.topics ?? []).join(' ')}`.toLowerCase();
  const lowerFiles = new Set(rootFiles.map((f) => f.toLowerCase()));

  const scored: Array<{ skillId: string; score: number; reason: string }> = [];

  for (const rule of MATCH_RULES) {
    if (!graph.nodeMap[rule.skillId]) continue;
    let pts = 0;

    if (rule.languages && lang && rule.languages.includes(lang)) {
      pts += rule.weight;
    }
    if (rule.keywords) {
      let kwHits = 0;
      for (const kw of rule.keywords) {
        // Word-boundary-friendly match so short words like "go" or "ml" don't false-match inside longer words
        const re = new RegExp(`(^|[^a-z0-9])${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9]|$)`, 'i');
        if (re.test(text)) kwHits += 1;
      }
      if (kwHits > 0) {
        pts += rule.weight + Math.min(8, kwHits * 3);
      }
    }
    if (rule.files) {
      for (const f of rule.files) {
        if (lowerFiles.has(f)) pts += rule.weight * 0.7;
      }
    }

    if (pts > 0) {
      scored.push({ skillId: rule.skillId, score: pts, reason: rule.reason });
    }
  }

  scored.sort((a, b) => b.score - a.score);

  const uniqueIds: string[] = [];
  const reasons: string[] = [];
  for (const item of scored) {
    if (uniqueIds.length >= MAX_NODES_PER_REPO) break;
    if (!uniqueIds.includes(item.skillId)) {
      uniqueIds.push(item.skillId);
      if (!reasons.includes(item.reason)) reasons.push(item.reason);
    }
  }

  if (uniqueIds.length === 0) {
    uniqueIds.push('cs-core');
    reasons.push('General CS project');
  }

  return { skillIds: uniqueIds, reasons };
}

export interface ScanGithubOptions {
  /** Optional read-only GitHub Personal Access Token (only held in memory, never persisted) to include private repos and lift rate limits */
  token?: string;
  /** Whether to inspect top repositories' root files for deeper quality & stack detection */
  deepInspect?: boolean;
  onProgress?: (message: string) => void;
}

export async function scanGithubAccount(
  rawUsername: string,
  graph: AtlasGraph,
  options: ScanGithubOptions = {}
): Promise<{ repos: ScannedGithubRepo[]; rateLimitNote?: string }> {
  const username = rawUsername.trim().replace(/^@+/, '');
  if (!username) {
    throw new Error('Please enter a GitHub username.');
  }

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
  };
  const token = options.token?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  options.onProgress?.(`Fetching repositories for @${username}...`);

  // If a PAT is provided, query /user/repos so private repos owned by the user are also included!
  const endpoint = token
    ? 'https://api.github.com/user/repos?affiliation=owner&sort=pushed&per_page=50'
    : `https://api.github.com/users/${encodeURIComponent(username)}/repos?type=owner&sort=pushed&per_page=50`;

  const res = await fetch(endpoint, { headers });
  if (res.status === 404) {
    throw new Error(`GitHub user "@${username}" was not found.`);
  }
  if (res.status === 401) {
    throw new Error('GitHub token was rejected (401). Check your Personal Access Token or leave it blank for public repos.');
  }
  if (res.status === 403) {
    throw new Error('GitHub API rate limit reached (60 req/hr unauthenticated). Wait a bit or supply a read-only Personal Access Token.');
  }
  if (!res.ok) {
    throw new Error(`GitHub API error (${res.status}).`);
  }

  const rawRepos = (await res.json()) as GithubApiRepo[];
  const remainingHeader = res.headers.get('x-ratelimit-remaining');
  const remainingQuota = remainingHeader ? Number(remainingHeader) : 30;

  // Deep-inspect root files on up to 12 most substantial non-fork repos if rate limit permits
  const maxDeep = options.deepInspect === false ? 0 : token ? 20 : Math.min(10, Math.max(0, remainingQuota - 10));
  const rootFilesByRepo = new Map<number, string[]>();

  const deepCandidates = rawRepos
    .filter((r) => !r.fork && r.size >= 15 && r.name.toLowerCase() !== username.toLowerCase())
    .slice(0, maxDeep);

  if (deepCandidates.length > 0) {
    options.onProgress?.(`Analyzing project structure for ${deepCandidates.length} repositories...`);
    await Promise.all(
      deepCandidates.map(async (repo) => {
        try {
          const cRes = await fetch(
            `https://api.github.com/repos/${repo.full_name}/contents`,
            { headers }
          );
          if (!cRes.ok) return;
          const items = (await cRes.json()) as Array<{ name?: string }>;
          if (Array.isArray(items)) {
            rootFilesByRepo.set(
              repo.id,
              items.map((it) => it.name ?? '').filter(Boolean)
            );
          }
        } catch {
          // Non-fatal: fall back to repo metadata
        }
      })
    );
  }

  const scanned: ScannedGithubRepo[] = rawRepos.map((repo) => {
    const rootFiles = rootFilesByRepo.get(repo.id) ?? [];
    const quality = analyzeRepoQuality(repo, rootFiles);
    const { skillIds, reasons } = suggestSkillsForRepo(repo, rootFiles, graph);
    return {
      repo,
      quality,
      suggestedSkillIds: skillIds,
      matchReasons: reasons,
      rootFiles,
    };
  });

  // Sort high-signal solid repos first, then light, then low-signal
  const gradeOrder = { solid: 0, light: 1, 'low-signal': 2 };
  scanned.sort((a, b) => {
    if (gradeOrder[a.quality.grade] !== gradeOrder[b.quality.grade]) {
      return gradeOrder[a.quality.grade] - gradeOrder[b.quality.grade];
    }
    return b.quality.score - a.quality.score;
  });

  return {
    repos: scanned,
    rateLimitNote:
      !token && remainingQuota < 15
        ? 'Unauthenticated GitHub API rate limit is low — add an optional read-only token for deeper scans.'
        : undefined,
  };
}
