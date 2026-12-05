# Cornerstone Design System 1.0

An **AI-ready, tool-agnostic** React + TypeScript + Tailwind CSS design system synced 1-to-1 with Figma (`Cornerstone-Design-System`). Works seamlessly with **any** AI coding tool or generator (Cursor, Claude Code, OpenAI Codex, GitHub Copilot, Windsurf, Antigravity, or custom LLM prompts).

- **Repository**: https://github.com/shizzleone/CornerStone
- **Live Documentation (GitHub Pages)**: https://shizzleone.github.io/CornerStone/

## Inventory
- **Foundations (10)**: Light & Dark Theme CSS variables (`--cs-*`), Primitive colors, Inter Variable typography, Spacing, Radii, Shadows, Gradients, Materials, and Physics Motion.
- **Components (37)**: Interactive, WCAG-accessible component library exported from `src/components` (including `glass`, `glow`, `shiny`, and `gradient` variants).
- **Patterns (21)**: Composed layouts, cards, charts, pickers, notifications, overlays, and navigation exported from `src/patterns`.
- **Miscellaneous (5)**: Brand logos, avatars, crypto icons, flags, file types, payment cards, loading states, and status indicators exported from `src/misc`.

## Use With Any AI Generator
Cornerstone ships with open, vendor-neutral machine manifests:
- **`AGENTS.md`** — Universal agent rules (supported by Codex, Claude Code, Cursor, Copilot, Windsurf, and Antigravity).
- **`llms.txt`** — Concise LLM index & inventory.
- **`ai/tokens.json`** — Machine-readable Light/Dark token graph.
- **`ai/components.json`** — Component & pattern props/variants manifest.

## Run Locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## GitHub Pages Deployment
Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the documentation site and deploys it to GitHub Pages. To enable it in GitHub, go to **Settings → Pages → Source** and select **GitHub Actions**.
