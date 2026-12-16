# CS Atlas — Interactive Computer Science Skill Tree

An open-source, interactive **radial Computer Science skill tree** designed as a celestial Atlas. Map your journey from algorithms and systems kernels to web architecture, AI, security, embedded hardware, and professional engineering workflows—and **prove every skill with verifiable GitHub repositories and hands-on challenges**.

Available both as an **installable offline-ready PWA** (mobile & desktop web) and as a **dedicated native Desktop App built with Tauri v2 (macOS, Windows, Linux)**.

## Highlights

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
- **Pro-Tool Satellite Micro-Constellations**: 368 orbiting diamond tool & sub-skill nodes (`Jira`, `Linear`, `Docker`, `Playwright`, `Wireshark`, `Ghidra`, `Terraform`, `vLLM`, `KiCad`, `Zephyr`, `Prometheus`, etc.).
- **Recruiter Trust Guardrails**:
  - **Max 3 skills per repository** enforced across the Atlas via canonical URL normalization.
  - **Live GitHub Verification** via GitHub's public REST API (checks public visibility, primary language, stars, and owner match).
- **Challenge Studio (*Build to Prove It*)**: 1,463 tiered engineering challenges (**Starter · Builder · Hardcore**) with interactive acceptance checklists and one-click GitHub proof pre-filling.
- **PWA + Dedicated Desktop App (Tauri v2)**:
  - Install directly from any mobile or desktop browser with offline Service Worker caching and multi-touch pinch-to-zoom.
  - Run the dedicated Rust-backed **Tauri v2 Desktop App** to unlock the **Local Git Repository Scanner**, which inspects local project folders, extracts GitHub remotes, detects tech stacks, and suggests matching Atlas skill nodes.

## Getting Started

### Web & PWA

```bash
npm install
npm run dev
```

### Dedicated Desktop App (Tauri v2)

Requires the [Rust toolchain](https://rustup.rs/) and platform webview prerequisites.

```bash
npm run desktop:dev     # Launch native desktop window
npm run desktop:build   # Build native .dmg / .msi / .AppImage installer
```

### Validate Graph Integrity & Build

```bash
npm run validate:atlas
npm run build
```

## Automated CI & Desktop Installers

- **CI & Security Checks** (`.github/workflows/ci.yml`): Runs `npm audit`, validates the 675-node Atlas + anti-XSS sanitizer, builds the app, and executes the Rust desktop security test suite on every push and PR (works cleanly on private repositories with no GitHub Pages required).
- **Cross-Platform Desktop Releases** (`.github/workflows/desktop-release.yml`): Push a version tag (e.g., `git tag v0.2.0 && git push origin v0.2.0`) or trigger *Run workflow* on GitHub Actions to build standalone native **Windows (`.exe`/`.msi`)**, **macOS (`.dmg`)**, and **Linux (`.AppImage`/`.deb`)** installers along with SHA-256 checksums.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) to add new skills, industry pro tools, or *Build to Prove It* challenges.
