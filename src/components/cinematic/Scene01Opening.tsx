import React, { useMemo } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';

// ─── Helpers ────────────────────────────────────────────────────────────────

/** Clamp a value between min and max */
function clamp(v: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, v));
}

/** Map a value from one range to 0-1, clamped */
function mapRange(value: number, inMin: number, inMax: number): number {
  return clamp((value - inMin) / (inMax - inMin));
}

/** Linear interpolation */
function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp(t);
}

/** Interpolate between two hex colors */
function lerpColor(a: string, b: string, t: number): string {
  const parseHex = (h: string) => {
    const c = h.replace('#', '');
    return [
      parseInt(c.substring(0, 2), 16),
      parseInt(c.substring(2, 4), 16),
      parseInt(c.substring(4, 6), 16),
    ];
  };
  const ct = clamp(t);
  const ca = parseHex(a);
  const cb = parseHex(b);
  const r = Math.round(ca[0] + (cb[0] - ca[0]) * ct);
  const g = Math.round(ca[1] + (cb[1] - ca[1]) * ct);
  const bl = Math.round(ca[2] + (cb[2] - ca[2]) * ct);
  return `rgb(${r},${g},${bl})`;
}

// ─── Types ──────────────────────────────────────────────────────────────────

interface Scene01OpeningProps {
  progress: number; // 0-1 local progress within this scene
}

// ─── Letter animation configs ───────────────────────────────────────────────

interface LetterConfig {
  char: string;
  xEnd: number;    // vw offset at p=1
  yEnd: number;    // vh offset at p=1
  rotEnd: number;  // degrees rotation at p=1
  scaleEnd: number;
  spacingEnd: number; // extra letter-spacing in em
}

const LETTER_CONFIGS: LetterConfig[] = [
  { char: 'D', xEnd: -12, yEnd: -18, rotEnd: -12, scaleEnd: 0.9, spacingEnd: 0 },
  { char: 'I', xEnd: 3,   yEnd: -8,  rotEnd: 15,  scaleEnd: 1.1, spacingEnd: 0 },
  { char: 'L', xEnd: -5,  yEnd: 6,   rotEnd: -6,  scaleEnd: 1.0, spacingEnd: 0.15 },
  { char: 'F', xEnd: 14,  yEnd: -4,  rotEnd: 8,   scaleEnd: 0.95, spacingEnd: 0 },
  { char: 'U', xEnd: 8,   yEnd: 20,  rotEnd: -10, scaleEnd: 0.85, spacingEnd: 0 },
];

// ─── Hexagonal Wireframe SVG ────────────────────────────────────────────────

interface HexagonWireframeProps {
  size: number;
  rotation: number;
  opacity: number;
  strokeColor: string;
}

const HexagonWireframe: React.FC<HexagonWireframeProps> = React.memo(
  ({ size, rotation, opacity, strokeColor }) => {
    const half = size / 2;
    const r1 = half * 0.85;
    const r2 = half * 0.55;
    const r3 = half * 0.3;

    /** Compute vertices of a regular hexagon */
    const hexPoints = (radius: number, offsetDeg = 0): [number, number][] => {
      return Array.from({ length: 6 }, (_, i) => {
        const angle = ((60 * i + offsetDeg) * Math.PI) / 180;
        return [half + radius * Math.cos(angle), half + radius * Math.sin(angle)];
      });
    };

    const outerPts = hexPoints(r1, 0);
    const midPts = hexPoints(r2, 30);
    const innerPts = hexPoints(r3, 0);

    const toPolyStr = (pts: [number, number][]) =>
      pts.map(([x, y]) => `${x},${y}`).join(' ');

    return (
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{
          transform: `rotate(${rotation}deg)`,
          opacity,
          transition: 'none',
        }}
        className="pointer-events-none"
        aria-hidden="true"
      >
        {/* Outer hexagon */}
        <polygon
          points={toPolyStr(outerPts)}
          fill="none"
          stroke={strokeColor}
          strokeWidth={1}
          opacity={0.7}
        />
        {/* Middle hexagon — rotated 30° */}
        <polygon
          points={toPolyStr(midPts)}
          fill="none"
          stroke={strokeColor}
          strokeWidth={0.7}
          opacity={0.5}
        />
        {/* Inner hexagon */}
        <polygon
          points={toPolyStr(innerPts)}
          fill="none"
          stroke={strokeColor}
          strokeWidth={0.5}
          opacity={0.4}
        />
        {/* Connecting lines: outer → mid */}
        {outerPts.map(([x1, y1], i) => {
          const [x2, y2] = midPts[i];
          return (
            <line
              key={`om-${i}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={strokeColor}
              strokeWidth={0.5}
              opacity={0.35}
            />
          );
        })}
        {/* Connecting lines: mid → inner */}
        {midPts.map(([x1, y1], i) => {
          const [x2, y2] = innerPts[i];
          return (
            <line
              key={`mi-${i}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={strokeColor}
              strokeWidth={0.4}
              opacity={0.3}
            />
          );
        })}
        {/* Center dot */}
        <circle
          cx={half}
          cy={half}
          r={2}
          fill={strokeColor}
          opacity={0.6}
        />
      </svg>
    );
  }
);
HexagonWireframe.displayName = 'HexagonWireframe';

// ─── Dot Grid Background ────────────────────────────────────────────────────

const DotGrid: React.FC<{ opacity: number }> = React.memo(({ opacity }) => {
  if (opacity <= 0) return null;
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        opacity,
        backgroundImage:
          'radial-gradient(circle, currentColor 0.8px, transparent 0.8px)',
        backgroundSize: '28px 28px',
        backgroundPosition: '14px 14px',
      }}
      aria-hidden="true"
    />
  );
});
DotGrid.displayName = 'DotGrid';

// ─── Main Component ─────────────────────────────────────────────────────────

export const Scene01Opening: React.FC<Scene01OpeningProps> = ({ progress }) => {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();

  // For reduced motion — show the static initial state
  const p = reducedMotion ? 0 : progress;

  // ── Phase progress values ──────────────────────────────────────────────
  const phase1 = mapRange(p, 0, 0.3);       // subtle entrance
  const phase2 = mapRange(p, 0.3, 0.6);     // letters move, hexagon grows
  const phase3 = mapRange(p, 0.6, 1.0);     // scatter, fade, bg transition

  // ── Background & text color transition (phase 3) ──────────────────────
  const bgTransition = mapRange(p, 0.6, 1.0);
  const contentTextColor = lerpColor('#0a0a0a', '#f5f2eb', bgTransition);
  const metaTextColor = lerpColor('#524e48', '#a39e95', bgTransition);
  const hexStrokeColor = lerpColor('#c89b65', '#c89b65', 0); // stays gold

  // ── Metadata drift (phase 1-2) ────────────────────────────────────────
  const metaOpacity = 1 - mapRange(p, 0.5, 0.85);
  const metaDriftY = lerp(0, -12, phase1 + phase2 * 0.5);

  // ── Role text ─────────────────────────────────────────────────────────
  const roleOpacity = 1 - mapRange(p, 0.3, 0.65);
  const roleSlideX = lerp(0, -60, phase2 + phase3);

  // ── Scroll hint ───────────────────────────────────────────────────────
  const scrollHintOpacity = 1 - mapRange(p, 0.05, 0.25);

  // ── Hexagon ───────────────────────────────────────────────────────────
  const hexSize = lerp(100, 300, phase2 + phase3 * 0.4);
  const hexRotation = lerp(0, 360, p); // continuous rotation over entire scene
  const hexMoveX = lerp(30, 0, phase2); // vw offset: starts right, moves center
  const hexMoveY = lerp(0, 0, phase2);
  const hexOpacity = clamp(lerp(0.6, 1, phase2) - phase3 * 0.15);

  // ── Dot grid ──────────────────────────────────────────────────────────
  const dotGridOpacity = lerp(0.04, 0, mapRange(p, 0.4, 0.8));

  // ── Title letters ─────────────────────────────────────────────────────
  const titleText = t('hero.title') || 'DILFU';
  const letters = useMemo(() => {
    return titleText.split('').map((char, i) => {
      const config = LETTER_CONFIGS[i] || LETTER_CONFIGS[0];
      return { ...config, char };
    });
  }, [titleText]);

  // Compute per-letter transforms
  const letterStyles = useMemo(() => {
    return letters.map((lc) => {
      // Phase 1: micro-movement (subtle jitter feel)
      const microX = phase1 * (Math.sin(phase1 * Math.PI * 2) * 1.5);
      const microY = phase1 * (Math.cos(phase1 * Math.PI * 3) * 1);

      // Phase 2: letters begin independent movement
      const moveX = lerp(0, lc.xEnd * 0.5, phase2);
      const moveY = lerp(0, lc.yEnd * 0.5, phase2);
      const rot = lerp(0, lc.rotEnd * 0.5, phase2);

      // Phase 3: scatter further, fade
      const scatterX = lerp(moveX, lc.xEnd, phase3);
      const scatterY = lerp(moveY, lc.yEnd, phase3);
      const scatterRot = lerp(rot, lc.rotEnd, phase3);
      const scale = lerp(1, lc.scaleEnd, phase2 + phase3);
      const letterSpacing = lerp(0, lc.spacingEnd, phase2);

      // Fade out in phase 3
      const opacity = 1 - mapRange(p, 0.65, 0.95);

      const totalX = microX + scatterX;
      const totalY = microY + scatterY;

      return {
        transform: `translate(${totalX}vw, ${totalY}vh) rotate(${scatterRot}deg) scale(${scale})`,
        opacity: clamp(opacity),
        letterSpacing: `${letterSpacing}em`,
        color: contentTextColor,
        display: 'inline-block' as const,
        willChange: 'transform, opacity' as const,
        transition: 'none' as const,
      };
    });
  }, [letters, phase1, phase2, phase3, p, contentTextColor]);

  // ── Horizontal rule opacity ───────────────────────────────────────────
  const ruleOpacity = 1 - mapRange(p, 0.3, 0.6);

  return (
    <div
      className="absolute inset-0 w-full h-full overflow-hidden select-none"
      style={{ color: contentTextColor }}
    >
      {/* ── Dot grid background ──────────────────────────────────────── */}
      <DotGrid opacity={dotGridOpacity} />

      {/* ── Top telemetry bar (positioned cleanly below fixed Navbar) ─── */}
      <div
        className="absolute top-[78px] sm:top-[84px] inset-x-0 pointer-events-none"
        style={{
          opacity: metaOpacity,
          transform: `translateY(${metaDriftY}px)`,
          color: metaTextColor,
          willChange: 'transform, opacity',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[10px] md:text-xs tracking-widest uppercase">
          <div>
            <span className="opacity-60">[</span>
            SPATIAL_INDEX // 01
            <span className="opacity-60">]</span>
          </div>
          <div className="text-right">
            <span className="opacity-60">[</span>
            COORD: -6.2088° S, 106.8456° E
            <span className="opacity-60">]</span>
          </div>
        </div>
      </div>

      {/* ── Hexagonal wireframe ──────────────────────────────────────── */}
      <div
        className="absolute top-1/2 left-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          transform: `translate(calc(-50% + ${hexMoveX}vw), calc(-50% + ${hexMoveY}vh))`,
          willChange: 'transform',
        }}
      >
        <HexagonWireframe
          size={hexSize}
          rotation={hexRotation}
          opacity={hexOpacity}
          strokeColor={hexStrokeColor}
        />
      </div>

      {/* ── Center title block ───────────────────────────────────────── */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-8">
        {/* DILFU title — individual letters */}
        <h1
          className="font-editorial font-extrabold text-[clamp(2.75rem,13vw,12.5rem)] leading-[0.9] tracking-tight whitespace-nowrap inline-flex items-center justify-center text-center pointer-events-none"
          aria-label={titleText}
        >
          {letters.map((lc, i) => (
            <span
              key={i}
              style={letterStyles[i]}
              aria-hidden="true"
            >
              {lc.char}
            </span>
          ))}
        </h1>

        {/* Horizontal rule */}
        <div
          className="w-16 md:w-24 h-px mt-4 md:mt-6"
          style={{
            opacity: ruleOpacity,
            backgroundColor: contentTextColor,
            willChange: 'opacity',
          }}
        />

        {/* Role subtitle */}
        <p
          className="font-mono text-[10px] sm:text-xs tracking-[0.16em] sm:tracking-[0.25em] uppercase mt-3 md:mt-4 text-center px-6 sm:whitespace-nowrap"
          style={{
            opacity: roleOpacity,
            transform: `translateX(${roleSlideX}px)`,
            color: contentTextColor,
            willChange: 'transform, opacity',
          }}
        >
          {t('hero.role')}
        </p>
      </div>

      {/* ── Scroll hint (bottom center) ──────────────────────────────── */}
      <div
        className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{
          opacity: scrollHintOpacity,
          willChange: 'opacity',
        }}
      >
        <span
          className="font-mono text-[9px] md:text-[10px] tracking-[0.3em] uppercase"
          style={{ color: metaTextColor }}
        >
          {t('hero.scroll')}
        </span>
        {/* Downward arrow */}
        <svg
          width="14"
          height="20"
          viewBox="0 0 14 20"
          fill="none"
          className="animate-pulse"
          style={{ color: metaTextColor }}
          aria-hidden="true"
        >
          <line
            x1="7"
            y1="0"
            x2="7"
            y2="16"
            stroke="currentColor"
            strokeWidth="1"
          />
          <polyline
            points="3,12 7,18 11,12"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
};

export default Scene01Opening;
