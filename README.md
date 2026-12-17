# CS Atlas — Interactive Computer Science Skill Tree

An open-source, **100% local-first** interactive **radial Computer Science skill tree** designed as a celestial Atlas. Explore **675 skills & pro-tool satellites** across 9 CS domains, connect your GitHub account to **auto-map and filter real projects**, and **prove mastery** through **1,463 hands-on challenges** and **repo-aware verification quizzes**.

Runs anywhere for free:
- **Live Installable Offline PWA (Mobile iOS/Android & Web)**: **[https://therox-diamont.github.io/Skill_tree/](https://therox-diamont.github.io/Skill_tree/)**
- **Standalone Native Desktop App (Tauri v2)**: **[Download latest Release](https://github.com/therox-diamont/Skill_tree/releases/latest)** — Windows (`.exe`/`.msi`), macOS (`.dmg`), Linux (`.AppImage`/`.deb`)
- **Instant Browser & Desktop Edition (itch.io)**: **[https://therox-diamont.itch.io/cs-atlas](https://therox-diamont.itch.io/cs-atlas)**

---

## Key Features (v0.4.0)

- **Clean Blank Start & 100% Local Privacy**: Every download starts completely empty (`1 / 675`) with zero pre-linked accounts or servers. Your progress and linked repositories stay strictly on your own device (`localStorage` + crash-safe atomic disk mirror on Desktop). See [PRIVACY.md](./PRIVACY.md).
- **9 Radial CS Domains & 675 Interactive Nodes**:
  1. **Web & UI** — Modern Frontend Architecture, UI Engineering & Experience, Web & Fullstack Platforms
  2. **Systems & OS** — Kernel & Operating Systems, Low-Level & Compilers, Virtualization & High-Perf Systems
  3. **Data & AI** — Machine Learning & Statistics, Deep Learning & Vision 3D, LLMs, GenAI & MLOps
  4. **Security & Crypto** — Applied Cryptography, Offensive Security & AppSec, Defensive & Cloud Security
  5. **Cloud & Distributed** — Networking & Protocols, Distributed Systems, Cloud Native & Platform Eng
  6. **Algorithms & Theory** — Algorithms & Complexity, Formal Methods & Theory, Databases & Software Architecture
  7. **Graphics & Media** — Video, Streaming & Dataviz, Real-Time 3D & Shaders, Game Engines & Simulation
  8. **Embedded & IoT** — Microcontrollers & Firmware, Digital Electronics & FPGA, IoT, Robotics & Edge
  9. **Engineering & Pro Tools** — Git/CLI/DevEx, Agile/Jira/Linear Delivery, Testing/k6/Sentry/Datadog Ops
- **368 Pro-Tool & Sub-Skill Satellites**: Orbiting diamond nodes (`Jira`, `Linear`, `Docker`, `Playwright`, `Wireshark`, `Ghidra`, `Terraform`, `vLLM`, `KiCad`, `Zephyr`, `Prometheus`, etc.).
- **Smart GitHub Auto-Scanner & Low-Signal Filter**:
  - Scans your public GitHub repos (and optionally private repos with an in-memory read-only token) and maps each repo to up to **3 matching CS skills** (hard guardrail: max 3 skills per repo).
  - Automatically flags and filters out empty repos (`<15 KB`), unmodified forks, profile READMEs, and throwaway `hello-world`/`sandbox` snippets.
- **Two-Stage Skill Verification (*Pre-Validated → Verification Quiz → Proven*)**:
  - Linked GitHub projects **pre-validate** nodes (marked with an animated violet dashed ring and `Pending` filter).
  - To officially acquire a node as **Proven**, CS Atlas inspects your actual GitHub repository (languages, directory tree, manifests, README, and real source symbols) and generates a short **≤10-question Verification Quiz** blending questions on your own code with CS domain mastery questions (70% pass threshold).
- **Challenge Studio (*Build to Prove It*)**: 1,463 tiered engineering challenges (**Starter · Builder · Hardcore**) with interactive acceptance checklists.

---

## Community Feedback & Node Suggestions

CS Atlas is designed to grow with the Computer Science community! Help us make the map more accurate and complete:

- **[Suggest a New Skill Node or Pro Tool](https://github.com/therox-diamont/Skill_tree/issues/new?template=suggest-skill-node.yml)**
- **[Improve an Existing Node, Prerequisite, or Quiz Question](https://github.com/therox-diamont/Skill_tree/issues/new?template=improve-existing-node.yml)**
- **[Report a Bug](https://github.com/therox-diamont/Skill_tree/issues/new?template=bug-report.yml)**
- Read [CONTRIBUTING.md](./CONTRIBUTING.md) if you want to submit a Pull Request directly.

---

## Getting Started (Local Dev & Packaging)

```bash
npm install
npm run dev             # Local web / PWA dev server
npm run validate:atlas  # Validate 675 nodes, 0 collisions, sanitizer & quiz tests
npm run build           # Production web / PWA build (dist/)
npm run package:itch    # Build & zip itch.io HTML5/PWA bundle
```

### Dedicated Desktop App (Tauri v2)

Requires the [Rust toolchain](https://rustup.rs/) and platform WebView prerequisites:

```bash
npm run desktop:dev     # Launch native desktop window
npm run desktop:build   # Build native .exe/.msi, .dmg, or .AppImage/.deb
```

## Publishing for Free (GitHub + itch.io + PWA)

See [LAUNCH_GUIDE.md](./LAUNCH_GUIDE.md) for the complete zero-cost launch checklist covering **GitHub Releases**, **itch.io** (HTML5 + native downloads), and **free PWA hosting** (Cloudflare Pages / Vercel / GitHub Pages).
