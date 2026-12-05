import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';
import { Badge, Button, Card, SegmentedControl } from '../../components';

/* ============================================================================
   1. MOTION PAGE — Exact Figma Easing Graphs (28 Cubic-Bezier + 10 Springs)
============================================================================ */
interface BezierCurve {
  name: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  duration: number;
}

interface SpringPreset {
  name: string;
  durationMs: number;
  mass: number;
  stiffness: number;
  damping: number;
}

const FIGMA_BEZIER_CURVES: BezierCurve[] = [
  { name: 'Anticipate', x1: 1.0, y1: -0.4, x2: 0.35, y2: 0.95, duration: 1.0 },
  { name: 'Quick Out', x1: 0.0, y1: 0.0, x2: 0.2, y2: 1.0, duration: 1.0 },
  { name: 'Overshoot Out', x1: 0.17, y1: 0.89, x2: 0.32, y2: 1.27, duration: 1.0 },
  { name: 'Swift Out', x1: 0.17, y1: 0.89, x2: 0.32, y2: 1.1, duration: 1.0 },
  { name: 'Snappy Out', x1: 0.19, y1: 1.0, x2: 0.22, y2: 1.0, duration: 1.0 },
  { name: 'In Out', x1: 0.42, y1: 0.0, x2: 0.58, y2: 1.0, duration: 1.0 },
  { name: 'In Quad', x1: 0.55, y1: 0.09, x2: 0.68, y2: 0.53, duration: 1.0 },
  { name: 'In Cubic', x1: 0.55, y1: 0.06, x2: 0.68, y2: 0.19, duration: 1.0 },
  { name: 'In Quart', x1: 0.9, y1: 0.03, x2: 0.69, y2: 0.22, duration: 1.0 },
  { name: 'In Quint', x1: 0.76, y1: 0.05, x2: 0.85, y2: 0.06, duration: 1.0 },
  { name: 'In Expo', x1: 0.95, y1: 0.05, x2: 0.8, y2: 0.04, duration: 1.0 },
  { name: 'In Circ', x1: 0.6, y1: 0.04, x2: 0.98, y2: 0.34, duration: 1.0 },
  { name: 'Out Quad', x1: 0.25, y1: 0.46, x2: 0.45, y2: 0.94, duration: 1.0 },
  { name: 'Out Cubic', x1: 0.21, y1: 0.61, x2: 0.35, y2: 1.0, duration: 1.0 },
  { name: 'Out Quart', x1: 0.17, y1: 0.84, x2: 0.44, y2: 1.0, duration: 1.0 },
  { name: 'Out Quint', x1: 0.23, y1: 1.0, x2: 0.32, y2: 1.0, duration: 1.0 },
  { name: 'Out Expo', x1: 0.19, y1: 1.0, x2: 0.22, y2: 1.0, duration: 1.0 },
  { name: 'Out Circ', x1: 0.07, y1: 0.82, x2: 0.17, y2: 1.0, duration: 1.0 },
  { name: 'In Out Quad', x1: 0.46, y1: 0.03, x2: 0.52, y2: 0.95, duration: 1.0 },
  { name: 'In Out Cubic', x1: 0.65, y1: 0.04, x2: 0.35, y2: 1.0, duration: 1.0 },
  { name: 'In Out Quart', x1: 0.77, y1: 0.0, x2: 0.17, y2: 1.0, duration: 1.0 },
  { name: 'In Out Quint', x1: 0.86, y1: 0.0, x2: 0.07, y2: 1.0, duration: 1.0 },
  { name: 'In Out Expo', x1: 1.0, y1: 0.0, x2: 0.0, y2: 1.0, duration: 1.0 },
  { name: 'In Out Circ', x1: 0.79, y1: 0.14, x2: 0.15, y2: 0.86, duration: 1.0 },
  { name: 'In Out Base', x1: 0.25, y1: 0.1, x2: 0.25, y2: 1.0, duration: 1.0 },
  { name: 'In', x1: 0.42, y1: 0.0, x2: 1.0, y2: 1.0, duration: 1.0 },
  { name: 'Out', x1: 0.0, y1: 0.0, x2: 0.58, y2: 1.0, duration: 1.0 },
  { name: 'Linear', x1: 0.0, y1: 0.0, x2: 1.0, y2: 1.0, duration: 1.0 },
];

const FIGMA_SPRINGS: SpringPreset[] = [
  { name: 'Bouyant', durationMs: 1151.29, mass: 10.0, stiffness: 900.0, damping: 80.0 },
  { name: 'Elegant', durationMs: 581.71, mass: 1.2, stiffness: 150.0, damping: 19.0 },
  { name: 'Bob', durationMs: 400.45, mass: 0.1, stiffness: 131.1, damping: 2.3 },
  { name: 'Fling', durationMs: 460.52, mass: 4.0, stiffness: 800.0, damping: 80.0 },
  { name: 'Swift', durationMs: 153.51, mass: 0.3, stiffness: 280.0, damping: 18.0 },
  { name: 'Float', durationMs: 1228.05, mass: 2.0, stiffness: 290.0, damping: 15.0 },
  { name: 'Slow', durationMs: 449.28, mass: 0.2, stiffness: 26.7, damping: 4.1 },
  { name: 'Snap', durationMs: 184.21, mass: 0.4, stiffness: 320.0, damping: 20.0 },
  { name: 'Stern', durationMs: 368.41, mass: 1.2, stiffness: 550.0, damping: 30.0 },
  { name: 'Boingoingoing', durationMs: 614.02, mass: 0.1, stiffness: 1000.0, damping: 1.5 },
];

function evalSpringProgress(mass: number, stiffness: number, damping: number, elapsedSec: number): number {
  const w0 = Math.sqrt(stiffness / mass);
  const zeta = damping / (2 * Math.sqrt(stiffness * mass));
  if (zeta < 1) {
    const wd = w0 * Math.sqrt(1 - zeta * zeta);
    return 1 - Math.exp(-zeta * w0 * elapsedSec) * (Math.cos(wd * elapsedSec) + ((zeta * w0) / wd) * Math.sin(wd * elapsedSec));
  }
  return 1 - Math.exp(-w0 * elapsedSec) * (1 + w0 * elapsedSec);
}

/** Exact cubic-bezier evaluator: given time fraction x in [0,1], solves for parametric t then returns y(t). */
function evalCubicBezier(x1: number, y1: number, x2: number, y2: number, x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sampleX = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sampleDX = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  const sampleY = (t: number) => ((ay * t + by) * t + cy) * t;

  let t = x;
  for (let i = 0; i < 6; i++) {
    const err = sampleX(t) - x;
    if (Math.abs(err) < 1e-5) break;
    const d = sampleDX(t);
    if (Math.abs(d) < 1e-5) break;
    t -= err / d;
  }
  if (t < 0 || t > 1) {
    let lo = 0;
    let hi = 1;
    t = x;
    for (let i = 0; i < 12; i++) {
      const v = sampleX(t);
      if (v < x) lo = t;
      else hi = t;
      t = (lo + hi) / 2;
    }
  }
  return sampleY(t);
}

function buildSpringSvgPath(mass: number, stiffness: number, damping: number, durationMs: number): string {
  const pts: string[] = [];
  const steps = 60;
  const totalSec = durationMs / 1000;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * totalSec;
    const y = evalSpringProgress(mass, stiffness, damping, t);
    const px = 16 + (i / steps) * 148;
    const py = 96 - Math.max(-0.35, Math.min(1.45, y)) * 68;
    pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  return pts.join(' ');
}

type MotionPreviewMode = 'slide' | 'scale' | 'rotate';

interface MotionRunnerProps {
  mode: MotionPreviewMode;
  durationMs: number;
  accentColor: string;
  playSignal: number;
  evaluate: (tNorm: number, elapsedSec: number) => number;
  renderGraph: (tNorm: number, progress: number, running: boolean) => React.ReactNode;
}

const MotionLivePreview: React.FC<MotionRunnerProps> = ({
  mode,
  durationMs,
  accentColor,
  playSignal,
  evaluate,
  renderGraph,
}) => {
  const [state, setState] = useState<{ tNorm: number; progress: number; running: boolean }>({
    tNorm: 0,
    progress: 0,
    running: false,
  });
  const rafRef = useRef<number | null>(null);
  const evalRef = useRef(evaluate);
  evalRef.current = evaluate;

  useEffect(() => {
    if (playSignal === 0) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const start = performance.now();
    const tick = (now: number) => {
      const elapsedMs = now - start;
      const tNorm = Math.min(1, elapsedMs / durationMs);
      const progress = evalRef.current(tNorm, elapsedMs / 1000);
      if (tNorm < 1) {
        setState({ tNorm, progress, running: true });
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setState({ tNorm: 1, progress: 1, running: false });
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [playSignal, durationMs]);

  const { tNorm, progress, running } = state;
  // Slide uses 14%..86% of track so anticipation (<0) and overshoot (>1) stay visible!
  const slidePct = 14 + progress * 72;
  const linearPct = 14 + tNorm * 72;

  return (
    <div className="space-y-3">
      {/* SVG Curve with live glowing tracer */}
      <div className="rounded-xl border p-2" style={{ backgroundColor: 'var(--cs-background-1)', borderColor: 'var(--cs-border-1)' }}>
        {renderGraph(tNorm, progress, running || tNorm > 0)}
      </div>

      {/* Live Multi-Mode Stage */}
      <div
        className="relative h-12 rounded-xl border overflow-hidden flex items-center justify-center"
        style={{ backgroundColor: 'var(--cs-background-1)', borderColor: 'var(--cs-border-1)' }}
      >
        {mode === 'slide' && (
          <>
            {/* Start & Finish goal markers */}
            <span className="absolute top-2 bottom-2 w-px border-l border-dashed" style={{ left: '14%', borderColor: 'var(--cs-border-2)' }} />
            <span className="absolute top-2 bottom-2 w-px border-l border-dashed" style={{ left: '86%', borderColor: 'var(--cs-border-2)' }} />
            {/* Ghost Linear reference dot for instant comparison */}
            <span
              className="absolute h-3.5 w-3.5 -ml-[7px] rounded-full opacity-35"
              title="Linear reference"
              style={{ left: `${linearPct}%`, backgroundColor: 'var(--cs-label-secondary)' }}
            />
            {/* Actual Eased / Spring dot */}
            <span
              className="absolute h-6 w-6 -ml-3 rounded-full shadow-md border-2 border-white"
              style={{ left: `${slidePct}%`, backgroundColor: accentColor }}
            />
          </>
        )}

        {mode === 'scale' && (
          <div className="flex items-center gap-6">
            <span
              className="h-7 w-7 rounded-lg opacity-25 border"
              style={{
                backgroundColor: 'var(--cs-label-secondary)',
                transform: `scale(${0.45 + tNorm * 0.75})`,
              }}
            />
            <span
              className="h-7 w-7 rounded-lg shadow-md"
              style={{
                backgroundColor: accentColor,
                transform: `scale(${Math.max(0.2, 0.45 + progress * 0.75)})`,
              }}
            />
          </div>
        )}

        {mode === 'rotate' && (
          <div className="flex items-center gap-8">
            <span
              className="h-7 w-7 rounded-lg opacity-25"
              style={{
                backgroundColor: 'var(--cs-label-secondary)',
                transform: `rotate(${tNorm * 180}deg)`,
              }}
            />
            <span
              className="h-7 w-7 rounded-lg shadow-md flex items-center justify-center"
              style={{
                backgroundColor: accentColor,
                transform: `rotate(${progress * 180}deg)`,
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white -translate-y-1.5" />
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export const MotionFoundationPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'bezier' | 'springs'>('all');
  const [previewMode, setPreviewMode] = useState<MotionPreviewMode>('slide');
  const [globalPlay, setGlobalPlay] = useState(0);
  const [cardPlay, setCardPlay] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState<string | null>(null);

  const copyCss = (css: string, name: string) => {
    navigator.clipboard?.writeText(css);
    setCopied(name);
    window.setTimeout(() => setCopied(null), 1800);
  };

  const replayCard = (name: string) => {
    setCardPlay((prev) => ({ ...prev, [name]: (prev[name] ?? 0) + 1 }));
  };

  return (
    <div className="space-y-10 w-full text-left">
      {/* Header & Controls matching Figma Easing Graphs */}
      <Card padding="lg" className="space-y-5" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <Badge tone="blue">Easing Graphs</Badge>
              <span className="text-[12px]" style={{ color: 'var(--cs-label-tertiary)' }}>Credits to easing.dev (Alex &amp; Lochie)</span>
            </div>
            <h3 className="text-[24px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>
              Cornerstone Motion Curves &amp; Physics Springs
            </h3>
            <p className="text-[13.5px] leading-relaxed m-0" style={{ color: 'var(--cs-label-secondary)' }}>
              Powered by a live frame-by-frame physics &amp; cubic-bezier solver. A <strong>gray ghost dot</strong> moves at constant Linear speed alongside each curve so you can immediately feel anticipation, deceleration, and real spring oscillation — while the glowing tracer dot rides the SVG graph in sync.
            </p>
          </div>
          <Button size="sm" variant="accent" leadingIcon={<Play className="h-3.5 w-3.5" />} onClick={() => setGlobalPlay((n) => n + 1)}>
            Replay All
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
          <SegmentedControl
            size="sm"
            value={filter}
            onChange={(v) => setFilter(v as 'all' | 'bezier' | 'springs')}
            options={[
              { value: 'all', label: 'All (38)' },
              { value: 'bezier', label: 'Cubic-Bezier (28)' },
              { value: 'springs', label: 'Springs (10)' },
            ]}
          />
          <div className="flex items-center gap-2">
            <span className="text-[11.5px] font-medium" style={{ color: 'var(--cs-label-secondary)' }}>Test mode:</span>
            <SegmentedControl
              size="sm"
              value={previewMode}
              onChange={(v) => {
                setPreviewMode(v as MotionPreviewMode);
                setGlobalPlay((n) => n + 1);
              }}
              options={[
                { value: 'slide', label: 'Slide + Ghost' },
                { value: 'scale', label: 'Scale Pop' },
                { value: 'rotate', label: 'Rotate' },
              ]}
            />
          </div>
        </div>
      </Card>

      {copied && (
        <div className="fixed bottom-6 right-6 z-50 cs-animate-pop inline-flex items-center gap-1.5 text-[12.5px] font-medium px-4 py-2 rounded-full shadow-lg" style={{ backgroundColor: 'var(--cs-background-primary)', color: 'var(--cs-label-white)' }}>
          <Check className="h-4 w-4" /> Copied {copied} CSS
        </div>
      )}

      {/* 28 CUBIC-BEZIER EASING CARDS */}
      {(filter === 'all' || filter === 'bezier') && (
        <div className="space-y-5">
          <h4 className="text-[20px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>
            Cubic-Bezier Curves (28)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FIGMA_BEZIER_CURVES.map((c) => {
              const cssVal = `cubic-bezier(${c.x1}, ${c.y1}, ${c.x2}, ${c.y2})`;
              const cssSnippet = `transition-timing-function: ${cssVal};`;
              const sx = (v: number) => 16 + v * 148;
              const sy = (v: number) => 96 - v * 68;
              const playSignal = globalPlay + (cardPlay[c.name] ?? 0);

              return (
                <Card key={c.name} padding="md" className="flex flex-col justify-between gap-4" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-[16px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>{c.name}</div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => replayCard(c.name)}
                        className="h-7 px-2.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer hover:opacity-85"
                        style={{ backgroundColor: 'var(--cs-layer-accent-1-default)', color: 'var(--cs-label-accent)' }}
                      >
                        <Play className="h-3 w-3" /> Test
                      </button>
                      <button
                        type="button"
                        aria-label={`Copy ${c.name} CSS`}
                        onClick={() => copyCss(cssSnippet, c.name)}
                        className="h-7 w-7 rounded-full inline-flex items-center justify-center cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <MotionLivePreview
                    mode={previewMode}
                    durationMs={c.duration * 1000}
                    accentColor="var(--cs-button-accent-fill-default)"
                    playSignal={playSignal}
                    evaluate={(tNorm) => evalCubicBezier(c.x1, c.y1, c.x2, c.y2, tNorm)}
                    renderGraph={(tNorm, progress, showTracer) => (
                      <svg viewBox="0 0 180 120" className="w-full h-28 overflow-visible">
                        <rect x="16" y="28" width="148" height="68" fill="none" stroke="var(--cs-border-1)" strokeDasharray="3 3" />
                        <line x1={sx(0)} y1={sy(0)} x2={sx(1)} y2={sy(1)} stroke="var(--cs-border-2)" strokeWidth="1" strokeDasharray="2 3" />
                        <line x1={sx(0)} y1={sy(0)} x2={sx(c.x1)} y2={sy(c.y1)} stroke="var(--cs-border-2)" strokeWidth="1.2" />
                        <line x1={sx(1)} y1={sy(1)} x2={sx(c.x2)} y2={sy(c.y2)} stroke="var(--cs-border-2)" strokeWidth="1.2" />
                        <path
                          d={`M ${sx(0)} ${sy(0)} C ${sx(c.x1)} ${sy(c.y1)}, ${sx(c.x2)} ${sy(c.y2)}, ${sx(1)} ${sy(1)}`}
                          fill="none"
                          stroke="var(--cs-button-accent-fill-default)"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <circle cx={sx(c.x1)} cy={sy(c.y1)} r="3" fill="var(--cs-button-accent-fill-default)" opacity="0.55" />
                        <circle cx={sx(c.x2)} cy={sy(c.y2)} r="3" fill="var(--cs-utility-purple-color)" opacity="0.55" />
                        {showTracer && (
                          <>
                            <line x1={sx(tNorm)} y1="28" x2={sx(tNorm)} y2="96" stroke="var(--cs-button-accent-fill-default)" strokeWidth="1" opacity="0.3" />
                            <circle cx={sx(tNorm)} cy={sy(progress)} r="5" fill="var(--cs-button-accent-fill-default)" stroke="#ffffff" strokeWidth="2" />
                          </>
                        )}
                      </svg>
                    )}
                  />

                  {/* Exact Figma x1/y1/x2/y2/Duration Readout */}
                  <div className="grid grid-cols-5 gap-1 text-center py-2 rounded-xl border" style={{ backgroundColor: 'var(--cs-background-1)', borderColor: 'var(--cs-border-1)' }}>
                    {[
                      { k: 'x1', v: c.x1.toFixed(2) },
                      { k: 'y1', v: c.y1.toFixed(2) },
                      { k: 'x2', v: c.x2.toFixed(2) },
                      { k: 'y2', v: c.y2.toFixed(2) },
                      { k: 'Dur', v: `${c.duration.toFixed(1)}s` },
                    ].map((cell) => (
                      <div key={cell.k}>
                        <div className="text-[9.5px] uppercase" style={{ color: 'var(--cs-label-tertiary)' }}>{cell.k}</div>
                        <div className="text-[11px] font-mono font-semibold tabular-nums" style={{ color: 'var(--cs-label-primary)' }}>{cell.v}</div>
                      </div>
                    ))}
                  </div>

                  <code className="text-[10.5px] font-mono block truncate" style={{ color: 'var(--cs-label-secondary)' }}>
                    {cssVal}
                  </code>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* 10 PHYSICS SPRING PRESETS */}
      {(filter === 'all' || filter === 'springs') && (
        <div className="space-y-5 pt-6 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
          <h4 className="text-[20px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>
            Physics Spring Presets (10)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FIGMA_SPRINGS.map((sp) => {
              const pathD = buildSpringSvgPath(sp.mass, sp.stiffness, sp.damping, sp.durationMs);
              const cssSnippet = `transition-duration: ${sp.durationMs}ms;\n/* Spring: mass ${sp.mass}, stiffness ${sp.stiffness}, damping ${sp.damping} */`;
              const playSignal = globalPlay + (cardPlay[sp.name] ?? 0);

              return (
                <Card key={sp.name} padding="md" className="flex flex-col justify-between gap-4" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[16px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>{sp.name}</div>
                      <div className="text-[11px] font-mono" style={{ color: 'var(--cs-label-secondary)' }}>{sp.durationMs}ms</div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => replayCard(sp.name)}
                        className="h-7 px-2.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer hover:opacity-85"
                        style={{ backgroundColor: 'var(--cs-utility-purple-background)', color: 'var(--cs-utility-purple-label)' }}
                      >
                        <Play className="h-3 w-3" /> Test
                      </button>
                      <button
                        type="button"
                        aria-label={`Copy ${sp.name}`}
                        onClick={() => copyCss(cssSnippet, sp.name)}
                        className="h-7 w-7 rounded-full inline-flex items-center justify-center cursor-pointer hover:bg-[var(--cs-layer-primary-1-default)]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <MotionLivePreview
                    mode={previewMode}
                    durationMs={sp.durationMs}
                    accentColor="var(--cs-utility-purple-color)"
                    playSignal={playSignal}
                    evaluate={(_tNorm, elapsedSec) => evalSpringProgress(sp.mass, sp.stiffness, sp.damping, elapsedSec)}
                    renderGraph={(tNorm, progress, showTracer) => {
                      const px = 16 + tNorm * 148;
                      const py = 96 - Math.max(-0.35, Math.min(1.45, progress)) * 68;
                      return (
                        <svg viewBox="0 0 180 120" className="w-full h-28 overflow-visible">
                          <line x1="16" y1="28" x2="164" y2="28" stroke="var(--cs-border-2)" strokeDasharray="3 3" />
                          <path d={pathD} fill="none" stroke="var(--cs-utility-purple-color)" strokeWidth="2.5" strokeLinecap="round" />
                          {showTracer && (
                            <>
                              <line x1={px} y1="16" x2={px} y2="104" stroke="var(--cs-utility-purple-color)" strokeWidth="1" opacity="0.3" />
                              <circle cx={px} cy={py} r="5" fill="var(--cs-utility-purple-color)" stroke="#ffffff" strokeWidth="2" />
                            </>
                          )}
                        </svg>
                      );
                    }}
                  />

                  {/* Mass / Stiffness / Damping */}
                  <div className="grid grid-cols-3 gap-2 text-center py-2 rounded-xl border" style={{ backgroundColor: 'var(--cs-background-1)', borderColor: 'var(--cs-border-1)' }}>
                    {[
                      { k: 'Mass', v: sp.mass.toFixed(2) },
                      { k: 'Stiffness', v: sp.stiffness.toFixed(1) },
                      { k: 'Damping', v: sp.damping.toFixed(1) },
                    ].map((cell) => (
                      <div key={cell.k}>
                        <div className="text-[9.5px] uppercase" style={{ color: 'var(--cs-label-tertiary)' }}>{cell.k}</div>
                        <div className="text-[11.5px] font-mono font-semibold tabular-nums" style={{ color: 'var(--cs-label-primary)' }}>{cell.v}</div>
                      </div>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   2. GRID & SPACING PAGE — Exact Figma 8-Point Spacing Notes & Layout Grids
============================================================================ */
const FIGMA_SPACING_SCALE = [
  { token: 'spacing-0', px: 0 },
  { token: 'spacing-1', px: 4 },
  { token: 'spacing-2', px: 8 },
  { token: 'spacing-3', px: 12 },
  { token: 'spacing-4', px: 16 },
  { token: 'spacing-5', px: 20 },
  { token: 'spacing-6', px: 24 },
  { token: 'spacing-7', px: 32 },
  { token: 'spacing-8', px: 40 },
  { token: 'spacing-9', px: 48 },
  { token: 'spacing-10', px: 64 },
  { token: 'spacing-11', px: 80 },
  { token: 'spacing-12', px: 96 },
  { token: 'spacing-13', px: 128 },
  { token: 'spacing-14', px: 160 },
  { token: 'spacing-15', px: 192 },
  { token: 'spacing-16', px: 224 },
  { token: 'spacing-17', px: 256 },
];

export const GridSpacingFoundationPage: React.FC = () => {
  const [gridMode, setGridMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const cols = gridMode === 'desktop' ? 12 : gridMode === 'tablet' ? 8 : 4;

  return (
    <div className="space-y-12 w-full text-left">
      {/* 8-Point Grid System Overview */}
      <Card padding="lg" className="space-y-6" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
        <div className="space-y-2 max-w-3xl">
          <Badge tone="blue">Spacing Notes</Badge>
          <h3 className="text-[28px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>
            8-Point Grid System &amp; Spatial Scale
          </h3>
          <p className="text-[14px] leading-relaxed" style={{ color: 'var(--cs-label-secondary)' }}>
            The Cornerstone Design System spacing system is heavily inspired by the 8-Point Grid System, a design methodology that uses multiples of 8 (with 4px half-steps for tight UI density) to create consistent, scalable, and predictable layouts from 0px to 256px.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
          {[
            { title: 'Consistency', desc: 'By adhering to a common spacing unit, all elements align cleanly across every screen.' },
            { title: 'Efficiency', desc: 'Designers and engineers pick directly from predefined spacing tokens instead of guessing pixel values.' },
            { title: 'Scalability', desc: 'Predictable spatial rhythm scales effortlessly from 390px mobile screens to 1232px+ desktop views.' },
          ].map((b) => (
            <div key={b.title} className="p-4 rounded-xl border" style={{ backgroundColor: 'var(--cs-background-1)', borderColor: 'var(--cs-border-1)' }}>
              <div className="text-[14px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>{b.title}</div>
              <p className="text-[12.5px] mt-1 leading-relaxed m-0" style={{ color: 'var(--cs-label-secondary)' }}>{b.desc}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Complete 18-Step Spacing Scale (spacing-0 .. spacing-17) */}
      <div className="space-y-4">
        <h4 className="text-[20px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>
          Complete 18-Step Spacing Scale (`spacing-0` → `spacing-17`)
        </h4>
        <Card padding="lg" className="space-y-2.5" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
          {FIGMA_SPACING_SCALE.map((row) => (
            <div key={row.token} className="flex items-center gap-4 text-[13px]">
              <code className="w-28 font-mono shrink-0" style={{ color: 'var(--cs-label-primary)' }}># {row.token}</code>
              <span className="w-14 tabular-nums font-semibold shrink-0" style={{ color: 'var(--cs-label-secondary)' }}>{row.px}px</span>
              <div className="flex-1 flex items-center">
                <div
                  className="h-3.5 rounded-full transition-all"
                  style={{
                    width: `${Math.max(row.px === 0 ? 4 : 8, row.px * 1.4)}px`,
                    maxWidth: '100%',
                    backgroundColor: row.px === 0 ? 'var(--cs-border-2)' : 'var(--cs-button-accent-fill-default)',
                  }}
                />
              </div>
            </div>
          ))}
        </Card>
      </div>

      {/* Practical Application: Corner Radius & Gap */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card padding="lg" className="space-y-4" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
          <div>
            <h4 className="text-[18px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Corner Radius Scale</h4>
            <p className="text-[13px] mt-1" style={{ color: 'var(--cs-label-secondary)' }}>Consistent border-radius tokens mapped to the spatial scale.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { name: 'sharp', px: '0px', css: '--cs-radius-none' },
              { name: 'xsmall', px: '4px', css: '--cs-radius-xsmall' },
              { name: 'small', px: '8px', css: '--cs-radius-small' },
              { name: 'medium', px: '12px', css: '--cs-radius-medium' },
              { name: 'large', px: '16px', css: '--cs-radius-large' },
              { name: 'full', px: '9999px', css: '--cs-radius-full' },
            ].map((r) => (
              <div key={r.name} className="p-3 rounded-xl border text-center space-y-2" style={{ borderColor: 'var(--cs-border-1)', backgroundColor: 'var(--cs-background-1)' }}>
                <div
                  className="h-12 w-12 mx-auto border-2"
                  style={{ borderRadius: r.px, borderColor: 'var(--cs-button-accent-fill-default)', backgroundColor: 'var(--cs-layer-accent-1-default)' }}
                />
                <div className="text-[12px] font-bold">{r.name} · {r.px}</div>
                <code className="text-[10px] font-mono block truncate" style={{ color: 'var(--cs-label-secondary)' }}>{r.css}</code>
              </div>
            ))}
          </div>
        </Card>

        <Card padding="lg" className="space-y-4" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-[18px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Responsive Layout Grid</h4>
              <p className="text-[13px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>Desktop 1232px · Tablet 834px · Mobile 390px</p>
            </div>
            <SegmentedControl
              size="sm"
              value={gridMode}
              onChange={(v) => setGridMode(v as 'desktop' | 'tablet' | 'mobile')}
              options={[
                { value: 'desktop', label: '12 Col' },
                { value: 'tablet', label: '8 Col' },
                { value: 'mobile', label: '4 Col' },
              ]}
            />
          </div>
          <div
            className="grid gap-2 h-40 p-3 rounded-xl border"
            style={{
              gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
              backgroundColor: 'var(--cs-background-1)',
              borderColor: 'var(--cs-border-1)',
            }}
          >
            {Array.from({ length: cols }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-lg flex items-end justify-center pb-2 text-[10px] font-mono font-semibold"
                style={{ backgroundColor: 'var(--cs-layer-accent-1-default)', color: 'var(--cs-label-accent)' }}
              >
                {idx + 1}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ============================================================================
   3. TYPOGRAPHY PAGE — Exact Figma Font Notes & 15-Style Specimen
============================================================================ */
const FIGMA_TYPE_SCALE = [
  { name: 'Display 1', cls: 'cs-type-display-1', size: '96px', lh: '106%', ls: '-3.6%', weights: '400–700' },
  { name: 'Display 2', cls: 'cs-type-display-2', size: '80px', lh: '94%', ls: '-2.5%', weights: '400–700' },
  { name: 'Display 3', cls: 'cs-type-display-3', size: '56px', lh: '66%', ls: '-2.0%', weights: '400–700' },
  { name: 'H1', cls: 'cs-type-h1', size: '48px', lh: '58px', ls: '-1.5%', weights: '400–700' },
  { name: 'H2', cls: 'cs-type-h2', size: '36px', lh: '43px', ls: '-1.0%', weights: '400–700' },
  { name: 'H3', cls: 'cs-type-h3', size: '32px', lh: '40px', ls: '-0.8%', weights: '400–700' },
  { name: 'Title 1', cls: 'cs-type-title-1', size: '28px', lh: '34px', ls: '-0.5%', weights: '400–700' },
  { name: 'Title 2', cls: 'cs-type-title-2', size: '22px', lh: '28px', ls: '-0.3%', weights: '400–700' },
  { name: 'Title 3', cls: 'cs-type-title-3', size: '20px', lh: '25px', ls: '-0.2%', weights: '400–700' },
  { name: 'Body L', cls: 'cs-type-body-l', size: '18px', lh: '23px', ls: '0%', weights: '400–700' },
  { name: 'Body M', cls: 'cs-type-body-m', size: '16px', lh: '21px', ls: '0%', weights: '400–600' },
  { name: 'Body S', cls: 'cs-type-body-s', size: '14px', lh: '18px', ls: '0%', weights: '400–600' },
  { name: 'Caption', cls: 'cs-type-caption', size: '12px', lh: '16px', ls: '0%', weights: '400–600' },
  { name: 'Subheadline', cls: 'cs-type-subheadline', size: '11px', lh: '15px', ls: '0%', weights: '400–600' },
  { name: 'Note', cls: 'cs-type-note', size: '10px', lh: '13px', ls: '0%', weights: '400–600' },
];

export const TypographyFoundationPage: React.FC = () => {
  const [weight, setWeight] = useState<'regular' | 'bold'>('bold');

  return (
    <div className="space-y-12 w-full text-left">
      {/* Typeface Overview */}
      <Card padding="lg" className="space-y-6" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <Badge tone="blue">System Typeface</Badge>
            <div className="text-[56px] font-bold tracking-tight leading-none" style={{ color: 'var(--cs-label-primary)' }}>Aa</div>
            <div className="text-[13px]" style={{ color: 'var(--cs-label-secondary)' }}>
              Engineered for high-resolution UI legibility across every weight, density, and size.
            </div>
          </div>
          <div className="lg:col-span-7 p-5 rounded-2xl border space-y-2 font-medium" style={{ backgroundColor: 'var(--cs-background-1)', borderColor: 'var(--cs-border-1)' }}>
            <div className="text-[18px] tracking-wide break-all" style={{ color: 'var(--cs-label-primary)' }}>ABCDEFGHIJKLMNOPQRSTUVWXYZ</div>
            <div className="text-[18px] tracking-wide break-all" style={{ color: 'var(--cs-label-secondary)' }}>abcdefghijklmnopqrstuvwxyz</div>
            <div className="text-[16px] font-mono break-all" style={{ color: 'var(--cs-label-tertiary)' }}>0123456789 ~!@#$%^&amp;*()_+&#123;&#125;|&quot;:?&gt;&lt;</div>
          </div>
        </div>

        {/* 4 Core Typography Principles from Figma */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t" style={{ borderColor: 'var(--cs-border-1)' }}>
          {[
            { title: 'Readability', desc: 'Crisp legibility at every size and weight, even down to 10px Note metadata.' },
            { title: 'Hierarchy', desc: 'Clear contrast between Display, Headings, Titles, Body copy, and Captions.' },
            { title: 'Consistency', desc: 'Stick strictly to predefined modular type scale tokens across every screen.' },
            { title: 'Accessibility', desc: 'Maintain WCAG 4.5:1 minimum contrast for body text and 7:1 for enhanced clarity.' },
          ].map((p) => (
            <div key={p.title} className="p-3.5 rounded-xl border" style={{ backgroundColor: 'var(--cs-background-1)', borderColor: 'var(--cs-border-1)' }}>
              <div className="text-[13.5px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>{p.title}</div>
              <p className="text-[12px] mt-1 leading-relaxed m-0" style={{ color: 'var(--cs-label-secondary)' }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Complete 15-Style Specimen Table */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="text-[20px] font-bold tracking-tight" style={{ color: 'var(--cs-label-primary)' }}>
            Type Scale &amp; Live Specimens (15 Styles)
          </h4>
          <SegmentedControl
            size="sm"
            value={weight}
            onChange={(v) => setWeight(v as 'regular' | 'bold')}
            options={[
              { value: 'regular', label: 'Regular (400)' },
              { value: 'bold', label: 'Bold / SemiBold' },
            ]}
          />
        </div>
        <Card padding="none" className="divide-y overflow-hidden" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
          {FIGMA_TYPE_SCALE.map((t) => (
            <div key={t.name} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4" style={{ borderColor: 'var(--cs-border-1)' }}>
              <div className="md:w-56 shrink-0 space-y-1">
                <div className="text-[13px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>{t.name}</div>
                <div className="flex flex-wrap gap-1.5 text-[11px] font-mono" style={{ color: 'var(--cs-label-secondary)' }}>
                  <span>{t.size}</span>
                  <span>· LH {t.lh}</span>
                  <span>· LS {t.ls}</span>
                </div>
                <code className="text-[10.5px] font-mono block" style={{ color: 'var(--cs-label-accent)' }}>.{t.cls}</code>
              </div>
              <div
                className={`${t.cls} flex-1 truncate`}
                style={{ fontWeight: weight === 'regular' ? 400 : 700, color: 'var(--cs-label-primary)' }}
              >
                Cornerstone Design System
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

/* ============================================================================
   4. MATERIAL PAGE — Layered Glass & Frosted Surfaces
============================================================================ */
export const MaterialFoundationPage: React.FC = () => {
  const [surface, setSurface] = useState<'light' | 'dark'>('light');
  const materials = [
    { name: 'Ultra Thin', alpha: surface === 'light' ? 0.35 : 0.3, blur: '12px', desc: 'Minimal frost for floating media pills.' },
    { name: 'Thin', alpha: surface === 'light' ? 0.52 : 0.48, blur: '18px', desc: 'Translucent toolbars and compact overlays.' },
    { name: 'Regular', alpha: surface === 'light' ? 0.68 : 0.65, blur: '24px', desc: 'Standard frosted headers, popovers, and cards.' },
    { name: 'Thick', alpha: surface === 'light' ? 0.84 : 0.82, blur: '36px', desc: 'High-legibility modal sheets and sidebars.' },
    { name: 'Chrome', alpha: surface === 'light' ? 0.92 : 0.9, blur: '48px', desc: 'Near-opaque window chrome with subtle vibrancy.' },
  ];

  return (
    <div className="space-y-6 w-full text-left">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl
          size="sm"
          value={surface}
          onChange={(v) => setSurface(v as 'light' | 'dark')}
          options={[
            { value: 'light', label: 'Light Materials' },
            { value: 'dark', label: 'Dark Materials' },
          ]}
        />
        <span className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>5 Figma Material Thickness Tiers</span>
      </div>

      <div
        className="relative p-6 sm:p-8 rounded-3xl overflow-hidden border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
        style={{
          borderColor: 'var(--cs-border-1)',
          background: 'radial-gradient(at 15% 20%, #004cff 0px, transparent 55%), radial-gradient(at 85% 25%, #ff2d55 0px, transparent 50%), radial-gradient(at 55% 85%, #00c7be 0px, transparent 55%), #0f172a',
        }}
      >
        {materials.map((m) => (
          <div
            key={m.name}
            className="p-5 rounded-2xl border flex flex-col justify-between gap-6 min-h-[180px]"
            style={{
              backgroundColor: surface === 'light' ? `rgba(255, 255, 255, ${m.alpha})` : `rgba(23, 23, 23, ${m.alpha})`,
              color: surface === 'light' ? '#171717' : '#ffffff',
              borderColor: surface === 'light' ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.16)',
              backdropFilter: `blur(${m.blur})`,
            }}
          >
            <div>
              <div className="text-[15px] font-bold">{m.name}</div>
              <div className="text-[11px] font-mono opacity-75 mt-0.5">blur({m.blur}) · α {m.alpha}</div>
            </div>
            <p className="text-[12px] leading-relaxed opacity-85 m-0">{m.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   5. UTILITIES PAGE — Exact Figma Utilities Catalog
============================================================================ */
export const UtilitiesFoundationPage: React.FC = () => (
  <div className="space-y-10 w-full text-left">
    {/* Dividers */}
    <Card padding="lg" className="space-y-5" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
      <div>
        <h4 className="text-[18px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Divider Variants</h4>
        <p className="text-[13px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>Matches Figma Divider component set: Default, Strong, Accent, and Colored.</p>
      </div>
      <div className="space-y-4">
        {[
          { label: 'Default', color: 'var(--cs-border-1)', h: '1px' },
          { label: 'Strong', color: 'var(--cs-border-3)', h: '1px' },
          { label: 'Accent', color: 'var(--cs-button-accent-fill-default)', h: '2px' },
          { label: 'Colored (Purple)', color: 'var(--cs-utility-purple-color)', h: '2px' },
        ].map((d) => (
          <div key={d.label} className="flex items-center gap-4">
            <span className="w-32 text-[12px] font-semibold shrink-0" style={{ color: 'var(--cs-label-secondary)' }}>{d.label}</span>
            <div className="flex-1 rounded-full" style={{ height: d.h, backgroundColor: d.color }} />
          </div>
        ))}
      </div>
    </Card>

    {/* Section Dividers */}
    <Card padding="lg" className="space-y-4" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
      <div>
        <h4 className="text-[18px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Section Dividers</h4>
        <p className="text-[13px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>Matches Figma Section Divider bands: Section Base, Section Light, Section Gray, and Section Dark.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Section Base', bg: 'var(--cs-background-base)', fg: 'var(--cs-label-primary)' },
          { label: 'Section Light', bg: 'var(--cs-background-1)', fg: 'var(--cs-label-primary)' },
          { label: 'Section Gray', bg: 'var(--cs-layer-primary-2-default)', fg: 'var(--cs-label-primary)' },
          { label: 'Section Dark', bg: '#171717', fg: '#ffffff' },
        ].map((s) => (
          <div key={s.label} className="h-14 rounded-xl border px-4 flex items-center justify-between text-[13px] font-semibold" style={{ backgroundColor: s.bg, color: s.fg, borderColor: 'var(--cs-border-1)' }}>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </Card>

    {/* Slot, Spacer, Doc Annotate & Focus Rings */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <Card padding="lg" className="space-y-3" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
        <div className="text-[15px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Slot Placeholder</div>
        <div
          className="h-24 rounded-xl border-2 border-dashed flex items-center justify-center text-[13px] font-semibold"
          style={{ borderColor: 'var(--cs-utility-purple-color)', backgroundColor: 'var(--cs-utility-purple-background)', color: 'var(--cs-utility-purple-label)' }}
        >
          Replace Me
        </div>
      </Card>

      <Card padding="lg" className="space-y-3" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
        <div className="text-[15px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Doc Annotate &amp; Spacer</div>
        <div className="flex items-center gap-3 pt-2">
          <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-bold text-white" style={{ backgroundColor: '#ff2d55' }}>8px</span>
          <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold border" style={{ borderColor: '#ff2d55', color: '#ff2d55' }}>Action bar</span>
        </div>
        <p className="text-[12px] m-0" style={{ color: 'var(--cs-label-secondary)' }}>Redline spacing callouts and invisible layout spacers.</p>
      </Card>

      <Card padding="lg" className="space-y-3" style={{ borderRadius: 'var(--cs-radius-xlarge)' }}>
        <div className="text-[15px] font-bold" style={{ color: 'var(--cs-label-primary)' }}>Semantic Tones &amp; Focus</div>
        <div className="flex flex-wrap gap-1.5">
          {(['blue', 'green', 'teal', 'purple', 'rose', 'red', 'orange', 'yellow', 'gray'] as const).map((t) => (
            <Badge key={t} tone={t} dot>{t}</Badge>
          ))}
        </div>
      </Card>
    </div>
  </div>
);
