# Privacy Policy — CS Atlas

**Last updated:** December 2026

CS Atlas is a **100% local-first personal skill-tracking application**. We do not operate any backend server, user database, analytics tracker, or advertising network.

## What Data Is Stored

- **Your Atlas Progress & Linked Proofs**: Stored exclusively on your own device (`localStorage` in your browser/PWA, plus a crash-safe local JSON file inside your OS AppData folder when using the Tauri v2 Desktop app).
- **Optional GitHub Read-Only Token**: If you choose to paste a personal GitHub token to scan private repositories, it is held **strictly in RAM (React memory)** for the current session only. It is **never** written to `localStorage`, disk, logs, or any third-party server.

## Network Requests

CS Atlas makes outbound network requests **only** when you explicitly trigger a GitHub action (scanning your GitHub username, verifying a repository link, or running a repo-aware Verification Quiz):

- **`https://api.github.com`**: Read-only requests to inspect your repositories, languages, directory trees, manifests, READMEs, and selected source files.
- **Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`)**: Typography loading (web/desktop stylesheet).

No telemetry, crash reports, usage metrics, or personal identifiers are ever transmitted to the CS Atlas developers or any third party.

## Deleting or Exporting Your Data

You own 100% of your data. At any time inside **Proofs & Export**, you can export your entire profile as a portable `.json` file or reset your Atlas back to a clean blank slate.
