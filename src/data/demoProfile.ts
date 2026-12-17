import type { UserProfile } from '../types/skill';

export const BLANK_PROFILE: UserProfile = {
  displayName: 'My CS Atlas',
  githubUsername: '',
  headline: 'Personal Computer Science Map',
  bio: 'Tracking my real Computer Science skills and hands-on engineering projects locally.',
  onboardingDismissed: false,
  skills: {
    'cs-core': {
      status: 'proven',
      notes: 'Starting point of your Computer Science Atlas.',
      proofs: [],
    },
  },
};

export const DEMO_PROFILE: UserProfile = {
  displayName: 'Alex Mercer',
  githubUsername: 'therox-diamont',
  headline: 'Systems, Fullstack & Applied AI Engineer',
  bio: 'Interactive proof-of-work portfolio. Every repository can prove at most 3 skills across the Atlas for maximum recruiter credibility.',
  skills: {
    'cs-core': {
      status: 'proven',
      notes: 'Core engineering discipline across systems, algorithms, and web platforms.',
      proofs: [
        {
          id: 'proof-core-1',
          title: 'therox-diamont/cs-foundations-lab',
          url: 'https://github.com/therox-diamont/cs-foundations-lab',
          type: 'github-repo',
          summary: 'Annotated collection of data structure, Git bisect, and debugging katas with CI benchmarks.',
          tags: ['Algorithms', 'Git', 'CI'],
          addedAt: '2026-12-10',
        },
      ],
    },
    // Web & UI illuminated constellation (Skill_tree linked to 3 focused nodes = 3/3 cap!)
    'web-gateway': { status: 'proven', proofs: [] },
    'sat-devtools': { status: 'proven', proofs: [] },
    'web-js-ts': {
      status: 'proven',
      proofs: [
        {
          id: 'proof-ts-1',
          title: 'therox-diamont/Skill_tree',
          url: 'https://github.com/therox-diamont/Skill_tree',
          type: 'github-repo',
          summary: 'Strict TypeScript graph models for 675 skill/tool nodes, polar layouts, and anti-gaming repo validation.',
          tags: ['TypeScript', 'Generics'],
          verification: {
            status: 'verified',
            canonicalRepo: 'therox-diamont/Skill_tree',
            language: 'TypeScript',
            stars: 0,
            isPublic: true,
            ownerMatch: true,
            checkedAt: '2026-12-16',
          },
          addedAt: '2026-12-15',
        },
      ],
    },
    'sat-ts-generics': { status: 'proven', proofs: [] },
    'web-semantic-dom': { status: 'proven', proofs: [] },
    'web-component-model': { status: 'proven', proofs: [] },
    'web-state-arch': { status: 'proficient', proofs: [] },
    'web-design-systems': {
      status: 'proven',
      proofs: [
        {
          id: 'proof-ds-1',
          title: 'therox-diamont/celestial-ui-tokens',
          url: 'https://github.com/therox-diamont/celestial-ui-tokens',
          type: 'live-demo',
          summary: 'Token-driven dark celestial component primitives with WCAG keyboard navigation and zero utility bloat.',
          tags: ['Design System', 'CSS Variables'],
          addedAt: '2026-12-12',
        },
      ],
    },
    'web-accessibility': { status: 'proficient', proofs: [] },
    'web-typography-layout': { status: 'proven', proofs: [] },
    'web-motion': { status: 'proven', proofs: [] },
    'web-canvas-svg': {
      status: 'proven',
      proofs: [
        {
          id: 'proof-canvas-1',
          title: 'therox-diamont/Skill_tree',
          url: 'https://github.com/therox-diamont/Skill_tree',
          type: 'github-repo',
          summary: 'Custom HiDPI 60fps HTML5 Canvas constellation engine with cursor-anchored zoom, pinch-to-zoom, and minimap sync.',
          tags: ['Canvas 2D', '60fps', 'Spatial Math'],
          challengeId: 'ch-canvas-1',
          verification: {
            status: 'verified',
            canonicalRepo: 'therox-diamont/Skill_tree',
            language: 'TypeScript',
            stars: 0,
            isPublic: true,
            ownerMatch: true,
            checkedAt: '2026-12-16',
          },
          addedAt: '2026-12-15',
        },
      ],
    },
    'sat-hit-testing': { status: 'proven', proofs: [] },
    'web-webgl-ui': { status: 'learning', notes: 'Exploring WebGPU shaders for particle starfields.', proofs: [] },

    // Engineering & Pro Tools illuminated constellation (3rd and final slot of Skill_tree!)
    'eng-gateway': { status: 'proven', proofs: [] },
    'eng-git-mastery': {
      status: 'proven',
      proofs: [
        {
          id: 'proof-git-1',
          title: 'therox-diamont/Skill_tree',
          url: 'https://github.com/therox-diamont/Skill_tree',
          type: 'github-repo',
          summary: 'Open-source repository architecture with automated graph collision validator and contributor PR guidelines.',
          tags: ['Git', 'GitHub', 'Open Source'],
          verification: {
            status: 'verified',
            canonicalRepo: 'therox-diamont/Skill_tree',
            language: 'TypeScript',
            stars: 0,
            isPublic: true,
            ownerMatch: true,
            checkedAt: '2026-12-16',
          },
          addedAt: '2026-12-15',
        },
      ],
    },
    'sat-gh-cli': { status: 'proven', proofs: [] },
    'eng-unix-shell': { status: 'proven', proofs: [] },
    'eng-issue-tracking': { status: 'proven', proofs: [] },
    'sat-jira': { status: 'proficient', proofs: [] },
    'sat-linear': { status: 'proven', proofs: [] },
    'eng-testing-pyramid': { status: 'proficient', proofs: [] },

    // Systems & OS illuminated constellation
    'sys-gateway': { status: 'proven', proofs: [] },
    'sys-c-cpp-rust': {
      status: 'proven',
      proofs: [
        {
          id: 'proof-rust-1',
          title: 'Zero-Copy Binary Parser in Rust',
          url: 'https://github.com/therox-diamont/rust-zero-copy-parser',
          type: 'github-repo',
          summary: 'Memory-safe zero-allocation binary wire format parser benchmarked against standard deserializers.',
          tags: ['Rust', 'Systems', 'Benchmarks'],
          challengeId: 'ch-rust-1',
          addedAt: '2026-11-20',
        },
      ],
    },
    'sat-valgrind-asan': { status: 'proven', proofs: [] },
    'sys-parsing-ast': {
      status: 'proven',
      proofs: [
        {
          id: 'proof-ast-1',
          title: 'Pratt Expression Compiler & Diagnostics',
          url: 'https://github.com/therox-diamont/pratt-lang',
          type: 'github-repo',
          summary: 'Hand-written lexer, Pratt parser, and span-annotated error renderer for a statically typed scripting language.',
          tags: ['Compilers', 'AST', 'Rust'],
          challengeId: 'ch-parse-1',
          addedAt: '2026-10-12',
        },
      ],
    },
    'sys-assembly': { status: 'proficient', proofs: [] },
    'sys-typecheck-ir': { status: 'learning', notes: 'Implementing SSA lowering and Hindley-Milner inference.', proofs: [] },

    // Algorithms & Theory illuminated constellation
    'algo-gateway': { status: 'proven', proofs: [] },
    'algo-graphs': {
      status: 'proven',
      proofs: [
        {
          id: 'proof-graph-1',
          title: 'A* & Dijkstra Real-Map Route Engine',
          url: 'https://github.com/therox-diamont/osm-route-engine',
          type: 'github-repo',
          summary: 'Bidirectional Dijkstra & A* Haversine router over OpenStreetMap road networks with frontier visualization.',
          tags: ['Graphs', 'A*', 'Algorithms'],
          challengeId: 'ch-graph-1',
          addedAt: '2026-11-05',
        },
      ],
    },
    'algo-dp-greedy': { status: 'proven', proofs: [] },
    'algo-trees-queries': { status: 'proficient', proofs: [] },
    'algo-sql-relational': { status: 'proven', proofs: [] },
    'sat-postgres': { status: 'proven', proofs: [] },
    'algo-storage-engines': { status: 'learning', notes: 'Building a toy LSM-tree key-value store with WAL recovery.', proofs: [] },

    // Cloud & Distributed
    'cloud-gateway': { status: 'proven', proofs: [] },
    'cloud-containers-ci': { status: 'proven', proofs: [] },
    'sat-docker-bk': { status: 'proven', proofs: [] },
    'cloud-time-ordering': { status: 'learning', notes: 'Studying Lamport clocks and linearizability.', proofs: [] },

    // Data & AI
    'ai-gateway': { status: 'proven', proofs: [] },
    'ai-llm-engineering': { status: 'proven', proofs: [] },
    'ai-rag-vectors': { status: 'learning', proofs: [] },
  },
};
