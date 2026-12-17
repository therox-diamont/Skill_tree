# Free Community Launch Guide — GitHub + itch.io + PWA (v0.4.0)

This guide walks through publishing **CS Atlas** across three **\$0** channels optimized for early user testing and community node feedback.

---

## 1. GitHub (Public Repo + Releases + Community Node Forms)

1. **Make the repository public** (required so anyone can download Releases and open Node Suggestion issues):
   - Open `https://github.com/therox-diamont/Skill_tree/settings` → **Danger Zone** → **Change repository visibility** → **Make public**.
2. **Generate all `v0.4.0` installers & the itch.io HTML5 ZIP automatically**:
   - Open **Actions → Build Dedicated Desktop App (Tauri v2) → Run workflow** (`main`).
   - Wait for all 4 jobs (`macos`, `linux`, `windows`, `package-web-itch`) to finish green.
3. **Publish the GitHub Release**:
   - Open **Releases** → edit the new **`CS Atlas Desktop v0.4.0`** draft → review the attached `.exe`, `.msi`, `.dmg`, `.deb`, `.AppImage` → click **Publish release**.
   - Also download the **`cs-atlas-web-itch-pwa-zip`** artifact from the workflow run (`CS.Atlas_0.4.0_web-itch-pwa.zip`) for Step 2 below.

---

## 2. itch.io (Instant Browser Play + Native Desktop Downloads)

1. Create a free creator account on [itch.io](https://itch.io) and click **Upload new project**.
2. Recommended project settings:
   - **Title**: `CS Atlas — Computer Science Skill Tree`
   - **Classification**: `Tool` (or `Educational`)
   - **Kind of project**: **`HTML`** *(this lets visitors explore CS Atlas immediately in the browser AND download the desktop builds on the same page!)*
   - **Pricing**: `$0 or donate` (Free / Pay What You Want)
3. **Upload Files**:
   - Upload `CS.Atlas_0.4.0_web-itch-pwa.zip` and check **"This file will be played in the browser"**.
   - Recommended viewport: `1280 × 760` (or `Auto-detect`) + check **Fullscreen button** + **Mobile friendly**.
   - Also upload the native installers from your GitHub Release (`CS.Atlas_0.4.0_x64-setup.exe` tagged **Windows**, `.dmg` tagged **macOS**, `.AppImage` tagged **Linux**).
4. **Suggested Tags**: `computer-science`, `skill-tree`, `developer-tools`, `educational`, `open-source`, `github`, `programming`, `career`.
5. **Ready-to-Paste Description**:

> **Map your entire Computer Science journey as an interactive celestial skill tree.**
>
> **CS Atlas** maps **675 CS skills & pro-tool satellites** across 9 major domains—from Algorithms, OS Kernels, and Cryptography to Distributed Systems, LLMs, Graphics, Embedded IoT, and Engineering Workflows.
>
> **What makes CS Atlas different:**
> - **100% Local-First & Private**: Starts completely blank. No accounts, no tracking, no backend servers—your map lives on your own device.
> - **GitHub Auto-Scanner + Noise Filter**: Enter your GitHub username to auto-map repos to matching skills (max 3 skills/repo) while automatically filtering out empty repos, unmodified forks, and throwaway snippets.
> - **Repo-Aware Verification Quizzes (≤10 Qs)**: Linked repos pre-validate nodes; pass a short quiz built from your actual project code & CS theory to officially mark each skill **Proven**.
> - **1,463 "Build to Prove It" Challenges**: Starter, Builder, and Hardcore mini-project ideas with interactive checklists.
>
> **Community Feedback Welcome!**
> Missing a skill, tool, or branch? Suggest new nodes or improvements directly on GitHub Issues:
> `https://github.com/therox-diamont/Skill_tree/issues/new/choose`

---

## 3. Free Installable PWA (Mobile iOS/Android & Desktop Web)

Because CS Atlas is 100% static and local-first, you can host the live PWA for **\$0** in under 2 minutes with automatic updates on every `git push`:

### Option A — Cloudflare Pages (Recommended: free unlimited bandwidth)
1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select `therox-diamont/Skill_tree`.
3. Build settings:
   - **Build command**: `npm run validate:atlas && npm run build`
   - **Build output directory**: `dist`
4. Deploy! `public/_headers` is already configured for PWA manifest + Service Worker caching.

### Option B — Vercel (Zero-config via `vercel.json`)
1. Go to [vercel.com/new](https://vercel.com/new) → import `therox-diamont/Skill_tree` → click **Deploy**.
2. `vercel.json` automatically configures build command, `dist` output, and PWA headers.

### Option C — GitHub Pages (Free once the repo is Public)
- Once `therox-diamont/Skill_tree` is Public, you can also enable **Settings → Pages** for a `https://therox-diamont.github.io/Skill_tree/` URL (`base: './'` is already compatible).

Once live, mobile users can open the URL in Safari (iOS) or Chrome (Android) and tap **Add to Home Screen / Install App** to get a full-screen offline CS Atlas app!
