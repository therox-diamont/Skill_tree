import type { DomainId, SkillChallenge, SkillTier } from '../types/skill';

/**
 * Curated LeetCode-style engineering build challenges ("Build to Prove It").
 * Hand-authored flagship challenges for core CS skills + tailored domain/tier synthesis
 * so every single node on the Atlas gives learners concrete, recruiter-ready proof projects.
 */
const BESPOKE_CHALLENGES: Record<string, SkillChallenge[]> = {
  'cs-core': [
    {
      id: 'ch-core-1',
      difficulty: 'starter',
      title: 'CLI Habit & Benchmark Tracker',
      prompt: 'Build a clean CLI tool with automated tests, clear README, Git commit discipline, and structured error handling.',
      criteria: [
        'Clean Git history with atomic commits and zero leftover debug files',
        'Automated test suite passing in CI via GitHub Actions',
        'Clear README explaining architecture, usage, and trade-offs',
      ],
      estimatedHours: '3–5h',
    },
  ],
  'web-js-ts': [
    {
      id: 'ch-ts-1',
      difficulty: 'starter',
      title: 'Type-Safe Event Emitter & Router',
      prompt: 'Implement a zero-dependency typed EventEmitter and URL path parameter parser (e.g. /users/:id/posts/:slug) where params are inferred purely at compile time.',
      criteria: [
        'Zero `any` or unsafe casts under `strict: true`',
        'Compile-time type tests proving invalid routes fail typecheck',
        'Unit tests covering wildcard, query params, and edge cases',
      ],
      estimatedHours: '3–4h',
    },
    {
      id: 'ch-ts-2',
      difficulty: 'builder',
      title: 'Mini Zod Runtime Schema Validator',
      prompt: 'Build a composable runtime validator supporting objects, unions, arrays, refinements, and `z.infer<typeof schema>` static type extraction.',
      criteria: [
        'Produces structured path-annotated error messages on invalid payloads',
        'Supports nested schemas, optional/default fields, and custom refinements',
        'Benchmarked against JSON.parse + manual checks',
      ],
      estimatedHours: '6–10h',
    },
  ],
  'web-canvas-svg': [
    {
      id: 'ch-canvas-1',
      difficulty: 'starter',
      title: 'Infinite Pan & Zoom Node Board',
      prompt: 'Create a HiDPI HTML5 Canvas viewport supporting cursor-anchored wheel zoom, drag-to-pan, and clickable circular nodes at 60fps.',
      criteria: [
        'Zoom stays locked onto the exact world point beneath the mouse cursor',
        'Crisp rendering on Retina/2x displays using devicePixelRatio',
        'Smooth drag vs click disambiguation without jitter',
      ],
      estimatedHours: '4–6h',
    },
    {
      id: 'ch-canvas-2',
      difficulty: 'hardcore',
      title: '10,000-Node Quadtree Spatial Graph',
      prompt: 'Render 10,000 interactive nodes with viewport culling, Quadtree O(log N) hover hit-testing, and a synchronized interactive minimap.',
      criteria: [
        'Maintains >= 55fps during pan and zoom on 10k nodes',
        'Sub-millisecond hover hit detection via Quadtree',
        'Includes FPS/frame-time HUD proving performance budget',
      ],
      estimatedHours: '10–16h',
    },
  ],
  'web-state-arch': [
    {
      id: 'ch-state-1',
      difficulty: 'builder',
      title: 'Undo/Redo Command Stack & Optimistic Sync',
      prompt: 'Build a Kanban or diagram board with finite-state-machine transitions, deterministic undo/redo, and optimistic UI updates that roll back cleanly on simulated API failure.',
      criteria: [
        'Explicit state machine diagram matching runtime transitions',
        'Handles out-of-order network responses without stale state overwrites',
        'Automated tests verifying rollback and undo/redo invariants',
      ],
      estimatedHours: '6–8h',
    },
  ],
  'sys-virtual-memory': [
    {
      id: 'ch-vm-1',
      difficulty: 'builder',
      title: 'Custom malloc / free / realloc Allocator',
      prompt: 'Write a segregated free-list memory allocator in C or Rust over `mmap` supporting block splitting, immediate coalescing, and 16-byte alignment.',
      criteria: [
        'Passes randomized allocation/free stress tests under AddressSanitizer',
        'Measures fragmentation ratio and throughput vs system glibc malloc',
        'Handles edge cases: size 0, huge allocations, double-free detection',
      ],
      estimatedHours: '8–14h',
    },
  ],
  'sys-parsing-ast': [
    {
      id: 'ch-parse-1',
      difficulty: 'starter',
      title: 'Pratt Parser with Span Diagnostics',
      prompt: 'Implement a hand-written lexer and Pratt expression parser supporting precedence, associativity, functions, and Rustc-style caret error messages.',
      criteria: [
        'Zero parser-generator dependencies',
        'Recovers from syntax errors to report multiple diagnostics cleanly',
        'Snapshot tests covering operator precedence and malformed inputs',
      ],
      estimatedHours: '5–8h',
    },
  ],
  'sys-c-cpp-rust': [
    {
      id: 'ch-rust-1',
      difficulty: 'builder',
      title: 'Zero-Copy Wire Protocol Parser',
      prompt: 'Implement a zero-allocation parser for RESP (Redis) or HTTP/1.1 frames using borrowed slices, verified with fuzzing and benchmarks.',
      criteria: [
        'Zero heap allocations on the hot parsing path',
        'Handles partial/chunked TCP buffers cleanly without panicking',
        'Includes `cargo-fuzz` harness + Criterion throughput benchmark',
      ],
      estimatedHours: '6–10h',
    },
  ],
  'ai-neural-foundations': [
    {
      id: 'ch-autograd-1',
      difficulty: 'starter',
      title: 'Reverse-Mode Autograd Engine From Scratch',
      prompt: 'Build a clean tensor autograd engine supporting matmul, broadcasting, ReLU/GELU, softmax cross-entropy, and AdamW — then train an MLP on MNIST/CIFAR.',
      criteria: [
        'Numerical finite-difference gradient check matches analytic gradients (<1e-5)',
        'Trains a 3-layer network achieving >95% accuracy on MNIST',
        'Clean visualization of computational graph and loss curves',
      ],
      estimatedHours: '6–10h',
    },
  ],
  'ai-sequence-attention': [
    {
      id: 'ch-gpt-1',
      difficulty: 'builder',
      title: 'Minimal GPT With RoPE & KV-Cache',
      prompt: 'Implement a decoder-only Transformer with RoPE positional embeddings, causal Flash/SDPA attention, and incremental KV-cache decoding.',
      criteria: [
        'Exact output parity between cached and non-cached autoregressive generation',
        'Benchmarks tokens/sec speedup with KV-cache enabled',
        'Trains a character/BPE model generating coherent domain text',
      ],
      estimatedHours: '10–15h',
    },
  ],
  'ai-rag-vectors': [
    {
      id: 'ch-rag-1',
      difficulty: 'builder',
      title: 'Hybrid BM25 + Vector Retrieval & Eval Suite',
      prompt: 'Build a citation-grounded RAG pipeline combining BM25 lexical search, dense embeddings, Reciprocal Rank Fusion, and an automated Recall@5 / faithfulness benchmark.',
      criteria: [
        'Quantitatively compares lexical-only vs vector-only vs hybrid RRF',
        'Grounds every claim with source chunk citations and refuses unsupported queries',
        'Reproducible evaluation dataset committed in the repository',
      ],
      estimatedHours: '8–12h',
    },
  ],
  'sec-sym-asym': [
    {
      id: 'ch-crypto-1',
      difficulty: 'builder',
      title: 'Authenticated Encrypted File Vault',
      prompt: 'Build a CLI file encryption tool using Argon2id key derivation, random salts/nonces, HKDF subkeys, and streaming ChaCha20-Poly1305 AEAD chunks.',
      criteria: [
        'Detects any single-bit ciphertext or header tampering immediately',
        'Streams gigabyte files in constant memory without chunk-reordering flaws',
        'Documents threat model, nonce uniqueness, and wire header format',
      ],
      estimatedHours: '6–9h',
    },
  ],
  'sec-web-appsec': [
    {
      id: 'ch-appsec-1',
      difficulty: 'builder',
      title: 'Vulnerable-to-Hardened API Security Lab',
      prompt: 'Create a self-contained demo API with 5 realistic bugs (IDOR, SQLi, SSRF, JWT none/alg confusion, race condition), automated exploit scripts, and verified fixes.',
      criteria: [
        'Reproducible Docker Compose lab with automated PoC exploit tests',
        'Hardened branch where every exploit test cleanly fails',
        'Includes remediation write-up explaining root causes',
      ],
      estimatedHours: '6–10h',
    },
  ],
  'cloud-consensus': [
    {
      id: 'ch-raft-1',
      difficulty: 'builder',
      title: 'Fault-Tolerant Raft Leader Election & Log',
      prompt: 'Implement Raft leader election, heartbeats, log replication, and term safety across an in-memory simulated network that drops, delays, and partitions packets.',
      criteria: [
        'Never elects two leaders in the same term under 100+ randomized partitions',
        'Recovers committed log consistency after minority/leader crashes',
        'Includes deterministic seed replay to reproduce any failed test run',
      ],
      estimatedHours: '14–22h',
    },
  ],
  'cloud-tcp-ip': [
    {
      id: 'ch-net-1',
      difficulty: 'builder',
      title: 'Concurrent L7 Reverse Proxy & Rate Limiter',
      prompt: 'Build an async HTTP reverse proxy supporting round-robin/least-connections load balancing, active health checks, token-bucket rate limiting, and graceful draining.',
      criteria: [
        'Passes k6 load test with zero dropped requests during backend failover',
        'Enforces read/write/idle timeouts to prevent slowloris exhaustion',
        'Exposes live Prometheus metrics endpoint',
      ],
      estimatedHours: '8–12h',
    },
  ],
  'algo-graphs': [
    {
      id: 'ch-graph-1',
      difficulty: 'starter',
      title: 'A* & Dijkstra Real-Map Route Engine',
      prompt: 'Load real OpenStreetMap road data and benchmark BFS, Dijkstra, bidirectional Dijkstra, and A* with Haversine heuristic on shortest-path queries.',
      criteria: [
        'Verifies identical optimal path distance across Dijkstra and A*',
        'Reports expanded node count and millisecond latency comparison',
        'Visualizes explored frontier cleanly on a map or canvas',
      ],
      estimatedHours: '5–8h',
    },
  ],
  'algo-storage-engines': [
    {
      id: 'ch-lsm-1',
      difficulty: 'hardcore',
      title: 'Crash-Safe LSM-Tree Key-Value Store',
      prompt: 'Build a persistent KV engine featuring MemTable, Write-Ahead Log (WAL), sorted SSTables with Bloom filters, and background leveled compaction.',
      criteria: [
        'Recovers 100% of acknowledged writes after abrupt SIGKILL crashes',
        'Benchmarks random read/write throughput with and without Bloom filters',
        'Verifies compaction reclaims tombstones and stale overwritten keys',
      ],
      estimatedHours: '14–20h',
    },
  ],
  'gfx-raytracing': [
    {
      id: 'ch-rt-1',
      difficulty: 'builder',
      title: 'BVH-Accelerated Monte Carlo Path Tracer',
      prompt: 'Write a physically based path tracer supporting diffuse, metallic, dielectric glass, emissive lights, and an SAH BVH acceleration structure.',
      criteria: [
        'Renders complex 100k+ triangle glTF/OBJ meshes cleanly via BVH',
        'Multi-threaded tiled rendering with progressive convergence',
        'Measures rays/sec speedup of SAH BVH vs brute-force traversal',
      ],
      estimatedHours: '10–16h',
    },
  ],
  'emb-baremetal': [
    {
      id: 'ch-emb-1',
      difficulty: 'builder',
      title: 'Zero-HAL Bare-Metal Sensor Driver',
      prompt: 'Write a clean DMA-backed I2C/SPI sensor driver directly from a silicon datasheet (real STM32/ESP32/RP2040 or QEMU Cortex-M) with custom linker script.',
      criteria: [
        'Zero heap allocations and clean volatile MMIO register definitions',
        'Includes captured logic-analyzer trace or QEMU integration test',
        'Documents pinout, timing constraints, and memory map in README',
      ],
      estimatedHours: '8–14h',
    },
  ],
  'eng-git-mastery': [
    {
      id: 'ch-git-1',
      difficulty: 'starter',
      title: 'Automated Git Bisect & Release Lab',
      prompt: 'Create a scripted repository exercise demonstrating interactive rebase cleanup, automated `git bisect run` bug hunting, and signed semantic releases.',
      criteria: [
        'Executable bisect test script pinpointing an injected regression automatically',
        'Clean linear history with conventional commit lint check in CI',
        'Automated GitHub Release changelog generation on version tag push',
      ],
      estimatedHours: '2–4h',
    },
  ],
  'eng-issue-tracking': [
    {
      id: 'ch-jira-1',
      difficulty: 'starter',
      title: 'End-to-End Agile Spec & Delivery Board',
      prompt: 'Document a real multi-sprint project using an Architecture RFC, decomposed vertical-slice issues (Jira/Linear/GitHub Projects), PR-to-issue linking, and milestone burndown.',
      criteria: [
        'Clear problem statement, non-goals, and risk spikes in an RFC doc',
        'Every shipped PR links to a scoped issue with acceptance criteria',
        'Includes sprint retrospective / lessons learned summary',
      ],
      estimatedHours: '3–5h',
    },
  ],
  'eng-load-testing': [
    {
      id: 'ch-k6-1',
      difficulty: 'builder',
      title: 'CI Performance Gate & Bottleneck Report',
      prompt: 'Write a k6 or Locust load-test suite against a realistic API + DB service, identify the first saturation bottleneck with profiling, fix it, and prove the before/after p99 win.',
      criteria: [
        'Reproducible load script with pass/fail p95/p99 and error-rate thresholds',
        'Before/after flamegraph or EXPLAIN ANALYZE proving the root cause',
        'Quantified throughput & tail-latency improvement documented in README',
      ],
      estimatedHours: '5–8h',
    },
  ],
};

const DOMAIN_ACTION_HINT: Record<DomainId, { artifact: string; verify: string }> = {
  core: {
    artifact: 'a clean, well-documented repository',
    verify: 'automated unit tests and a concise architecture README',
  },
  'web-ui': {
    artifact: 'an interactive live web demo + source repository',
    verify: 'Playwright/Vitest tests, keyboard accessibility, and smooth 60fps interaction',
  },
  'systems-os': {
    artifact: 'a low-level C/C++/Rust repository with benchmarks',
    verify: 'AddressSanitizer/Miri checks and reproducible `perf` or Criterion benchmarks',
  },
  'data-ai': {
    artifact: 'a reproducible Python/PyTorch pipeline with evaluation metrics',
    verify: 'leak-free validation splits, baseline comparison table, and error analysis',
  },
  'security-crypto': {
    artifact: 'a security lab, audit report, or hardened reference implementation',
    verify: 'reproducible attack/defense tests, threat model notes, and zero primitive misuse',
  },
  'cloud-distributed': {
    artifact: 'a containerized multi-node demo or IaC repository',
    verify: 'fault-injection tests, health checks, and observability dashboards/logs',
  },
  'algorithms-theory': {
    artifact: 'a clean from-scratch implementation with complexity benchmarks',
    verify: 'property-based/randomized tests comparing against a brute-force oracle',
  },
  'graphics-media': {
    artifact: 'a real-time visual or media pipeline with frame-time metrics',
    verify: 'screenshots/video captures, shader/codec benchmarks, and clean math docs',
  },
  'embedded-iot': {
    artifact: 'a firmware, RTL simulation, or robotics stack repository',
    verify: 'hardware-in-the-loop/QEMU/Verilator testbench and wiring/architecture diagram',
  },
  'engineering-tools': {
    artifact: 'a working developer workflow, template repo, or CLI utility',
    verify: 'automated CI workflow proving end-to-end repeatability with one command',
  },
};

export function getChallengesForNode(params: {
  id: string;
  name: string;
  domainId: DomainId;
  tier: SkillTier;
  competencies: string[];
  tools: string[];
}): SkillChallenge[] {
  const bespoke = BESPOKE_CHALLENGES[params.id];
  if (bespoke && bespoke.length > 0) {
    return bespoke;
  }

  const hint = DOMAIN_ACTION_HINT[params.domainId];
  const toolText = params.tools.length > 0 ? ` using ${params.tools.slice(0, 3).join(', ')}` : '';
  const c0 = params.competencies[0] ?? `Implement a clean working prototype demonstrating ${params.name}`;
  const c1 = params.competencies[1] ?? `Handle failure modes, edge cases, and clear documentation`;

  if (params.tier === 'satellite') {
    return [
      {
        id: `ch-${params.id}-starter`,
        difficulty: 'starter',
        title: `Hands-On Lab: ${params.name}`,
        prompt: `Build a focused minimal project showcasing practical proficiency with ${params.name} in a real workflow.`,
        criteria: [
          `Publish ${hint.artifact} featuring ${params.name}`,
          `Verify quality with ${hint.verify}`,
          'Document setup steps and key lessons learned in the README',
        ],
        estimatedHours: '2–4h',
      },
      {
        id: `ch-${params.id}-builder`,
        difficulty: 'builder',
        title: `Production Integration: ${params.name}`,
        prompt: `Integrate ${params.name} into an end-to-end engineering project and benchmark or test its real-world impact.`,
        criteria: [
          'Zero hardcoded secrets or fragile manual setup steps',
          'Demonstrates realistic edge-case handling under automated tests',
          'Explains why this tool/technique was chosen over alternatives',
        ],
        estimatedHours: '5–8h',
      },
    ];
  }

  const challenges: SkillChallenge[] = [
    {
      id: `ch-${params.id}-starter`,
      difficulty: 'starter',
      title: `Core Kata: ${params.name}`,
      prompt: `Create a focused proof-of-concept${toolText} to prove you understand the fundamentals of ${params.name}: ${c0}.`,
      criteria: [
        c0,
        `Ship ${hint.artifact}`,
        `Validate correctness with ${hint.verify}`,
      ],
      estimatedHours: '3–6h',
    },
    {
      id: `ch-${params.id}-builder`,
      difficulty: 'builder',
      title: `Engineering Build: ${params.name}`,
      prompt: `Go beyond tutorials by building a resilient, production-minded implementation of ${params.name}${toolText} covering: ${c1}.`,
      criteria: [
        c1,
        'Include realistic edge-case tests and reproducible benchmark or verification metrics',
        'Document design trade-offs and architecture diagram in the repository README',
      ],
      estimatedHours: '8–14h',
    },
  ];

  if (params.tier === 'mastery' || params.tier === 'apex' || params.tier === 'notable') {
    challenges.push({
      id: `ch-${params.id}-hardcore`,
      difficulty: 'hardcore',
      title: `Capstone Challenge: ${params.name}`,
      prompt: `Architect a flagship open-source project or deep technical benchmark proving senior-level mastery in ${params.name}${toolText}.`,
      criteria: [
        'Handles realistic scale, concurrency, or adversarial failure conditions gracefully',
        'Provides reproducible evaluation/benchmark scripts anyone can run in <2 minutes',
        'Includes a clear engineering write-up explaining bottlenecks found and solved',
      ],
      estimatedHours: '16–30h',
    });
  }

  return challenges;
}
