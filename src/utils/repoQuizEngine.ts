import { CURATED_QUIZ_BANK, type CuratedQuizItem } from '../data/quizQuestionBank';
import type { SkillNode } from '../types/skill';
import type { AtlasGraph } from './atlasLayout';
import { getCanonicalRepoKey } from './repoTrust';

export const MAX_QUIZ_QUESTIONS = 10;
export const PASS_RATIO = 0.7;

export interface QuizQuestion {
  id: string;
  category: 'project' | 'concept';
  badge: string;
  prompt: string;
  codeContext?: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}

export interface RepoInspectionSummary {
  fullName: string;
  defaultBranch: string;
  description: string | null;
  languages: Array<{ name: string; pct: number }>;
  totalFiles: number;
  directories: string[];
  rootFiles: string[];
  manifestFile?: string;
  dependencies: string[];
  scripts: string[];
  workflowFiles: string[];
  readmeHeadings: string[];
  inspectedSourceFiles: Array<{ path: string; symbols: string[] }>;
  inspectionMode: 'deep' | 'metadata-only' | 'offline-fallback';
  note?: string;
}

export interface GeneratedQuiz {
  nodeId: string;
  repoSummary: RepoInspectionSummary | null;
  questions: QuizQuestion[];
  passThreshold: number;
}

function buildGithubHeaders(token?: string): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
  };
  if (token && token.trim()) {
    headers.Authorization = `Bearer ${token.trim()}`;
  }
  return headers;
}

function decodeBase64Utf8(b64: string): string {
  const cleaned = b64.replace(/\s+/g, '');
  try {
    if (typeof atob === 'function') {
      const binary = atob(cleaned);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
    }
  } catch {
    // Fallback below for non-DOM environments
  }
  const nodeBuf = (globalThis as { Buffer?: { from: (s: string, enc: string) => { toString: (e: string) => string } } }).Buffer;
  if (nodeBuf) {
    return nodeBuf.from(cleaned, 'base64').toString('utf8');
  }
  return '';
}

function shuffleWithRng<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function makeChoiceQuestion(params: {
  id: string;
  category: 'project' | 'concept';
  badge: string;
  prompt: string;
  codeContext?: string;
  correct: string;
  distractors: string[];
  explanation: string;
}): QuizQuestion | null {
  const cleanCorrect = params.correct.trim();
  const uniqueDistractors = Array.from(
    new Set(
      params.distractors
        .map((d) => d.trim())
        .filter((d) => d.length > 0 && d.toLowerCase() !== cleanCorrect.toLowerCase())
    )
  ).slice(0, 3);

  if (!cleanCorrect || uniqueDistractors.length < 3) return null;

  const choices = shuffleWithRng([cleanCorrect, ...uniqueDistractors]);
  const correctIndex = choices.indexOf(cleanCorrect);
  return {
    id: params.id,
    category: params.category,
    badge: params.badge,
    prompt: params.prompt,
    codeContext: params.codeContext,
    choices,
    correctIndex,
    explanation: params.explanation,
  };
}

/**
 * Extracts real exported/declared functions, classes, structs, and components from a source file.
 */
export function extractSymbolsFromSource(content: string, filePath: string): string[] {
  const symbols = new Set<string>();
  const ext = filePath.split('.').pop()?.toLowerCase() ?? '';
  const patterns: RegExp[] = [];

  if (['ts', 'tsx', 'js', 'jsx', 'mjs', 'cjs'].includes(ext)) {
    patterns.push(
      /export\s+(?:async\s+)?(?:function|class|interface|type|enum)\s+([A-Za-z_][A-Za-z0-9_]{3,36})/g,
      /export\s+const\s+([A-Za-z_][A-Za-z0-9_]{3,36})\s*(?::|=)/g,
      /(?:^|\n)(?:async\s+)?function\s+([A-Za-z_][A-Za-z0-9_]{3,36})\s*\(/g
    );
  } else if (ext === 'rs') {
    patterns.push(
      /(?:pub\s+)?(?:async\s+)?(?:fn|struct|enum|trait)\s+([A-Za-z_][A-Za-z0-9_]{3,36})/g
    );
  } else if (ext === 'py') {
    patterns.push(/(?:^|\n)(?:async\s+)?(?:def|class)\s+([A-Za-z_][A-Za-z0-9_]{3,36})/g);
  } else if (ext === 'go') {
    patterns.push(
      /(?:^|\n)func\s+(?:\([^)]*\)\s*)?([A-Z][A-Za-z0-9_]{2,36})\s*\(/g,
      /(?:^|\n)type\s+([A-Z][A-Za-z0-9_]{2,36})\s+(?:struct|interface)/g
    );
  } else if (['java', 'kt', 'cs', 'cpp', 'cc', 'hpp', 'c', 'h'].includes(ext)) {
    patterns.push(
      /(?:class|struct|interface|enum)\s+([A-Za-z_][A-Za-z0-9_]{3,36})/g
    );
  }

  const noise = new Set([
    'main',
    'init',
    'test',
    'tests',
    'default',
    'props',
    'state',
    'index',
    'setup',
    'render',
    'handle',
    'config',
    'App',
  ]);

  for (const re of patterns) {
    let m: RegExpExecArray | null;
    while ((m = re.exec(content)) !== null) {
      const sym = m[1];
      if (sym && !noise.has(sym) && !sym.startsWith('_')) {
        symbols.add(sym);
      }
      if (symbols.size >= 14) break;
    }
  }

  return Array.from(symbols);
}

/**
 * Parses dependencies and scripts from common project manifests.
 */
export function parseManifestDetails(
  manifestFile: string,
  content: string
): { dependencies: string[]; scripts: string[] } {
  const lower = manifestFile.toLowerCase();
  const dependencies = new Set<string>();
  const scripts = new Set<string>();

  if (lower.endsWith('package.json')) {
    try {
      const parsed = JSON.parse(content) as {
        dependencies?: Record<string, string>;
        devDependencies?: Record<string, string>;
        scripts?: Record<string, string>;
      };
      Object.keys(parsed.dependencies ?? {}).forEach((d) => dependencies.add(d));
      Object.keys(parsed.devDependencies ?? {}).forEach((d) => dependencies.add(d));
      Object.keys(parsed.scripts ?? {}).forEach((s) => scripts.add(s));
    } catch {
      // Ignore malformed JSON
    }
  } else if (lower.endsWith('cargo.toml')) {
    let inDeps = false;
    for (const rawLine of content.split('\n')) {
      const line = rawLine.trim();
      if (line.startsWith('[')) {
        inDeps = /dependencies\]$/i.test(line);
        continue;
      }
      if (inDeps && /^[a-zA-Z0-9_-]+\s*=/.test(line)) {
        const dep = line.split('=')[0].trim();
        if (dep) dependencies.add(dep);
      }
    }
  } else if (lower.endsWith('requirements.txt')) {
    for (const rawLine of content.split('\n')) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#') || line.startsWith('-')) continue;
      const pkg = line.split(/[=<>!~[\s;]/)[0]?.trim();
      if (pkg && pkg.length >= 2) dependencies.add(pkg);
    }
  } else if (lower.endsWith('pyproject.toml')) {
    const depMatches = content.match(/"([a-zA-Z0-9._-]{2,40})(?:[>=<~!^[\s][^"]*)?"/g) ?? [];
    for (const token of depMatches) {
      const name = token.replace(/^"|"$/g, '').split(/[>=<~!^[\s]/)[0]?.trim();
      if (name && !['python', 'requires', 'build-system'].includes(name.toLowerCase())) {
        dependencies.add(name);
      }
    }
  } else if (lower.endsWith('go.mod')) {
    for (const rawLine of content.split('\n')) {
      const m = rawLine.trim().match(/^([a-zA-Z0-9.-]+\/[a-zA-Z0-9._/-]+)\s+v\d+/);
      if (m?.[1]) {
        const parts = m[1].split('/');
        dependencies.add(parts.slice(-2).join('/'));
      }
    }
  }

  return {
    dependencies: Array.from(dependencies).slice(0, 24),
    scripts: Array.from(scripts).slice(0, 16),
  };
}

function extractReadmeHeadings(readmeText: string): string[] {
  const headings: string[] = [];
  const skip = new Set([
    'table of contents',
    'license',
    'contributing',
    'acknowledgments',
    'acknowledgements',
    'changelog',
    'authors',
    'contact',
  ]);
  for (const rawLine of readmeText.split('\n')) {
    const m = rawLine.trim().match(/^#{1,3}\s+(.+)$/);
    if (!m?.[1]) continue;
    const cleaned = m[1]
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[`*_~]/g, '')
      .replace(/^[^\w]+/, '')
      .trim();
    if (cleaned.length >= 4 && cleaned.length <= 68 && !skip.has(cleaned.toLowerCase())) {
      headings.push(cleaned);
    }
  }
  return Array.from(new Set(headings)).slice(0, 10);
}

/**
 * Inspects a GitHub repository in depth (metadata, languages, tree, manifest, README,
 * and key source files) using the GitHub REST API so the quiz reflects the user's real code.
 */
export async function inspectGithubRepoForQuiz(
  repoUrl: string,
  options?: {
    token?: string;
    onProgress?: (stage: string) => void;
  }
): Promise<RepoInspectionSummary | null> {
  const canonical = getCanonicalRepoKey(repoUrl);
  if (!canonical) return null;

  const headers = buildGithubHeaders(options?.token);

  try {
    options?.onProgress?.(`Connecting to GitHub for ${canonical}...`);
    const [repoRes, langRes] = await Promise.all([
      fetch(`https://api.github.com/repos/${canonical}`, { headers }),
      fetch(`https://api.github.com/repos/${canonical}/languages`, { headers }),
    ]);

    if (!repoRes.ok) {
      return {
        fullName: canonical,
        defaultBranch: 'main',
        description: null,
        languages: [],
        totalFiles: 0,
        directories: [],
        rootFiles: [],
        dependencies: [],
        scripts: [],
        workflowFiles: [],
        readmeHeadings: [],
        inspectedSourceFiles: [],
        inspectionMode: 'offline-fallback',
        note:
          repoRes.status === 404
            ? 'Private or unreachable repository — add an optional read-only GitHub token to inspect its source code, or complete the skill mastery verification below.'
            : repoRes.status === 403
              ? 'GitHub API rate limit reached — proceeding with skill mastery verification.'
              : `GitHub returned HTTP ${repoRes.status} — proceeding with skill mastery verification.`,
      };
    }

    const repoData = (await repoRes.json()) as {
      full_name?: string;
      default_branch?: string;
      description?: string | null;
      language?: string | null;
    };

    const fullName = repoData.full_name ?? canonical;
    const defaultBranch = repoData.default_branch ?? 'main';

    let languages: Array<{ name: string; pct: number }> = [];
    if (langRes.ok) {
      const langBytes = (await langRes.json()) as Record<string, number>;
      const totalBytes = Object.values(langBytes).reduce((s, n) => s + n, 0);
      if (totalBytes > 0) {
        languages = Object.entries(langBytes)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map(([name, bytes]) => ({
            name,
            pct: Math.max(1, Math.round((bytes / totalBytes) * 100)),
          }));
      }
    }
    if (languages.length === 0 && repoData.language) {
      languages = [{ name: repoData.language, pct: 100 }];
    }

    options?.onProgress?.(`Scanning directory tree of ${fullName}...`);
    const treeRes = await fetch(
      `https://api.github.com/repos/${canonical}/git/trees/${encodeURIComponent(defaultBranch)}?recursive=1`,
      { headers }
    );

    const allPaths: Array<{ path: string; type: 'blob' | 'tree'; size?: number }> = [];
    if (treeRes.ok) {
      const treeJson = (await treeRes.json()) as {
        tree?: Array<{ path: string; type: 'blob' | 'tree'; size?: number }>;
      };
      if (Array.isArray(treeJson.tree)) {
        allPaths.push(...treeJson.tree.slice(0, 1500));
      }
    }

    const blobs = allPaths.filter((item) => item.type === 'blob');
    const directories = allPaths
      .filter(
        (item) =>
          item.type === 'tree' &&
          !item.path.startsWith('.') &&
          !item.path.includes('node_modules') &&
          !item.path.includes('dist/') &&
          item.path.split('/').length <= 2
      )
      .map((item) => item.path);

    const rootFiles = blobs
      .filter((item) => !item.path.includes('/'))
      .map((item) => item.path);

    const workflowFiles = blobs
      .filter((item) => item.path.startsWith('.github/workflows/') && /\.ya?ml$/i.test(item.path))
      .map((item) => item.path.split('/').pop() ?? item.path);

    // Pick manifest file to inspect
    const manifestCandidates = [
      'package.json',
      'Cargo.toml',
      'src-tauri/Cargo.toml',
      'pyproject.toml',
      'requirements.txt',
      'go.mod',
      'CMakeLists.txt',
    ];
    const manifestFile = manifestCandidates.find((candidate) =>
      blobs.some((b) => b.path.toLowerCase() === candidate.toLowerCase())
    );
    const exactManifestPath = manifestFile
      ? blobs.find((b) => b.path.toLowerCase() === manifestFile.toLowerCase())?.path
      : undefined;

    // Pick up to 2 substantive source files for real symbol inspection
    const sourceCandidates = blobs
      .filter((b) => {
        const p = b.path;
        if (!/\.(ts|tsx|js|jsx|rs|py|go|java|cpp|c|cs|kt)$/i.test(p)) return false;
        if (/\.(d\.ts|test\.|spec\.|min\.js|config\.)/i.test(p)) return false;
        if (/^(dist|build|vendor|target|node_modules|public)\//i.test(p)) return false;
        const size = b.size ?? 0;
        return size >= 500 && size <= 85000;
      })
      .sort((a, b) => {
        const scorePath = (p: string) => {
          let s = 0;
          if (/^(src|lib|app|crates|pkg|cmd|core|engine)\//i.test(p)) s += 30;
          if (/utils|engine|service|core|components|models|api|layout/i.test(p)) s += 15;
          if (p.endsWith('index.ts') || p.endsWith('main.tsx') || p.endsWith('main.ts')) s -= 15;
          return s;
        };
        return scorePath(b.path) - scorePath(a.path) || (b.size ?? 0) - (a.size ?? 0);
      })
      .slice(0, 2);

    options?.onProgress?.(`Inspecting manifests, README & source code...`);

    const fetchFileText = async (path: string): Promise<string | null> => {
      try {
        const res = await fetch(
          `https://api.github.com/repos/${canonical}/contents/${path
            .split('/')
            .map(encodeURIComponent)
            .join('/')}`,
          { headers }
        );
        if (!res.ok) return null;
        const json = (await res.json()) as { content?: string; encoding?: string };
        if (json.encoding === 'base64' && typeof json.content === 'string') {
          return decodeBase64Utf8(json.content);
        }
      } catch {
        // Ignore single file failures
      }
      return null;
    };

    const readmePath = rootFiles.find((f) => /^readme(\.md|\.txt)?$/i.test(f));

    const [manifestText, readmeText, ...sourceTexts] = await Promise.all([
      exactManifestPath ? fetchFileText(exactManifestPath) : Promise.resolve(null),
      readmePath ? fetchFileText(readmePath) : Promise.resolve(null),
      ...sourceCandidates.map((c) => fetchFileText(c.path)),
    ]);

    const manifestDetails =
      exactManifestPath && manifestText
        ? parseManifestDetails(exactManifestPath, manifestText)
        : { dependencies: [], scripts: [] };

    const readmeHeadings = readmeText ? extractReadmeHeadings(readmeText) : [];

    const inspectedSourceFiles: Array<{ path: string; symbols: string[] }> = [];
    sourceCandidates.forEach((cand, idx) => {
      const text = sourceTexts[idx];
      if (!text) return;
      const symbols = extractSymbolsFromSource(text, cand.path);
      if (symbols.length > 0) {
        inspectedSourceFiles.push({ path: cand.path, symbols });
      }
    });

    const hasDeepData =
      directories.length > 0 ||
      manifestDetails.dependencies.length > 0 ||
      inspectedSourceFiles.length > 0 ||
      readmeHeadings.length > 0;

    return {
      fullName,
      defaultBranch,
      description: repoData.description ?? null,
      languages,
      totalFiles: blobs.length,
      directories,
      rootFiles,
      manifestFile: exactManifestPath,
      dependencies: manifestDetails.dependencies,
      scripts: manifestDetails.scripts,
      workflowFiles,
      readmeHeadings,
      inspectedSourceFiles,
      inspectionMode: hasDeepData ? 'deep' : 'metadata-only',
    };
  } catch {
    return {
      fullName: canonical,
      defaultBranch: 'main',
      description: null,
      languages: [],
      totalFiles: 0,
      directories: [],
      rootFiles: [],
      dependencies: [],
      scripts: [],
      workflowFiles: [],
      readmeHeadings: [],
      inspectedSourceFiles: [],
      inspectionMode: 'offline-fallback',
      note: 'Offline or network unavailable — running skill mastery verification.',
    };
  }
}

const DECOY_DEPENDENCIES = [
  'redux-saga',
  'apollo-server',
  'typeorm',
  'mongoose',
  'prisma',
  'fastify',
  'nestjs',
  'celery',
  'django-rest-framework',
  'sqlalchemy',
  'tokio-tungstenite',
  'actix-web',
  'rocket',
  'gin-gonic/gin',
  'gorilla/mux',
  'three',
  'babylonjs',
  'pixi.js',
  'kafkajs',
  'bullmq',
  'grpc-js',
  'drizzle-orm',
];

const DECOY_DIRECTORIES = [
  'infra/terraform',
  'services/billing',
  'crates/consensus',
  'src/graphql',
  'src/migrations',
  'pkg/scheduler',
  'firmware/hal',
  'notebooks/eda',
  'k8s/helm',
  'proto/v2',
  'src/workers',
  'contracts/erc20',
];

const DECOY_SYMBOLS = [
  'rebalanceBTreePage',
  'computeRaftQuorum',
  'serializeProtobufFrame',
  'dispatchShaderPipeline',
  'verifyJwtSignature',
  'hydrateGraphQLCache',
  'scheduleWorkerPool',
  'compactWalSegments',
  'interpolateBezierMesh',
  'flushTelemetryBatch',
  'compileBytecodeChunk',
  'allocateArenaSlab',
];

const DECOY_SCRIPTS = [
  'db:migrate',
  'docker:push',
  'storybook:build',
  'codegen:graphql',
  'bench:wasm',
  'e2e:cypress',
  'terraform:plan',
  'docs:deploy',
];

const DECOY_LANGUAGES = [
  'TypeScript',
  'Rust',
  'Python',
  'Go',
  'C++',
  'Java',
  'C#',
  'JavaScript',
  'Kotlin',
  'Swift',
  'C',
  'Elixir',
];

const DECOY_HEADINGS = [
  'Kubernetes Multi-Region Failover',
  'GraphQL Federation Gateway',
  'Zero-Knowledge Circuit Setup',
  'CUDA Kernel Benchmarking',
  'Embedded SPI Bus Wiring',
  'Apache Kafka Partition Tuning',
];

/**
 * Generates up to 5 concrete, anti-cheat questions grounded in the actual
 * structure, dependencies, scripts, and source code of the user's linked repo.
 */
export function buildProjectQuestions(
  summary: RepoInspectionSummary,
  maxProjectQuestions = 5
): QuizQuestion[] {
  if (summary.inspectionMode === 'offline-fallback') return [];

  const questions: QuizQuestion[] = [];
  const repoShort = summary.fullName.split('/')[1] ?? summary.fullName;

  // 1. Real Source File Symbol Question (strongest proof of code familiarity!)
  if (summary.inspectedSourceFiles.length > 0) {
    const file = summary.inspectedSourceFiles[0];
    const allRealSymbolsLower = new Set(
      summary.inspectedSourceFiles.flatMap((f) => f.symbols.map((s) => s.toLowerCase()))
    );
    const realSymbol = file.symbols[0];
    const decoys = shuffleWithRng(
      DECOY_SYMBOLS.filter((d) => !allRealSymbolsLower.has(d.toLowerCase()))
    ).slice(0, 3);

    const q = makeChoiceQuestion({
      id: `proj-sym-${file.path}`,
      category: 'project',
      badge: `Project Code · ${repoShort}`,
      prompt: `In \`${file.path}\` inside ${summary.fullName}, which function, component, class, or type is actually implemented?`,
      codeContext: `Scanned file: ${file.path}`,
      correct: realSymbol,
      distractors: decoys,
      explanation: `\`${realSymbol}\` was detected directly inside \`${file.path}\` in your repository ${summary.fullName}.`,
    });
    if (q) questions.push(q);
  }

  // 2. Real Declared Dependency Question
  if (summary.dependencies.length > 0 && summary.manifestFile) {
    const depsLower = new Set(summary.dependencies.map((d) => d.toLowerCase()));
    const pickedDep =
      summary.dependencies.find((d) => !d.startsWith('@types/')) ?? summary.dependencies[0];
    const decoys = shuffleWithRng(
      DECOY_DEPENDENCIES.filter((d) => !depsLower.has(d.toLowerCase()))
    ).slice(0, 3);

    const q = makeChoiceQuestion({
      id: `proj-dep-${summary.manifestFile}`,
      category: 'project',
      badge: `Project Stack · ${summary.manifestFile}`,
      prompt: `Which library or dependency is actually declared in \`${summary.manifestFile}\` of ${repoShort}?`,
      codeContext: `Manifest inspected: ${summary.manifestFile}`,
      correct: pickedDep,
      distractors: decoys,
      explanation: `\`${pickedDep}\` is listed in \`${summary.manifestFile}\` for ${summary.fullName}.`,
    });
    if (q) questions.push(q);
  }

  // 3. Real Repository Module / Directory Layout Question
  if (summary.directories.length > 0) {
    const dirsLower = new Set(summary.directories.map((d) => d.toLowerCase()));
    const interestingDir =
      summary.directories.find((d) => d.includes('/')) ?? summary.directories[0];
    const decoys = shuffleWithRng(
      DECOY_DIRECTORIES.filter((d) => !dirsLower.has(d.toLowerCase()))
    ).slice(0, 3);

    const q = makeChoiceQuestion({
      id: 'proj-dir-layout',
      category: 'project',
      badge: `Project Architecture · ${repoShort}`,
      prompt: `Looking at ${repoShort}'s repository layout (${summary.totalFiles} files scanned), which directory path actually exists in the project?`,
      correct: interestingDir,
      distractors: decoys,
      explanation: `The directory \`${interestingDir}/\` is part of ${summary.fullName}'s source tree.`,
    });
    if (q) questions.push(q);
  }

  // 4. Real Build Script or CI Workflow Question
  if (summary.scripts.length > 0 && summary.manifestFile) {
    const scriptsLower = new Set(summary.scripts.map((s) => s.toLowerCase()));
    const nonTrivialScript =
      summary.scripts.find((s) => !['start', 'test'].includes(s.toLowerCase())) ??
      summary.scripts[0];
    const decoys = shuffleWithRng(
      DECOY_SCRIPTS.filter((d) => !scriptsLower.has(d.toLowerCase()))
    ).slice(0, 3);

    const q = makeChoiceQuestion({
      id: 'proj-scripts',
      category: 'project',
      badge: `Project Tooling · ${summary.manifestFile}`,
      prompt: `Which npm/project script is defined in \`${summary.manifestFile}\` for ${repoShort}?`,
      correct: nonTrivialScript,
      distractors: decoys,
      explanation: `\`${nonTrivialScript}\` is configured under scripts in \`${summary.manifestFile}\`.`,
    });
    if (q) questions.push(q);
  } else if (summary.workflowFiles.length > 0) {
    const realWf = summary.workflowFiles[0];
    const wfLower = new Set(summary.workflowFiles.map((w) => w.toLowerCase()));
    const decoys = shuffleWithRng(
      ['helm-deploy.yml', 'terraform-apply.yml', 'android-fastlane.yml', 'nightly-fuzz.yml'].filter(
        (d) => !wfLower.has(d.toLowerCase())
      )
    ).slice(0, 3);

    const q = makeChoiceQuestion({
      id: 'proj-ci-workflow',
      category: 'project',
      badge: `Project CI · ${repoShort}`,
      prompt: `Which GitHub Actions workflow file is present under \`.github/workflows/\` in ${repoShort}?`,
      correct: realWf,
      distractors: decoys,
      explanation: `\`.github/workflows/${realWf}\` was found in ${summary.fullName}.`,
    });
    if (q) questions.push(q);
  }

  // 5. Primary Language Composition or Second Inspected Source File / README Section
  if (summary.inspectedSourceFiles.length > 1 && questions.length < maxProjectQuestions) {
    const file2 = summary.inspectedSourceFiles[1];
    const allRealSymbolsLower = new Set(
      summary.inspectedSourceFiles.flatMap((f) => f.symbols.map((s) => s.toLowerCase()))
    );
    const realSym2 = file2.symbols[0];
    const decoys = shuffleWithRng(
      DECOY_SYMBOLS.filter((d) => !allRealSymbolsLower.has(d.toLowerCase()))
    ).slice(0, 3);

    const q = makeChoiceQuestion({
      id: `proj-sym2-${file2.path}`,
      category: 'project',
      badge: `Project Code · ${repoShort}`,
      prompt: `In \`${file2.path}\` inside ${summary.fullName}, which symbol is defined by your implementation?`,
      codeContext: `Scanned file: ${file2.path}`,
      correct: realSym2,
      distractors: decoys,
      explanation: `\`${realSym2}\` is defined inside \`${file2.path}\`.`,
    });
    if (q) questions.push(q);
  } else if (summary.languages.length > 0 && questions.length < maxProjectQuestions) {
    const primary = summary.languages[0];
    const realLangsLower = new Set(summary.languages.map((l) => l.name.toLowerCase()));
    const decoys = shuffleWithRng(
      DECOY_LANGUAGES.filter((l) => !realLangsLower.has(l.toLowerCase()))
    ).slice(0, 3);

    const q = makeChoiceQuestion({
      id: 'proj-primary-lang',
      category: 'project',
      badge: `Project Codebase · ${repoShort}`,
      prompt: `Which programming language makes up the largest share (~${primary.pct}%) of ${summary.fullName}?`,
      correct: primary.name,
      distractors: decoys,
      explanation: `GitHub language analysis reports ${primary.name} as the dominant language (${primary.pct}%) in ${summary.fullName}.`,
    });
    if (q) questions.push(q);
  } else if (summary.readmeHeadings.length > 0 && questions.length < maxProjectQuestions) {
    const heading = summary.readmeHeadings[0];
    const headingLower = new Set(summary.readmeHeadings.map((h) => h.toLowerCase()));
    const decoys = shuffleWithRng(
      DECOY_HEADINGS.filter((d) => !headingLower.has(d.toLowerCase()))
    ).slice(0, 3);

    const q = makeChoiceQuestion({
      id: 'proj-readme-section',
      category: 'project',
      badge: `Project Docs · ${repoShort}`,
      prompt: `Which section or capability is documented in ${repoShort}'s README?`,
      correct: heading,
      distractors: decoys,
      explanation: `"${heading}" appears as a documented section in ${summary.fullName}'s README.`,
    });
    if (q) questions.push(q);
  }

  return questions.slice(0, maxProjectQuestions);
}

function scoreCuratedItemForNode(item: CuratedQuizItem, node: SkillNode): number {
  let score = 0;
  if (item.domainId === node.domainId) score += 25;
  else if (item.domainId === 'core') score += 6;

  const nodeHaystack = new Set(
    [
      node.id,
      node.name,
      node.branchName ?? '',
      ...node.tags,
      ...node.tools,
    ]
      .join(' ')
      .toLowerCase()
      .split(/[^a-z0-9+.#-]+/)
      .filter((w) => w.length >= 2)
  );

  for (const tag of item.tags) {
    const t = tag.toLowerCase();
    if (t === node.id.toLowerCase()) score += 40;
    else if (nodeHaystack.has(t)) score += 12;
  }
  return score;
}

/**
 * Generates skill-domain mastery questions tailored to the exact CS skill node,
 * combining curated engineering theory questions with node-specific competency/tool checks.
 */
export function buildSkillConceptQuestions(
  node: SkillNode,
  graph: AtlasGraph,
  count: number
): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  const otherDomainNodes = graph.nodes.filter(
    (n) => n.domainId !== node.domainId && n.domainId !== 'core' && n.tier !== 'satellite'
  );

  // 1. Node-grounded Competency Question
  if (node.competencies.length > 0 && questions.length < count) {
    const correctComp = node.competencies[0];
    const decoyComps = shuffleWithRng(
      otherDomainNodes.flatMap((n) => n.competencies).filter((c) => c !== correctComp)
    ).slice(0, 3);

    const q = makeChoiceQuestion({
      id: `node-comp-${node.id}`,
      category: 'concept',
      badge: `Skill Scope · ${node.shortName}`,
      prompt: `Which core engineering competency directly validates mastery of "${node.name}"?`,
      correct: correctComp,
      distractors: decoyComps,
      explanation: `"${correctComp}" is one of the defining competencies unlocked by ${node.name}.`,
    });
    if (q) questions.push(q);
  }

  // 2. Node-grounded Pro Tooling Question (when node has tools)
  if (node.tools.length > 0 && questions.length < count) {
    const nodeToolsLower = new Set(node.tools.map((t) => t.toLowerCase()));
    const correctTool = node.tools[0];
    const decoyTools = shuffleWithRng(
      Array.from(
        new Set(
          otherDomainNodes
            .flatMap((n) => n.tools)
            .filter((t) => !nodeToolsLower.has(t.toLowerCase()))
        )
      )
    ).slice(0, 3);

    const q = makeChoiceQuestion({
      id: `node-tool-${node.id}`,
      category: 'concept',
      badge: `Pro Tooling · ${node.shortName}`,
      prompt: `Which production tool or technology is directly part of the "${node.name}" ecosystem?`,
      correct: correctTool,
      distractors: decoyTools,
      explanation: `${correctTool} is a core industry tool associated with ${node.name}.`,
    });
    if (q) questions.push(q);
  }

  // 3. Curated CS Domain Mastery Questions (ranked by relevance to this exact node)
  const rankedCurated = [...CURATED_QUIZ_BANK]
    .map((item) => ({ item, score: scoreCuratedItemForNode(item, node) + Math.random() * 2 }))
    .sort((a, b) => b.score - a.score);

  for (const { item } of rankedCurated) {
    if (questions.length >= count) break;
    const q = makeChoiceQuestion({
      id: `curated-${item.id}`,
      category: 'concept',
      badge: `CS Mastery · ${node.shortName}`,
      prompt: item.prompt,
      correct: item.correct,
      distractors: [...item.distractors],
      explanation: item.explanation,
    });
    if (q) questions.push(q);
  }

  return questions.slice(0, count);
}

/**
 * Generates the complete Skill Verification Quiz (8–10 questions max):
 * - Scans the linked GitHub repo when available to generate up to 5 real project questions
 * - Completes the exam with CS skill & domain mastery questions up to 10 questions max
 */
export async function generateSkillVerificationQuiz(
  node: SkillNode,
  graph: AtlasGraph,
  options?: {
    repoUrl?: string;
    token?: string;
    onProgress?: (stage: string) => void;
  }
): Promise<GeneratedQuiz> {
  let repoSummary: RepoInspectionSummary | null = null;
  let projectQuestions: QuizQuestion[] = [];

  if (options?.repoUrl) {
    repoSummary = await inspectGithubRepoForQuiz(options.repoUrl, {
      token: options.token,
      onProgress: options.onProgress,
    });
    if (repoSummary) {
      options?.onProgress?.('Synthesizing project & skill verification questions...');
      projectQuestions = buildProjectQuestions(repoSummary, 5);
    }
  } else {
    options?.onProgress?.(`Preparing CS mastery questions for ${node.name}...`);
  }

  // Target 10 questions when deep repo questions exist, or 8 when skill-only / offline
  const targetTotal = Math.min(
    MAX_QUIZ_QUESTIONS,
    projectQuestions.length >= 3 ? 10 : 8
  );
  const conceptNeeded = Math.max(4, targetTotal - projectQuestions.length);
  const conceptQuestions = buildSkillConceptQuestions(node, graph, conceptNeeded);

  const questions = [...projectQuestions, ...conceptQuestions].slice(0, MAX_QUIZ_QUESTIONS);
  const passThreshold = Math.ceil(questions.length * PASS_RATIO);

  return {
    nodeId: node.id,
    repoSummary,
    questions,
    passThreshold,
  };
}
