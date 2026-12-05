import React, { useState } from 'react';
import { Bot, CheckCircle2, Cpu, FileCode2, Layers, ShieldCheck, Sparkles, Terminal } from 'lucide-react';
import { Badge, Card, SegmentedControl } from '../../components';
import { CodeSnippet } from '../../patterns';

type ToolTab = 'universal' | 'cursor' | 'claude' | 'copilot' | 'codex' | 'antigravity';

const TOOL_GUIDES: Record<
  ToolTab,
  {
    title: string;
    subtitle: string;
    fileLabel: string;
    lang: string;
    code: string;
    steps: string[];
  }
> = {
  universal: {
    title: 'Works with any AI generator or prompt',
    subtitle: 'Drop Cornerstone into any React + Vite app and point your preferred AI tool at the open manifests (`AGENTS.md`, `llms.txt`, `ai/tokens.json`, `ai/components.json`).',
    fileLabel: 'Universal Prompt / Install',
    lang: 'bash',
    steps: [
      'Install `@cornerstone/design-system` directly from GitHub (`github:shizzleone/CornerStone`) and import `tokens.css` once in `main.tsx`.',
      'Copy `AGENTS.md`, `llms.txt`, `ai/tokens.json`, and `ai/components.json` into your project root or pass them as context.',
      'Tell any model: "Build using Cornerstone components & `var(--cs-*)` tokens only — zero hardcoded colors or one-off CSS."',
    ],
    code: `# 1. Install Cornerstone from GitHub in any React + Vite project
npm install github:shizzleone/CornerStone lucide-react

# 2. Import tokens once in src/main.tsx
import '@cornerstone/design-system/tokens.css';

# 3. Compose with Cornerstone components & patterns
import { Button, Card, Badge, Popover, DatePicker } from '@cornerstone/design-system';

# 4. Prompt any LLM (ChatGPT, Gemini, Claude, v0, Bolt, Lovable):
# "Read llms.txt and ai/components.json. Build this UI strictly using
# @cornerstone/design-system components and var(--cs-*) tokens."`,
  },
  cursor: {
    title: 'Cursor (.cursor/rules/cornerstone.mdc)',
    subtitle: 'Create a project rule in Cursor so Composer and Tab always import Cornerstone components and CSS tokens automatically.',
    fileLabel: '.cursor/rules/cornerstone.mdc',
    lang: 'markdown',
    steps: [
      'Create `.cursor/rules/cornerstone.mdc` in your repository.',
      'Reference `@llms.txt` and `@ai/components.json` in Cursor chat whenever scaffolding new screens.',
      'Cursor will automatically obey Light, Dark, Glass, and Brand Accent tokens.',
    ],
    code: `---
description: Enforce Cornerstone Design System 1.0 components and CSS variables
globs: ["src/**/*.tsx", "src/**/*.ts", "src/**/*.css"]
alwaysApply: true
---

# Cornerstone Design System Rules
- Always import UI primitives from \`@cornerstone/design-system\`.
- Always import \`@cornerstone/design-system/tokens.css\` once in \`src/main.tsx\`.
- Never hardcode hex colors, border radii, or shadows — use \`var(--cs-*)\` tokens.
- Read \`llms.txt\`, \`ai/tokens.json\`, and \`ai/components.json\` for exact prop APIs.`,
  },
  claude: {
    title: 'Claude Code (CLAUDE.md)',
    subtitle: 'Point Claude Code to Cornerstone’s open `AGENTS.md` and JSON manifests so every generated component stays 100% on-system.',
    fileLabel: 'CLAUDE.md',
    lang: 'markdown',
    steps: [
      'Add a `CLAUDE.md` file at your project root (or import `@AGENTS.md`).',
      'Include `llms.txt` and `ai/components.json` in your repo so Claude Code can look up exact props.',
      'Run `claude` as usual — all generated UI will inherit Light, Dark, and Glass parity.',
    ],
    code: `# Project Design System: Cornerstone 1.0

See @AGENTS.md and @llms.txt for full component and token rules.

## Strict UI Constraints
1. Compose UI exclusively from \`@cornerstone/design-system\` (\`Button\`, \`Card\`, \`Badge\`, \`Popover\`, \`DatePicker\`, etc.).
2. Use \`var(--cs-*)\` semantic CSS variables for all colors, spacing, and radii.
3. Check \`ai/components.json\` and \`ai/tokens.json\` before inventing any new component or token.`,
  },
  copilot: {
    title: 'GitHub Copilot & Windsurf',
    subtitle: 'Configure `.github/copilot-instructions.md` or `.windsurfrules` with Cornerstone’s open specification.',
    fileLabel: '.github/copilot-instructions.md',
    lang: 'markdown',
    steps: [
      'Save the instructions below to `.github/copilot-instructions.md` (for Copilot) or `.windsurfrules` (for Windsurf).',
      'Keep `llms.txt` and `ai/components.json` committed in your project.',
      'Copilot Chat / Cascade will automatically use Cornerstone components and `var(--cs-*)` tokens.',
    ],
    code: `# Cornerstone Design System Instructions

When generating React + TypeScript UI:
- Import components from \`@cornerstone/design-system\` (never build raw \`<button>\` or \`<input>\` replacements).
- Use \`var(--cs-background-base)\`, \`var(--cs-background-1)\`, \`var(--cs-label-primary)\`, \`var(--cs-label-secondary)\`, and \`var(--cs-border-1)\`.
- Use \`variant="glass" | "glow" | "shiny" | "gradient"\` on \`Button\` and \`glass="thin" | "regular" | "thick"\` on \`Card\` when optical glass is needed.
- Reference \`llms.txt\` and \`ai/components.json\` for exact prop names.`,
  },
  codex: {
    title: 'OpenAI Codex & Open Agents (AGENTS.md)',
    subtitle: 'Cornerstone ships with a root `AGENTS.md` following the open cross-agent standard — zero proprietary lock-in.',
    fileLabel: 'AGENTS.md',
    lang: 'markdown',
    steps: [
      'Copy `AGENTS.md` from the Cornerstone repo root into your project (or link it).',
      'Codex and other `AGENTS.md`-compatible agents read it automatically on startup.',
      'Agents inspect `ai/tokens.json` and `ai/components.json` for zero-drift code generation.',
    ],
    code: `# Cornerstone Design System — Universal Agent Instructions

1. Never hardcode raw hex colors, border radii, shadows, or one-off UI primitives.
2. Import tokens (\`@cornerstone/design-system/tokens.css\`) and components from \`@cornerstone/design-system\`.
3. Read \`llms.txt\`, \`ai/tokens.json\`, and \`ai/components.json\` before generating UI.`,
  },
  antigravity: {
    title: 'Google Antigravity (Skill + Rule)',
    subtitle: 'Optional global skill & rule integration if you use Antigravity alongside other tools.',
    fileLabel: '~/.gemini/config/rules/cornerstone-design-system.md',
    lang: 'markdown',
    steps: [
      'Antigravity automatically discovers `AGENTS.md` in any workspace, plus optional global skills in `~/.gemini/config/skills/`.',
      'All token and component rules remain identical to Cursor, Claude Code, Copilot, and Codex.',
      'Zero Antigravity-only dependencies exist in `@cornerstone/design-system` runtime code.',
    ],
    code: `# Cornerstone Design System Guardrail
Always build React UI using @cornerstone/design-system components, patterns, and var(--cs-*) semantic tokens.
Never hardcode hex colors, border-radius, or one-off button/card primitives.`,
  },
};

export const AiIntegrationPage: React.FC = () => {
  const [tool, setTool] = useState<ToolTab>('universal');
  const activeGuide = TOOL_GUIDES[tool];

  const aiEcosystem: Array<{
    name: string;
    standard: string;
    tint: string;
    icon: React.ReactNode;
  }> = [
    {
      name: 'Cursor',
      standard: '.cursor/rules',
      tint: 'rgba(15, 23, 42, 0.08)',
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path d="M12 2L20.5 7V17L12 22L3.5 17V7L12 2Z" fill="#18181b" stroke="#3f3f46" strokeWidth="1.2" />
          <path d="M12 2L20.5 7L12 12L3.5 7L12 2Z" fill="#52525b" />
          <path d="M9.5 8.5L16.8 12.1L12.3 13.6L10.8 17.6L9.5 8.5Z" fill="#ffffff" />
        </svg>
      ),
    },
    {
      name: 'Claude Code',
      standard: 'CLAUDE.md',
      tint: 'rgba(217, 119, 87, 0.14)',
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path d="M12 2.5V21.5M2.5 12H21.5M5.3 5.3L18.7 18.7M18.7 5.3L5.3 18.7" stroke="#d97757" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: 'Codex',
      standard: 'AGENTS.md',
      tint: 'rgba(16, 163, 127, 0.14)',
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="#10a37f" aria-hidden="true">
          <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.8956zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
        </svg>
      ),
    },
    {
      name: 'Copilot',
      standard: 'copilot.md',
      tint: 'rgba(37, 99, 235, 0.14)',
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path d="M7.5 7V5.5C7.5 4.4 8.4 3.5 9.5 3.5H14.5C15.6 3.5 16.5 4.4 16.5 5.5V7" stroke="#2563eb" strokeWidth="1.7" />
          <rect x="3" y="7" width="18" height="11.5" rx="5.75" fill="#2563eb" />
          <circle cx="9.2" cy="12.8" r="1.6" fill="#93c5fd" />
          <circle cx="14.8" cy="12.8" r="1.6" fill="#93c5fd" />
        </svg>
      ),
    },
    {
      name: 'Windsurf',
      standard: '.windsurfrules',
      tint: 'rgba(9, 182, 162, 0.14)',
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path d="M3.5 17C7.2 17 9.4 7.5 13 7.5C15.6 7.5 16.8 14.2 20.5 14.2" stroke="#09b6a2" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M4 11.5C6.8 11.5 8.6 5.2 11.8 5.2" stroke="#38bdf8" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: 'Antigravity',
      standard: 'SKILL.md',
      tint: 'rgba(0, 76, 255, 0.14)',
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="ag-grad" x1="4" y1="3" x2="20" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#004cff" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
          <path d="M12 3L19.5 19.5H15.8L12 10.8L8.2 19.5H4.5L12 3Z" fill="url(#ag-grad)" />
          <path d="M8.8 15.5H15.2" stroke="#38bdf8" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  return (
    <div className="space-y-10 pb-12">
      {/* Editorial Header + AI Ecosystem Grid */}
      <div
        className="relative overflow-hidden rounded-3xl border p-7 sm:p-10"
        style={{
          borderColor: 'var(--cs-border-1)',
          backgroundColor: 'var(--cs-background-base)',
          boxShadow: 'var(--cs-shadow-sm)',
        }}
      >
        <div
          aria-hidden="true"
          className="cs-aura-drift pointer-events-none absolute -top-24 left-3/4 w-[480px] h-[280px] rounded-full blur-3xl opacity-15"
          style={{ background: 'radial-gradient(circle, var(--cs-button-accent-fill-default) 0%, transparent 70%)' }}
        />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="purple" dot>Cornerstone 1.0 · Universal AI Spec</Badge>
              <Badge tone="green">Zero Vendor Lock-In</Badge>
            </div>
            <h1 className="text-[32px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.08] m-0" style={{ color: 'var(--cs-label-primary)' }}>
              Use Cornerstone with any AI generator
            </h1>
            <p className="text-[15.5px] leading-[1.65] m-0 max-w-xl" style={{ color: 'var(--cs-label-secondary)' }}>
              Built on open, tool-agnostic standards so teams can generate consistent, accessible UI in Cursor, Claude Code, Codex, GitHub Copilot, Windsurf, Antigravity, or any LLM.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {['AGENTS.md', 'llms.txt', 'ai/tokens.json', 'ai/components.json'].map((f) => (
                <code
                  key={f}
                  className="px-2.5 py-1 rounded-lg border text-[11.5px] font-mono font-semibold"
                  style={{
                    backgroundColor: 'var(--cs-background-1)',
                    borderColor: 'var(--cs-border-1)',
                    color: 'var(--cs-label-accent)',
                  }}
                >
                  {f}
                </code>
              ))}
            </div>
          </div>

          {/* Right: Full-Color AI Agent Ecosystem Showcase (Non-interactive) */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
            {aiEcosystem.map((agent) => (
              <div
                key={agent.name}
                className="p-3 rounded-2xl border flex items-center gap-3"
                style={{
                  backgroundColor: 'var(--cs-background-1)',
                  borderColor: 'var(--cs-border-1)',
                }}
              >
                <span
                  className="h-10 w-10 rounded-xl shrink-0 inline-flex items-center justify-center border"
                  style={{
                    backgroundColor: agent.tint,
                    borderColor: 'var(--cs-border-1)',
                  }}
                >
                  {agent.icon}
                </span>
                <div className="min-w-0">
                  <div className="text-[13px] font-bold truncate" style={{ color: 'var(--cs-label-primary)' }}>
                    {agent.name}
                  </div>
                  <div className="text-[10.5px] font-mono truncate" style={{ color: 'var(--cs-label-secondary)' }}>
                    {agent.standard}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Multi-Generator Setup Switcher */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--cs-label-accent)' }}>
              Choose Your AI Tool
            </div>
            <h2 className="text-[20px] font-bold tracking-tight m-0" style={{ color: 'var(--cs-label-primary)' }}>
              Drop-in setup guides
            </h2>
          </div>
          <div className="overflow-x-auto">
            <SegmentedControl
              size="sm"
              value={tool}
              onChange={(v) => setTool(v as ToolTab)}
              options={[
                { value: 'universal', label: 'Any AI / Prompt' },
                { value: 'cursor', label: 'Cursor' },
                { value: 'claude', label: 'Claude Code' },
                { value: 'copilot', label: 'Copilot / Windsurf' },
                { value: 'codex', label: 'Codex' },
                { value: 'antigravity', label: 'Antigravity' },
              ]}
            />
          </div>
        </div>

        <div key={tool} className="cs-animate-page grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <Card padding="lg" className="lg:col-span-5 space-y-5">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-[12px] font-semibold" style={{ color: 'var(--cs-label-accent)' }}>
                <Bot className="h-4 w-4" />
                <span>{activeGuide.fileLabel}</span>
              </div>
              <h3 className="text-[18px] font-bold m-0" style={{ color: 'var(--cs-label-primary)' }}>
                {activeGuide.title}
              </h3>
              <p className="text-[13.5px] leading-relaxed m-0" style={{ color: 'var(--cs-label-secondary)' }}>
                {activeGuide.subtitle}
              </p>
            </div>
            <div className="space-y-3 pt-2 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
              {activeGuide.steps.map((step, i) => (
                <div key={step} className="flex items-start gap-2.5 text-[13px] leading-relaxed" style={{ color: 'var(--cs-label-secondary)' }}>
                  <span className="font-mono text-[11px] font-bold pt-0.5 shrink-0" style={{ color: 'var(--cs-label-accent)' }}>
                    0{i + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </Card>

          <div className="lg:col-span-7">
            <CodeSnippet language={activeGuide.lang} code={activeGuide.code} />
          </div>
        </div>
      </div>

      {/* Open Machine-Readable Manifests */}
      <div className="space-y-4">
        <h2 className="text-[20px] font-bold tracking-tight m-0" style={{ color: 'var(--cs-label-primary)' }}>
          Open Machine-Readable Manifests
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: <FileCode2 className="h-4 w-4" />,
              file: 'AGENTS.md',
              title: 'Cross-Agent Standard',
              desc: 'Universal instruction file automatically discovered by Codex, Cursor, Claude Code, Copilot & Antigravity.',
            },
            {
              icon: <Terminal className="h-4 w-4" />,
              file: 'llms.txt',
              title: 'LLM System Index',
              desc: 'Concise inventory, golden rules, and Glass/Optical variant usage for instant prompt injection.',
            },
            {
              icon: <Layers className="h-4 w-4" />,
              file: 'ai/tokens.json',
              title: 'Full Token Graph',
              desc: 'Structured Light & Dark semantic variables, primitive ramps, typography, radii, and blurs.',
            },
            {
              icon: <Cpu className="h-4 w-4" />,
              file: 'ai/components.json',
              title: 'Component API Spec',
              desc: 'Machine-readable catalog of all 38 components, 21 patterns, props, and variants.',
            },
          ].map((m) => (
            <Card key={m.file} padding="md" className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span
                  className="h-8 w-8 rounded-lg inline-flex items-center justify-center"
                  style={{ backgroundColor: 'var(--cs-layer-accent-1-default)', color: 'var(--cs-label-accent)' }}
                >
                  {m.icon}
                </span>
                <code className="text-[11.5px] font-mono font-semibold" style={{ color: 'var(--cs-label-accent)' }}>
                  {m.file}
                </code>
              </div>
              <div>
                <div className="text-[14px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>{m.title}</div>
                <p className="text-[12.5px] leading-relaxed mt-1 m-0" style={{ color: 'var(--cs-label-secondary)' }}>{m.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Golden Guardrails */}
      <Card padding="lg" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: <CheckCircle2 className="h-4 w-4" />,
            title: 'Zero Proprietary Lock-In',
            desc: 'Pure React, TypeScript, and standard CSS custom properties — works in Vite, Next.js, Remix, or Astro.',
          },
          {
            icon: <ShieldCheck className="h-4 w-4" />,
            title: 'Guaranteed Contrast & A11y',
            desc: 'Generated UI automatically inherits WCAG AA/AAA contrast, focus halos, and reduced-motion/transparency support.',
          },
          {
            icon: <Sparkles className="h-4 w-4" />,
            title: 'Live Theme & Accent Ready',
            desc: 'Every AI-generated screen supports Light Mode, Dark Mode, Liquid Glass, and custom brand accents out of the box.',
          },
        ].map((g) => (
          <div key={g.title} className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[14px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>
              <span style={{ color: 'var(--cs-label-accent)' }}>{g.icon}</span>
              {g.title}
            </div>
            <p className="text-[13px] leading-relaxed m-0" style={{ color: 'var(--cs-label-secondary)' }}>{g.desc}</p>
          </div>
        ))}
      </Card>
    </div>
  );
};
