import type { DomainSeed } from '../../types/skill';

export const ENGINEERING_TOOLS_DOMAIN: DomainSeed = {
  domainId: 'engineering-tools',
  gateway: {
    id: 'eng-gateway',
    name: 'Professional Engineering Craft',
    shortName: 'Pro Craft Core',
    description:
      'The daily habits, terminal fluency, version control discipline, and team communication practices that separate hobby scripts from production engineering.',
    competencies: [
      'Work cleanly in Unix terminals with reproducible developer setups',
      'Collaborate asynchronously via clear pull requests, issues, and documentation',
      'Debug systematically and leave codebases cleaner than you found them',
    ],
    tools: ['Git', 'VS Code / Neovim', 'Bash / Zsh', 'GitHub'],
    tags: ['workflow', 'git', 'cli', 'professional', 'engineering'],
  },
  branches: [
    {
      id: 'eng-git-devex',
      name: 'Git, CLI & Developer Tooling',
      pillar: {
        id: 'eng-git-mastery',
        name: 'Git Internals & Branching Workflows',
        shortName: 'Git Mastery',
        description:
          'Commit graphs, interactive rebasing, bisecting regressions, worktrees, cherry-picking, signed commits, and trunk-based development.',
        competencies: [
          'Use git bisect to pinpoint regressions across thousands of commits in minutes',
          'Maintain clean, atomic commit histories using interactive rebase and reflog recovery',
        ],
        tools: ['Git', 'GitHub CLI (gh)', 'Delta', 'GPG / SSH Signing'],
        tags: ['git', 'trunk-based', 'bisect', 'worktrees', 'vcs'],
      },
      foundations: [
        {
          id: 'eng-unix-shell',
          name: 'Unix Shell, Scripting & Automation',
          shortName: 'Shell & CLI',
          description:
            'Mastering POSIX pipes, ripgrep, jq, awk, sed, tmux, SSH tunneling, dotfiles, and writing safe idempotent automation scripts.',
          competencies: [
            'Chain jq, ripgrep, awk, and xargs to analyze gigabytes of logs rapidly',
            'Automate repetitive project tasks cleanly with Makefiles or Justfiles',
          ],
          tools: ['Zsh / Bash', 'tmux', 'ripgrep', 'jq', 'Just / Make'],
          tags: ['bash', 'zsh', 'tmux', 'ripgrep', 'jq', 'automation'],
        },
        {
          id: 'eng-ide-debugging',
          name: 'IDE Mastery & Interactive Debugging',
          shortName: 'Debug & IDE',
          description:
            'Conditional breakpoints, watchpoints, remote container debugging, AST structural search/replace, LSP refactoring, and keyboard-first editing.',
          competencies: [
            'Diagnose complex state bugs with conditional breakpoints instead of print spam',
            'Configure reproducible DevContainers and workspace tasks for any team',
          ],
          tools: ['VS Code', 'JetBrains IDEs', 'Neovim', 'DevContainers'],
          tags: ['debugging', 'ide', 'neovim', 'devcontainers', 'lsp'],
        },
      ],
      notable: {
        id: 'eng-api-tooling',
        name: 'API Tooling, Mocking & Contracts',
        shortName: 'API Tooling',
        description:
          'Professional API lifecycle workflows with Postman/Bruno/Insomnia collections, OpenAPI/Swagger codegen, contract tests, and HTTP traffic inspection.',
          competencies: [
            'Maintain versioned API collections and automated contract assertions in CI',
            'Inspect and replay live HTTP/gRPC traffic with curl, HTTPie, and Proxyman/mitmproxy',
          ],
          tools: ['Postman', 'Bruno / Insomnia', 'Swagger / OpenAPI', 'HTTPie'],
          tags: ['postman', 'openapi', 'swagger', 'api-testing', 'mocking'],
        },
      specializations: [
        {
          id: 'eng-code-review',
          name: 'Code Review & Engineering Standards',
          shortName: 'Code Review',
          description:
            'Giving high-signal, constructive reviews focused on architecture, invariants, edge cases, and maintainability while automating formatting via linters.',
          competencies: [
            'Write concise PR descriptions with context, screenshots, and explicit test plans',
            'Enforce consistent formatting and lint gates via pre-commit hooks and CI',
          ],
          tools: ['GitHub PRs', 'Graphite', 'ESLint / Ruff', 'Pre-commit'],
          tags: ['code-review', 'pr-workflow', 'linting', 'standards'],
        },
        {
          id: 'eng-reproducible-env',
          name: 'Reproducible Dev Environments',
          shortName: 'Dev Envs',
          description:
            'Eliminating "works on my machine" using Docker Compose, Nix flakes, mise/asdf version managers, and hermetic dependency lockfiles.',
          competencies: [
            'Onboard new engineers to a full local stack with a single command',
            'Pin exact toolchains and dependencies reproducibly across macOS and Linux',
          ],
          tools: ['Docker Compose', 'Nix', 'mise / asdf', 'Direnv'],
          tags: ['docker-compose', 'nix', 'reproducible', 'devex'],
        },
        {
          id: 'eng-cli-design',
          name: 'Building Ergonomic CLI Tools',
          shortName: 'CLI Craft',
          description:
            'Designing developer-beloved CLIs with subcommands, shell completions, JSON output modes, exit codes, colored errors, and TUI dashboards.',
          competencies: [
            'Build a cross-platform CLI supporting both human-friendly TUIs and --json piping',
            'Follow POSIX conventions for stdin/stdout/stderr, signals, and exit status codes',
          ],
          tools: ['Clap (Rust)', 'Cobra (Go)', 'Bubble Tea', 'Commander'],
          tags: ['cli-design', 'tui', 'dx', 'posix'],
        },
      ],
      mastery: [
        {
          id: 'eng-release-eng',
          name: 'Release Engineering & SemVer',
          shortName: 'Release Eng',
          description:
            'Semantic versioning, automated changelogs (Changesets/Release Please), multi-platform binary packaging (Homebrew, npm, Cargo, PyPI), and rollbacks.',
          competencies: [
            'Automate signed multi-architecture releases triggered cleanly from git tags',
            'Manage deprecation windows and migration codemods without breaking users',
          ],
          tools: ['Changesets', 'GoReleaser', 'Semantic Release', 'GitHub Releases'],
          tags: ['semver', 'releases', 'packaging', 'changelog'],
        },
        {
          id: 'eng-codemods-migration',
          name: 'Large-Scale Refactoring & Codemods',
          shortName: 'Codemods',
          description:
            'Automated AST migrations (jscodeshift, ast-grep, Comby), Strangler Fig patterns, dual-writes, and zero-downtime codebase modernizations.',
          competencies: [
            'Write AST-based codemods updating hundreds of files safely with zero regressions',
            'Execute incremental migrations behind feature flags instead of risky rewrites',
          ],
          tools: ['ast-grep', 'jscodeshift', 'Semgrep', 'OpenRewrite'],
          tags: ['codemods', 'refactoring', 'ast-grep', 'migrations'],
        },
        {
          id: 'eng-ai-dev-workflows',
          name: 'AI-Assisted Engineering Workflows',
          shortName: 'AI DevEx',
          description:
            'Spec-driven development, context curation, verification harnesses, automated review bots, and auditing AI-generated code rigorously.',
          competencies: [
            'Pair AI coding assistants with strict typecheck, lint, and integration test gates',
            'Design reusable project rules, specs, and evaluation loops for team velocity',
          ],
          tools: ['MCP Tools', 'Custom Linters', 'Spec Docs', 'CI Eval Gates'],
          tags: ['ai-workflows', 'devex', 'verification', 'productivity'],
        },
      ],
      apex: {
        id: 'eng-apex-devex',
        name: 'Git, CLI & Developer Tooling',
        shortName: 'Git, CLI & DevEx Tooling',
        description:
          'Capstone mastery in developer ergonomics, Git internals, reproducible environments, automated codemods, and release engineering.',
        competencies: [
          'Multiply an entire engineering organization’s speed through crisp tooling and automation',
          'Ship rock-solid CLIs, release pipelines, and frictionless dev environments',
        ],
        tools: ['Git', 'Nix', 'Docker', 'ast-grep', 'GoReleaser'],
        tags: ['devex', 'tooling', 'git', 'capstone'],
      },
    },
    {
      id: 'eng-agile-delivery',
      name: 'Agile, Jira & Product Delivery',
      pillar: {
        id: 'eng-issue-tracking',
        name: 'Issue Tracking & Agile Workflows',
        shortName: 'Jira & Linear',
        description:
          'Managing backlogs, epics, sprint cycles, Kanban WIP limits, bug triage, SLA prioritization, and crisp ticket decomposition in Jira or Linear.',
        competencies: [
          'Break ambiguous initiatives into small, shippable, vertical-slice issues',
          'Track blockers, dependencies, and cycle time cleanly without process theater',
        ],
        tools: ['Jira', 'Linear', 'GitHub Projects', 'Shortcut'],
        tags: ['jira', 'linear', 'agile', 'kanban', 'scrum'],
      },
      foundations: [
        {
          id: 'eng-tech-docs',
          name: 'Technical Writing, ADRs & Diagrams',
          shortName: 'Docs & ADRs',
          description:
            'Writing Architecture Decision Records (ADRs), RFC design docs, runbooks, C4 architecture diagrams (Mermaid/Excalidraw), and onboarding guides.',
          competencies: [
            'Write clear 2-page RFCs exploring alternatives, trade-offs, and rollback plans',
            'Maintain living architecture diagrams directly alongside code in Git',
          ],
          tools: ['Notion', 'Confluence', 'Mermaid', 'Excalidraw', 'Docusaurus'],
          tags: ['adr', 'rfc', 'documentation', 'mermaid', 'notion'],
        },
        {
          id: 'eng-estimation-scope',
          name: 'Scoping, Risk & Trade-off Analysis',
          shortName: 'Scoping & Risk',
          description:
            'Identifying unknown unknowns early with timeboxed spikes, de-risking critical paths, managing technical debt pragmatically, and communicating delays.',
          competencies: [
            'Run 1-day architecture spikes to validate risky assumptions before full commitment',
            'Negotiate scope vs deadline transparently with product and design partners',
          ],
          tools: ['RFC Templates', 'Milestone Roadmaps', 'Risk Matrices'],
          tags: ['scoping', 'estimation', 'tech-debt', 'delivery'],
        },
      ],
      notable: {
        id: 'eng-feature-flags',
        name: 'Feature Flags & Progressive Rollouts',
        shortName: 'Feature Flags',
        description:
          'Decoupling code deployment from feature release via LaunchDarkly/PostHog/Unleash flags, percentage rollouts, kill switches, and flag hygiene.',
          competencies: [
            'Ship incomplete features safely behind dark-launch flags on main branch',
            'Implement instant kill switches and automated flag cleanup policies',
          ],
          tools: ['LaunchDarkly', 'PostHog', 'Unleash', 'OpenFeature'],
          tags: ['feature-flags', 'progressive-delivery', 'launchdarkly', 'posthog'],
        },
      specializations: [
        {
          id: 'eng-product-analytics',
          name: 'Product Telemetry & Funnel Analytics',
          shortName: 'Product Metrics',
          description:
            'Instrumenting clean event schemas (Amplitude, PostHog, Mixpanel), activation/retention funnels, cohort analysis, and privacy-respecting tracking.',
          competencies: [
            'Define strongly typed tracking plans tying features to user outcomes',
            'Diagnose drop-offs using funnel and session replay telemetry',
          ],
          tools: ['PostHog', 'Amplitude', 'Mixpanel', 'Segment'],
          tags: ['analytics', 'telemetry', 'product', 'funnels'],
        },
        {
          id: 'eng-design-collab',
          name: 'Design Handoff & Product Discovery',
          shortName: 'Figma & UX',
          description:
            'Collaborating early with designers in Figma, prototyping feasibility constraints, user interviews, edge-case states (empty/error/loading), and UX polish.',
          competencies: [
            'Inspect Figma specs, spacing tokens, and interactive prototypes accurately',
            'Catch missing loading, offline, and permission states before coding starts',
          ],
          tools: ['Figma', 'Loom', 'Storybook', 'Maze'],
          tags: ['figma', 'product-engineering', 'ux-collab', 'prototyping'],
        },
        {
          id: 'eng-oss-community',
          name: 'Open Source Maintainer Workflows',
          shortName: 'OSS Maintainer',
          description:
            'Licensing (MIT/Apache-2/GPL), issue templates, CONTRIBUTING.md, security advisories, triage automation, and welcoming community governance.',
          competencies: [
            'Structure an open-source repository so first-time contributors can land PRs easily',
            'Manage semantic releases, security advisories, and constructive issue triage',
          ],
          tools: ['GitHub Templates', 'Dependabot', 'Renovate', 'SPDX Licenses'],
          tags: ['open-source', 'oss', 'governance', 'community'],
        },
      ],
      mastery: [
        {
          id: 'eng-rfc-leadership',
          name: 'Cross-Team RFCs & Tech Strategy',
          shortName: 'Tech Strategy',
          description:
            'Driving alignment across multiple squads on shared platforms, API boundaries, multi-quarter technical roadmaps, and build-vs-buy decisions.',
          competencies: [
            'Lead high-stakes cross-team architecture reviews to clear consensus',
            'Evaluate build-vs-buy total cost of ownership objectively',
          ],
          tools: ['RFC Process', 'Architecture Reviews', 'Tech Radar'],
          tags: ['staff-engineering', 'strategy', 'rfc', 'leadership'],
        },
        {
          id: 'eng-incident-comms',
          name: 'Stakeholder Comms & Postmortems',
          shortName: 'Postmortems',
          description:
            'Running calm status-page communications during outages, facilitating blameless 5-Whys postmortems, and tracking systemic follow-up action items.',
          competencies: [
            'Write clear external incident updates and systemic root-cause analyses',
            'Turn outage lessons into automated guardrails rather than human checklists',
          ],
          tools: ['PagerDuty', 'Incident.io', 'Statuspage', 'Slack Workflows'],
          tags: ['postmortem', 'incident-comms', 'pagerduty', 'reliability'],
        },
        {
          id: 'eng-mentorship',
          name: 'Mentorship, Pairing & Team Topology',
          shortName: 'Mentorship',
          description:
            'Structured pair programming, onboarding plans, constructive feedback, Conway’s Law team boundaries, and elevating junior/mid engineers.',
          competencies: [
            'Unblock teammates through effective pairing without taking over the keyboard',
            'Design clear ownership boundaries minimizing cross-team coordination drag',
          ],
          tools: ['Team Topologies', 'Pairing Sessions', 'Onboarding Playbooks'],
          tags: ['mentorship', 'pairing', 'team-topologies', 'engineering-culture'],
        },
      ],
      apex: {
        id: 'eng-apex-delivery',
        name: 'Agile, Jira & Product Delivery',
        shortName: 'Agile, Jira & Product Delivery',
        description:
          'Capstone mastery in shipping impactful software products cleanly: Jira/Linear workflows, RFC leadership, feature flags, telemetry, and open-source craft.',
        competencies: [
          'Lead complex multi-sprint initiatives from ambiguous idea to measured user impact',
          'Elevate engineering culture through crisp writing, reviews, and calm execution',
        ],
        tools: ['Jira', 'Linear', 'Notion', 'Figma', 'PostHog', 'LaunchDarkly'],
        tags: ['agile', 'jira', 'product-delivery', 'capstone'],
      },
    },
    {
      id: 'eng-qa-observability',
      name: 'Quality, Testing & Production Ops',
      pillar: {
        id: 'eng-testing-pyramid',
        name: 'Testing Strategy, TDD & Coverage',
        shortName: 'Testing & TDD',
        description:
          'Balancing fast unit tests, real-database integration tests, contract tests, and focused E2E journeys without brittle mock hell.',
        competencies: [
          'Design test suites that give high refactor confidence while running in seconds',
          'Use Testcontainers to test real Postgres/Redis integrations cleanly in CI',
        ],
        tools: ['Vitest / Jest', 'Pytest', 'Testcontainers', 'Playwright'],
        tags: ['testing', 'tdd', 'integration-tests', 'testcontainers'],
      },
      foundations: [
        {
          id: 'eng-error-tracking',
          name: 'Error Tracking & Crash Diagnostics',
          shortName: 'Sentry & Logs',
          description:
            'Structured JSON logging, correlation IDs, source maps, Sentry release health, alert deduplication, and zero-PII log scrubbing.',
          competencies: [
            'Connect production stack traces directly to source maps and offending commits',
            'Enrich logs with trace/request IDs for instant cross-service debugging',
          ],
          tools: ['Sentry', 'Datadog Logs', 'Grafana Loki', 'Pino / Tracing'],
          tags: ['sentry', 'logging', 'error-tracking', 'debugging'],
        },
        {
          id: 'eng-static-quality',
          name: 'Static Analysis & Code Health',
          shortName: 'Sonar & Lint',
          description:
            'Cyclomatic complexity, dead-code elimination, dependency freshness, SonarQube/CodeClimate quality gates, and strict compiler flags.',
          competencies: [
            'Configure zero-warning strict typecheck and linter gates in CI',
            'Automate safe dependency upgrades with Renovate or Dependabot',
          ],
          tools: ['SonarQube', 'Clippy', 'TypeScript Strict', 'Renovate'],
          tags: ['sonarqube', 'static-analysis', 'code-quality', 'ci'],
        },
      ],
      notable: {
        id: 'eng-load-testing',
        name: 'Load Testing & Performance Budgets',
        shortName: 'Load Testing',
        description:
          'Realistic traffic replay and stress testing with k6, Locust, or Gatling; finding saturation cliffs, memory leaks, and p99 latency regressions.',
          competencies: [
            'Write scripted k6/Locust load tests validating throughput and p99 budgets in CI',
            'Pinpoint DB pool exhaustion, GC pauses, and N+1 queries under soak tests',
          ],
          tools: ['k6', 'Locust', 'Gatling', 'Artillery'],
          tags: ['load-testing', 'k6', 'performance', 'stress-test'],
        },
      specializations: [
        {
          id: 'eng-contract-testing',
          name: 'Contract & Schema Compatibility',
          shortName: 'Contract Tests',
          description:
            'Consumer-driven contracts (Pact), Protobuf/OpenAPI breaking-change detectors (Buf), and backward-compatible expand-and-contract DB migrations.',
          competencies: [
            'Prevent microservice breakage automatically with Buf/Pact schema checks in CI',
            'Execute zero-downtime expand-and-contract database column migrations',
          ],
          tools: ['Pact', 'Buf', 'Liquibase / Flyway', 'Atlas CLI'],
          tags: ['contract-testing', 'pact', 'buf', 'migrations'],
        },
        {
          id: 'eng-apm-dashboards',
          name: 'APM, Dashboards & Alert Hygiene',
          shortName: 'Datadog / Grafana',
          description:
            'Building actionable Grafana/Datadog dashboards around golden signals (latency, traffic, errors, saturation) with low-noise alerts.',
          competencies: [
            'Design dashboards that pinpoint root cause within 60 seconds during an incident',
            'Eliminate alert fatigue by alerting on symptoms (SLO burn) rather than noise',
          ],
          tools: ['Grafana', 'Datadog', 'Prometheus', 'Honeycomb'],
          tags: ['grafana', 'datadog', 'apm', 'dashboards', 'monitoring'],
        },
        {
          id: 'eng-mutation-chaos',
          name: 'Mutation Testing & Fault Injection',
          shortName: 'Mutation & Faults',
          description:
            'Evaluating test suite rigor with mutation testing (Stryker/cargo-mutants) and injecting controlled HTTP/DB/latency faults in staging.',
          competencies: [
            'Expose blind spots in high-coverage test suites using mutation testing',
            'Verify graceful degradation and retries under injected downstream timeouts',
          ],
          tools: ['Stryker', 'cargo-mutants', 'Toxiproxy', 'Gremlin'],
          tags: ['mutation-testing', 'toxiproxy', 'fault-injection', 'qa'],
        },
      ],
      mastery: [
        {
          id: 'eng-ci-acceleration',
          name: 'CI Speed, Caching & Flake Elimination',
          shortName: 'Fast CI & MergeQ',
          description:
            'Remote build caching, test sharding, merge queues, flaky-test quarantine automation, and keeping full PR feedback loops under 5 minutes.',
          competencies: [
            'Cut slow 30-minute CI pipelines down to <5 minutes via caching and sharding',
            'Build automatic flake detection and quarantine workflows',
          ],
          tools: ['GitHub Merge Queue', 'Buildkite', 'Turborepo Cache', 'Bazel'],
          tags: ['ci-speed', 'merge-queue', 'flaky-tests', 'caching'],
        },
        {
          id: 'eng-synthetic-canary',
          name: 'Synthetic Monitoring & Auto-Rollback',
          shortName: 'Synthetics',
          description:
            'Global synthetic user journeys (Checkly/Playwright), continuous canary verification, and automated rollback triggers on live regression.',
          competencies: [
            'Run global synthetic checks verifying critical checkout/auth flows every minute',
            'Wire automated deployment rollbacks when error budgets spike post-deploy',
          ],
          tools: ['Checkly', 'Datadog Synthetics', 'Argo Rollouts', 'Sentry'],
          tags: ['synthetics', 'canary', 'auto-rollback', 'reliability'],
        },
        {
          id: 'eng-quality-culture',
          name: 'End-to-End Engineering Quality Arch',
          shortName: 'Quality Arch',
          description:
            'Combining shift-left verification (types, contracts, fast tests) with shift-right safety (flags, canaries, observability) for continuous delivery.',
          competencies: [
            'Enable confident multiple-times-per-day production deploys with minimal incidents',
            'Measure and improve DORA metrics (lead time, deploy frequency, MTTR, CFR)',
          ],
          tools: ['DORA Metrics', 'OpenTelemetry', 'Feature Flags', 'CI/CD'],
          tags: ['dora', 'quality-engineering', 'continuous-delivery'],
        },
      ],
      apex: {
        id: 'eng-apex-quality',
        name: 'Quality, Testing & Production Ops',
        shortName: 'Quality, Testing & Ops',
        description:
          'Capstone mastery in high-confidence testing, load benchmarking, Sentry/Grafana/Datadog observability, fast CI, and zero-fear production delivery.',
        competencies: [
          'Build engineering verification systems that catch bugs early and recover rapidly',
          'Unite automated testing, load benchmarks, and actionable live telemetry',
        ],
        tools: ['Playwright', 'k6', 'Sentry', 'Datadog', 'Grafana', 'SonarQube'],
        tags: ['qa', 'testing', 'observability', 'capstone'],
      },
    },
  ],
};
