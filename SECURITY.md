# Security Policy — CS Atlas

CS Atlas is designed with **defense-in-depth** across both the installable PWA and the dedicated **Tauri v2** desktop application.

## Security Architecture & Guarantees

1. **Strict Content Security Policy (CSP)**
   - The Tauri v2 desktop runtime (`src-tauri/tauri.conf.json`) enforces a strict CSP restricting script execution to bundled `'self'` assets, blocking `<object>` embeds and framing (`frame-ancestors 'none'`), and permitting outbound API calls exclusively to `https://api.github.com`.
2. **Least-Privilege Native Bridge (Tauri v2 ACL)**
   - `src-tauri/capabilities/default.json` grants only `core:default`.
   - The frontend has no arbitrary shell or filesystem access; it may invoke only read-only Git metadata scanning (`scan_local_repos`, blocking symlinks and OS system paths, bounded to depth `2` and `60` repos) and validated app-data profile persistence.
3. **Anti-XSS URL & JSON Import Sanitization**
   - Every imported or persisted proof URL passes through `src/utils/profileSanitizer.ts`, which allows strictly `https://` and `http://` schemes (blocking `javascript:`, `data:`, and `file:` vectors) and re-enforces the **max 3 skills per repository** recruiter credibility guardrail.
4. **Crash-Safe Atomic Local Persistence**
   - On Desktop, profile saves (`save_profile_atomic`) validate JSON structure, enforce a 2 MB size cap, write to a temporary file, call `fsync`, rotate a rolling `.bak` backup, and atomically rename into place—preventing profile corruption on crash or power loss.
5. **Supply-Chain & Binary Integrity**
   - `package-lock.json` and `src-tauri/Cargo.lock` pin exact dependency trees.
   - CI runs `npm audit --audit-level=high`, `npm run validate:atlas`, and `cargo test` on every push and PR.
   - Desktop releases publish **SHA-256 checksums** (`SHA256SUMS-*.txt`) so users can verify installer integrity before running `.exe`, `.msi`, `.dmg`, or `.AppImage` builds.

## Reporting a Vulnerability

If you discover a security vulnerability, please do **not** open a public issue with exploit details. Instead, report it privately via GitHub Security Advisories on `therox-diamont/Skill_tree`.
