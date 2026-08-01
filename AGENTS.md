# AI Agent Instructions — Compact Folders

Purpose
- Help AI coding agents be immediately productive in this small static frontend project organized with compact folders.

Quick facts
- Project type: static frontend (HTML/CSS/JS). No build or test tooling detected.
- Serve locally with a static server: `python -m http.server 8000` or `npx serve .`.
- Entry points: `index.html`, `dashboard.html`, `detail.html`, `login.html`, `tambah.html`.
- Code lives in compact folders: `css/`, `js/`, `assets/`.

Conventions an agent should follow
- Prefer minimal, backward-compatible edits: avoid introducing build tooling unless asked.
- Keep secrets out of the repo. Ask the user to provide environment values when needed.
- Link to existing files instead of duplicating documentation.

Where to look first
- UI and layout: `index.html` and `css/style.css`.
- Client logic and integration points: `js/app.js`, `js/supabase.js`, `js/login.js`, `js/dashboard.js`, `js/detail.js`, `js/tambah.js`.
- Static assets: `assets/images/` (logos/mascot).

Common tasks & recommended patterns
- Add incremental JS features directly in `js/*.js` and reference them from HTML pages.
- If introducing dependencies (npm packages), add a minimal `package.json` and document the reason in this file.
- For API keys or Supabase config, create a `.env.example` and instruct the user to add a real `.env` locally (do not commit secrets).

When to ask the user
- Before adding build tooling (`package.json`, bundlers), or when requiring API keys.
- Before making global renames or moving files out of the compact folder layout.

Files added/modified by agents
- Prefer adding small scaffolding files at the repository root (e.g., `AGENTS.md`, `.env.example`).

Next suggestions
- Create `.env.example` for Supabase config if the user plans to integrate Supabase.
- Optionally add `dev-instructions.md` with commands to run a local static server.
