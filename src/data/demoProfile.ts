import type { UserProfile } from '../types/skill';

export const BLANK_PROFILE: UserProfile = {
  displayName: 'Your Name',
  githubUsername: '',
  headline: 'Computer Science Engineer',
  bio: 'Mapping my Computer Science career with verifiable GitHub projects and engineering proof.',
  skills: {
    'cs-core': {
      status: 'proven',
      notes: 'Starting point of the CS Skill Atlas.',
      proofs: [],
    },
  },
};

export const DEMO_PROFILE: UserProfile = {
  displayName: 'Alex Mercer',
  githubUsername: 'therox-diamont',
  headline: 'Systems, Fullstack & Applied AI Engineer',
  bio: 'Interactive proof-of-work portfolio. Click any illuminated star or orbiting tool node to inspect repositories, challenges solved, and architecture notes.',
  skills: {
    'cs-core': {
      status: 'proven',
      notes: 'Core engineering discipline across systems, algorithms, and web platforms.',
      proofs: [
        {
          id: 'proof-core-1',
          title: 'therox-diamont/Skill_tree',
          url: 'https://github.com/therox-diamont/Skill_tree',
          type: 'github-repo',
          summary: 'Interactive radial CS Skill Atlas built with React, TypeScript, and a custom 60fps HTML5 Canvas constellation engine.',
          tags: ['TypeScript', 'Canvas', 'Architecture'],
          addedAt: '2026-12-15',
        },
      ],
    },
    // Web & UI illuminated constellation + satellites
    'web-gateway': {
      status: 'proven',
      proofs: [
        {
          id: 'proof-web-gw',
          title: 'therox-diamont/Skill_tree',
          url: 'https://github.com/therox-diamont/Skill_tree',
          type: 'github-repo',
          summary: 'Semantic HTML, custom CSS design system, and high-DPI browser canvas rendering.',
          tags: ['Web APIs', 'CSS', 'DOM'],
          addedAt: '2026-12-15',
        },
      ],
    },
    'sat-devtools': { status: 'proven', proofs: [] },
    'web-js-ts': {
      status: 'proven',
      proofs: [
        {
          id: 'proof-ts-1',
          title: 'Strict Type-Safe Graph Engine',
          url: 'https://github.com/therox-diamont/Skill_tree',
          type: 'github-repo',
          summary: 'End-to-end strict TypeScript data models for 670+ skill/tool nodes, polar layouts, and proof schemas.',
          tags: ['TypeScript', 'Generics'],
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
          title: 'Celestial Atlas Design Tokens',
          url: 'https://github.com/therox-diamont/Skill_tree',
          type: 'live-demo',
          summary: 'Custom token-driven dark celestial UI with keyboard navigation and zero utility bloat.',
          tags: ['Design System', 'CSS Variables'],
          addedAt: '2026-12-15',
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
          title: 'Radial Constellation Pan/Zoom Renderer',
          url: 'https://github.com/therox-diamont/Skill_tree',
          type: 'github-repo',
          summary: 'Custom HiDPI HTML5 Canvas engine with cursor-anchored zoom, spatial hit-testing, LOD typography, and live minimap sync.',
          tags: ['Canvas 2D', '60fps', 'Spatial Math'],
          addedAt: '2026-12-15',
        },
      ],
    },
    'sat-hit-testing': { status: 'proven', proofs: [] },
    'web-webgl-ui': { status: 'learning', notes: 'Exploring WebGPU shaders for particle starfields.', proofs: [] },

    // Engineering & Pro Tools illuminated constellation
    'eng-gateway': { status: 'proven', proofs: [] },
    'eng-git-mastery': {
      status: 'proven',
      proofs: [
        {
          id: 'proof-git-1',
          title: 'therox-diamont/Skill_tree',
          url: 'https://github.com/therox-diamont/Skill_tree',
          type: 'github-repo',
          summary: 'Clean modular open-source repository structure with automated graph validation and contributor guides.',
          tags: ['Git', 'GitHub', 'Open Source'],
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
          title: 'DAG Ancestor & Shortest-Path Visualizer',
          url: 'https://github.com/therox-diamont/Skill_tree',
          type: 'github-repo',
          summary: 'Real-time ancestor dependency resolution and path illumination across 670+ skill nodes.',
          tags: ['Graphs', 'BFS', 'Algorithms'],
          addedAt: '2026-12-15',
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
