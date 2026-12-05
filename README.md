# Cornerstone Design System 1.0

An **AI-ready, tool-agnostic** React + TypeScript + Tailwind CSS design system synced 1-to-1 with Figma (`Cornerstone-Design-System`). Works seamlessly with **any** AI coding tool or generator (Cursor, Claude Code, OpenAI Codex, GitHub Copilot, Windsurf, Antigravity, or custom LLM prompts).

- **Live Documentation**: https://shizzleone.github.io/CornerStone/
- **Repository**: https://github.com/shizzleone/CornerStone

## Inventory
- **Foundations (10)**: Light & Dark Theme CSS variables (`--cs-*`), Primitive colors, Inter Variable typography, Spacing, Radii, Shadows, Gradients, Materials, and Physics Motion.
- **Components (37)**: Interactive, WCAG-accessible component library exported from `src/components` (including `glass`, `glow`, `shiny`, and `gradient` variants).
- **Patterns (21)**: Composed layouts, cards, charts, pickers, notifications, overlays, and navigation exported from `src/patterns`.
- **Miscellaneous (5)**: Brand logos, avatars, crypto icons, flags, file types, payment cards, loading states, and status indicators exported from `src/misc`.

## Installation & Quick Start

### 1. Install from GitHub
```bash
npm install github:shizzleone/CornerStone lucide-react
```

### 2. Import CSS Tokens Once (`src/main.tsx`)
```tsx
import '@cornerstone/design-system/tokens.css';
```

### 3. Use Components, Patterns & Theme Helpers
```tsx
import {
  Button,
  Card,
  Badge,
  setCornerstoneTheme,
  setCornerstoneAccent,
} from '@cornerstone/design-system';

export function Example() {
  return (
    <Card padding="lg">
      <Badge appearance="glass">New</Badge>
      <Button variant="primary" onClick={() => setCornerstoneTheme('dark')}>
        Switch to Dark Mode
      </Button>
    </Card>
  );
}
```

## Use With Any AI Agent
Cornerstone ships with open, vendor-neutral machine manifests:
- **`AGENTS.md`** — Universal agent rules (supported by Codex, Claude Code, Cursor, Copilot, Windsurf, and Antigravity).
- **`llms.txt`** — Concise LLM index & inventory.
- **`ai/tokens.json`** — Machine-readable Light/Dark token graph.
- **`ai/components.json`** — Component & pattern props/variants manifest.

Point any AI assistant at these files (or copy `AGENTS.md` + `llms.txt` into your project root) and prompt:
> *"Build this UI strictly using `@cornerstone/design-system` components and `var(--cs-*)` tokens — zero hardcoded colors or one-off CSS."*

## Run the Docs Locally
```bash
git clone https://github.com/shizzleone/CornerStone.git
cd CornerStone
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Feedback, Questions & Support
- **Email**: [doj82@icloud.com](mailto:doj82@icloud.com)
- **Issues**: https://github.com/shizzleone/CornerStone/issues

If Cornerstone helps your project, you can also support ongoing development via PayPal:

<img src="public/images/paypal-qr.png" alt="Support Cornerstone via PayPal" width="180" />

