# Cornerstone Design System — Universal Agent Instructions

This file provides tool-agnostic rules and API entry points for **any** AI coding assistant (Cursor, Claude Code, GitHub Copilot, Windsurf, OpenAI Codex, Antigravity, v0, Bolt, or custom LLM workflows).

## 1. Non-Negotiable Design Rules
1. **No hardcoded styles**: Never hardcode raw hex colors, border radii, shadows, or ad-hoc CSS buttons/cards/inputs.
2. **Import from `@cornerstone/design-system`**: Always import tokens (`@cornerstone/design-system/tokens.css`) once at your app entry point and compose UI from exported React components and patterns.
3. **Theme & Accent Parity**: Use semantic CSS custom properties (`var(--cs-background-base)`, `var(--cs-background-1)`, `var(--cs-label-primary)`, `var(--cs-label-secondary)`, `var(--cs-border-1)`, `var(--cs-button-accent-fill-default)`) so **Light Mode**, **Dark Mode**, **Liquid Glass** (`glass`), and **Brand Accents** work automatically.
4. **Accessible by Default**: Preserve WCAG AA/AAA contrast, `:focus-visible` rings, `prefers-reduced-motion`, and `prefers-reduced-transparency`.

## 2. Machine-Readable Context Files
Read these files before generating UI in a project using Cornerstone:
- `llms.txt` — Concise system index, golden rules, and full component/pattern inventory.
- `ai/tokens.json` — Complete Figma Light & Dark variable graph + primitive scales.
- `ai/components.json` — Exact component & pattern names, props, variants, and import paths.

## 3. Quick Start in Any React + Vite Project
```bash
npm install github:shizzleone/CornerStone lucide-react
```

```tsx
// main.tsx
import '@cornerstone/design-system/tokens.css';

// App.tsx
import { Button, Card, Badge, setCornerstoneTheme, setCornerstoneAccent } from '@cornerstone/design-system';
```
