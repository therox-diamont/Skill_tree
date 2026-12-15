import type { DomainSeed } from '../../types/skill';

export const WEB_UI_DOMAIN: DomainSeed = {
  domainId: 'web-ui',
  gateway: {
    id: 'web-gateway',
    name: 'Web Platform Foundations',
    shortName: 'Web Core',
    description:
      'Understanding how browsers parse HTML, CSS, and JavaScript, construct the DOM/CSSOM, execute the event loop, and communicate over HTTP.',
    competencies: [
      'Explain the critical rendering path from bytes to pixels',
      'Build semantic, responsive pages using native web APIs',
      'Debug network waterfalls, event bubbling, and layout thrashing',
    ],
    tags: ['html', 'css', 'javascript', 'browser', 'dom'],
  },
  branches: [
    {
      id: 'web-frontend-arch',
      name: 'Modern Frontend Architecture',
      pillar: {
        id: 'web-js-ts',
        name: 'JavaScript & TypeScript Mastery',
        shortName: 'JS & TS',
        description:
          'Deep fluency in ECMAScript runtime semantics (closures, prototypes, async iterators) and static type-level programming with TypeScript.',
        competencies: [
          'Model domain invariants using discriminated unions and generics',
          'Reason about microtasks, macrotasks, and memory leaks',
          'Author strict, zero-any libraries with inferred types',
        ],
        tags: ['typescript', 'javascript', 'ecmascript', 'types'],
      },
      foundations: [
        {
          id: 'web-semantic-dom',
          name: 'Semantic HTML & Modern CSS',
          shortName: 'HTML & CSS',
          description:
            'Mastering Grid, Flexbox, container queries, cascade layers, custom properties, and clean semantic document architecture.',
          competencies: [
            'Build complex fluid layouts without fragile hacks',
            'Use container queries, :has(), and logical properties effectively',
          ],
          tags: ['html5', 'css', 'grid', 'flexbox'],
        },
        {
          id: 'web-component-model',
          name: 'Component & Reactivity Models',
          shortName: 'Components',
          description:
            'Designing composable UI hierarchies across virtual DOM, fine-grained signals, and Web Components.',
          competencies: [
            'Build reusable headless primitives with clean composition APIs',
            'Understand reconciliation, memoization, and reactive dependency graphs',
          ],
          tags: ['react', 'vue', 'svelte', 'signals', 'web-components'],
        },
      ],
      notable: {
        id: 'web-state-arch',
        name: 'State Management & Data Fetching',
        shortName: 'State & Cache',
        description:
          'Separating server cache, client UI state, URL state, and deterministic state machines to prevent race conditions and stale views.',
        competencies: [
          'Implement optimistic updates, background revalidation, and cache invalidation',
          'Model complex multi-step flows with finite state machines',
        ],
        tags: ['state-machines', 'xstate', 'react-query', 'caching'],
      },
      specializations: [
        {
          id: 'web-bundlers',
          name: 'Build Tooling & Bundlers',
          shortName: 'Bundlers',
          description:
            'Configuring and optimizing Vite, Rollup, Webpack, ESBuild, tree-shaking, code-splitting, and module graphs.',
          competencies: [
            'Analyze bundle composition and eliminate dead code',
            'Write custom bundler plugins or AST transforms',
          ],
          tags: ['vite', 'webpack', 'esbuild', 'rollup', 'ast'],
        },
        {
          id: 'web-testing-fe',
          name: 'Frontend Testing & Quality',
          shortName: 'FE Testing',
          description:
            'Unit, component, visual regression, and end-to-end testing strategies that verify user behavior rather than implementation details.',
          competencies: [
            'Write resilient E2E suites with Playwright/Cypress',
            'Mock network boundaries cleanly with MSW',
          ],
          tags: ['playwright', 'vitest', 'testing-library', 'visual-regression'],
        },
        {
          id: 'web-monorepo-mf',
          name: 'Micro-Frontends & Monorepos',
          shortName: 'Monorepos',
          description:
            'Scaling frontend teams with workspace tooling, module federation, shared packages, and incremental CI builds.',
          competencies: [
            'Architect multi-package workspaces with strict dependency boundaries',
            'Design independent deployment pipelines for modular UI shells',
          ],
          tags: ['turborepo', 'nx', 'module-federation', 'workspaces'],
        },
      ],
      mastery: [
        {
          id: 'web-framework-internals',
          name: 'Framework Internals & Compilers',
          shortName: 'UI Compilers',
          description:
            'Building custom reconcilers, fine-grained signal runtimes, JSX transforms, or template compilers from scratch.',
          competencies: [
            'Implement a minimal reactive runtime or virtual DOM renderer',
            'Understand compiler-driven reactivity and hydration resumption',
          ],
          tags: ['reconciler', 'signals', 'hydration', 'compiler'],
        },
        {
          id: 'web-local-first',
          name: 'Local-First & Sync Engines',
          shortName: 'Local-First',
          description:
            'Building instant-response web apps backed by IndexedDB, SQLite-WASM, and CRDT-based bidirectional sync.',
          competencies: [
            'Implement offline-capable persistence with conflict resolution',
            'Design optimistic mutation queues with durable retry',
          ],
          tags: ['local-first', 'indexeddb', 'crdt', 'sync-engine'],
        },
        {
          id: 'web-perf-engineering',
          name: 'Browser Performance Engineering',
          shortName: 'Web Perf',
          description:
            'Profiling main-thread bottlenecks, Core Web Vitals (LCP, INP, CLS), Web Workers offloading, and memory heap diagnostics.',
          competencies: [
            'Diagnose long tasks and layout shifts in DevTools Performance traces',
            'Offload heavy computation to Web Workers and SharedArrayBuffer',
          ],
          tags: ['core-web-vitals', 'inp', 'lcp', 'web-workers', 'profiling'],
        },
      ],
      apex: {
        id: 'web-apex-frontend',
        name: 'Modern Frontend Architecture',
        shortName: 'Modern Frontend Architecture',
        description:
          'Capstone mastery in designing resilient, high-performance, large-scale client architectures, custom frameworks, and local-first web applications.',
        competencies: [
          'Lead end-to-end architecture for complex interactive web applications',
          'Demonstrate measurable wins in runtime latency, bundle size, and maintainability',
        ],
        tags: ['architecture', 'frontend', 'capstone'],
      },
    },
    {
      id: 'web-ui-experience',
      name: 'UI Engineering & Experience',
      pillar: {
        id: 'web-design-systems',
        name: 'Design Systems & Tokens',
        shortName: 'Design Systems',
        description:
          'Creating cohesive multi-theme token architectures, typography scales, spacing systems, and accessible component libraries.',
        competencies: [
          'Structure semantic design tokens for light/dark/high-contrast modes',
          'Document component variants, ergonomics, and breaking-change governance',
        ],
        tags: ['design-systems', 'tokens', 'ui', 'storybook'],
      },
      foundations: [
        {
          id: 'web-accessibility',
          name: 'Accessibility (WCAG & ARIA)',
          shortName: 'Accessibility',
          description:
            'Engineering inclusive interfaces with full keyboard navigation, focus management, screen-reader semantics, and contrast compliance.',
          competencies: [
            'Implement ARIA patterns (roving tabindex, focus traps, live regions)',
            'Audit and remediate real apps with screen readers and axe',
          ],
          tags: ['a11y', 'wcag', 'aria', 'keyboard'],
        },
        {
          id: 'web-typography-layout',
          name: 'Responsive Craft & Typography',
          shortName: 'Typography',
          description:
            'Fluid typographic scales, variable fonts, optical alignment, micro-spacing rhythm, and multi-device ergonomic layouts.',
          competencies: [
            'Design clear visual hierarchies across desktop, tablet, and mobile viewports',
            'Optimize webfont loading with zero layout shift',
          ],
          tags: ['typography', 'responsive', 'layout', 'visual-hierarchy'],
        },
      ],
      notable: {
        id: 'web-motion',
        name: 'Interaction & Motion Engineering',
        shortName: 'Motion UI',
        description:
          'Spring physics, compositor-only 60fps transitions, gesture-driven micro-interactions, View Transitions API, and reduced-motion respect.',
        competencies: [
          'Animate exclusively on GPU-composited properties (transform, opacity)',
          'Build fluid gesture physics (drag, inertia, snap points)',
        ],
        tags: ['animation', 'springs', 'view-transitions', 'gestures'],
      },
      specializations: [
        {
          id: 'web-canvas-svg',
          name: 'Interactive Canvas & SVG',
          shortName: 'Canvas & SVG',
          description:
            'Custom 2D vector editors, infinite zoomable canvases, hit-testing spatial indices, and high-density interactive charts.',
          competencies: [
            'Build pan/zoom/hit-test viewports running smoothly at 60fps',
            'Combine declarative SVG overlays with HiDPI Canvas rendering',
          ],
          tags: ['canvas', 'svg', 'd3', 'dataviz', 'interactive'],
        },
        {
          id: 'web-i18n',
          name: 'Internationalization & RTL',
          shortName: 'i18n & RTL',
          description:
            'Locale-aware formatting (Intl APIs), bidirectional right-to-left layouts, pluralization rules, and dynamic translation bundles.',
          competencies: [
            'Support RTL mirroring via CSS logical properties',
            'Handle ICU message formatting, dates, currencies, and collations',
          ],
          tags: ['i18n', 'l10n', 'rtl', 'intl'],
        },
        {
          id: 'web-rich-editors',
          name: 'Rich Text & Spatial Editors',
          shortName: 'Rich Editors',
          description:
            'Building document editors, node graphs, code editors, undo/redo command stacks, and collaborative cursors.',
          competencies: [
            'Implement transactional document models with Selection API mastery',
            'Build collaborative presence and undo/redo histories',
          ],
          tags: ['prosemirror', 'codemirror', 'contenteditable', 'undo-redo'],
        },
      ],
      mastery: [
        {
          id: 'web-webgl-ui',
          name: 'WebGL / WebGPU Creative UI',
          shortName: 'WebGPU UI',
          description:
            'Integrating GPU-accelerated shaders, particle fields, and 3D product scenes seamlessly into accessible web interfaces.',
          competencies: [
            'Build custom fragment shaders and interactive 3D canvases for the web',
            'Manage GPU memory budgets and graceful fallbacks cleanly',
          ],
          tags: ['webgl', 'webgpu', 'threejs', 'shaders'],
        },
        {
          id: 'web-virtualization',
          name: 'Data-Dense Virtualization',
          shortName: 'Virtual Grids',
          description:
            'Rendering 100,000+ rows, timelines, or tree nodes with virtual scrolling, sticky headers, and sub-millisecond filtering.',
          competencies: [
            'Implement variable-height virtual lists and 2D spreadsheet grids',
            'Maintain keyboard navigation and selection across virtualized windows',
          ],
          tags: ['virtualization', 'tables', 'performance', 'grids'],
        },
        {
          id: 'web-design-tooling',
          name: 'Design-to-Code Automation',
          shortName: 'Design Ops',
          description:
            'Automating Figma token sync, visual diff pipelines, icon compilers, and interactive component sandboxes.',
          competencies: [
            'Build automated token pipelines from design files to CSS/TS packages',
            'Maintain zero-drift living documentation and regression gates',
          ],
          tags: ['figma-api', 'style-dictionary', 'design-ops'],
        },
      ],
      apex: {
        id: 'web-apex-ui',
        name: 'UI Engineering & Experience',
        shortName: 'UI Engineering & Experience',
        description:
          'Capstone mastery in crafting tactile, inclusive, 60fps interactive software—from design systems to infinite canvases and rich collaborative editors.',
        competencies: [
          'Deliver software-grade web interfaces rivaling native desktop tools',
          'Unite visual polish, accessibility, and rendering performance',
        ],
        tags: ['ui-engineering', 'ux', 'capstone'],
      },
    },
    {
      id: 'web-platforms-fullstack',
      name: 'Web Platforms & Fullstack',
      pillar: {
        id: 'web-http-apis',
        name: 'HTTP & API Design',
        shortName: 'HTTP & APIs',
        description:
          'Designing predictable REST, RPC, and GraphQL contracts with clean pagination, idempotency, caching headers, and versioning.',
        competencies: [
          'Apply HTTP semantics (ETags, Cache-Control, status codes, CORS) properly',
          'Design type-safe end-to-end API contracts (OpenAPI, tRPC, GraphQL)',
        ],
        tags: ['http', 'rest', 'graphql', 'openapi', 'trpc'],
      },
      foundations: [
        {
          id: 'web-backend-runtimes',
          name: 'Backend Web Runtimes',
          shortName: 'Web Servers',
          description:
            'Building robust HTTP servers, middleware pipelines, request validation, and structured logging across Node, Go, Rust, or Python.',
          competencies: [
            'Build resilient request pipelines with graceful shutdown and timeouts',
            'Validate untrusted input at system boundaries using schemas',
          ],
          tags: ['nodejs', 'go', 'python', 'rust', 'middleware'],
        },
        {
          id: 'web-auth-sessions',
          name: 'Auth, Sessions & Identity',
          shortName: 'Auth & OIDC',
          description:
            'Implementing secure session cookies, OAuth 2.0, OpenID Connect, JWT pitfalls, Passkeys/WebAuthn, and RBAC/ABAC authorization.',
          competencies: [
            'Implement OAuth2 PKCE and HttpOnly SameSite session flows',
            'Enforce fine-grained authorization policies at every endpoint',
          ],
          tags: ['oauth2', 'oidc', 'webauthn', 'passkeys', 'rbac'],
        },
      ],
      notable: {
        id: 'web-rendering-strategies',
        name: 'SSR, Streaming & Edge Rendering',
        shortName: 'SSR & Edge',
        description:
          'Balancing static generation, streaming server rendering, islands architecture, and edge caching for global sub-100ms TTFB.',
        competencies: [
          'Choose optimal rendering boundaries (CSR, SSR, ISR, RSC) per route',
          'Configure stale-while-revalidate CDN caching and cache invalidation tags',
        ],
        tags: ['ssr', 'streaming', 'edge', 'nextjs', 'rsc'],
      },
      specializations: [
        {
          id: 'web-realtime',
          name: 'Real-Time Web (WS, SSE, WebRTC)',
          shortName: 'Real-Time',
          description:
            'Bi-directional low-latency messaging with WebSockets, Server-Sent Events, peer-to-peer WebRTC data channels, and pub/sub fanout.',
          competencies: [
            'Implement reconnection backoff, heartbeats, and message ordering',
            'Scale WebSocket gateways horizontally via Redis/NATS pub-sub',
          ],
          tags: ['websockets', 'sse', 'webrtc', 'realtime'],
        },
        {
          id: 'web-pwa-apis',
          name: 'PWAs & Advanced Browser APIs',
          shortName: 'PWAs & APIs',
          description:
            'Service Workers, Cache Storage, Background Sync, Web Push, File System Access API, and WebBluetooth/WebUSB.',
          competencies: [
            'Build installable offline-ready Progressive Web Apps',
            'Handle Service Worker lifecycle updates safely without breaking clients',
          ],
          tags: ['pwa', 'service-worker', 'web-apis', 'offline'],
        },
        {
          id: 'web-security-headers',
          name: 'Web Application Security',
          shortName: 'Web Sec',
          description:
            'Defending against XSS, CSRF, SSRF, clickjacking, and supply-chain injection using strict CSP, Trusted Types, and origin isolation.',
          competencies: [
            'Configure strict Content-Security-Policy with nonces',
            'Eliminate injection and prototype pollution vectors systematically',
          ],
          tags: ['csp', 'xss', 'csrf', 'cors', 'security'],
        },
      ],
      mastery: [
        {
          id: 'web-wasm',
          name: 'WebAssembly in Production',
          shortName: 'WebAssembly',
          description:
            'Compiling Rust/C++ modules to WASM for near-native compute in the browser: media processing, CAD, SQL engines, and sandboxes.',
          competencies: [
            'Bridge JS and WASM memory efficiently with minimal serialization overhead',
            'Use WASM SIMD and threads via SharedArrayBuffer',
          ],
          tags: ['wasm', 'rust', 'emscripten', 'browser-compute'],
        },
        {
          id: 'web-edge-platforms',
          name: 'Edge Compute & Multi-Tenant SaaS',
          shortName: 'Edge SaaS',
          description:
            'Designing multi-tenant isolation, custom domains, rate limiting, webhook delivery engines, and global edge workers.',
          competencies: [
            'Implement reliable signed webhook delivery with exponential backoff',
            'Design tenant isolation across routing, storage, and billing quotas',
          ],
          tags: ['edge-workers', 'multi-tenant', 'webhooks', 'saas'],
        },
        {
          id: 'web-seo-growth',
          name: 'Technical SEO & Web Telemetry',
          shortName: 'SEO & RUM',
          description:
            'Crawl budgets, structured JSON-LD metadata, dynamic sitemaps, Real User Monitoring (RUM), and privacy-safe analytics.',
          competencies: [
            'Instrument custom RUM beacons to track real user latencies globally',
            'Engineer crawlable, indexable dynamic web platforms',
          ],
          tags: ['seo', 'rum', 'telemetry', 'structured-data'],
        },
      ],
      apex: {
        id: 'web-apex-fullstack',
        name: 'Web & Fullstack Platforms',
        shortName: 'Web & Fullstack Platforms',
        description:
          'Capstone mastery in architecting end-to-end internet-scale web platforms uniting real-time systems, WebAssembly, edge compute, and rock-solid security.',
        competencies: [
          'Ship complete production web platforms with strong security and global speed',
          'Own the full vertical slice from browser runtime to distributed APIs',
        ],
        tags: ['fullstack', 'web-platform', 'capstone'],
      },
    },
  ],
};
