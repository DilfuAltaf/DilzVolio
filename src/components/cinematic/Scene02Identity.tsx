import React, { useMemo } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Scene02IdentityProps {
  progress: number;
}

const clamp = (val: number, min = 0, max = 1): number =>
  Math.max(min, Math.min(max, val));

/** Map a sub-range of progress [start,end] → [0,1] */
const phase = (p: number, start: number, end: number): number =>
  clamp((p - start) / (end - start));

export const Scene02Identity: React.FC<Scene02IdentityProps> = ({ progress }) => {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();

  const p = clamp(progress);

  // ── Phase progress values ──
  const p1 = phase(p, 0, 0.3);       // Phase 1: DILFU name
  const p2 = phase(p, 0.3, 0.6);     // Phase 2: Role text
  const p3 = phase(p, 0.6, 1.0);     // Phase 3: Intro quote + exit

  // ── Intro words ──
  const introText = t('hero.intro') as string;
  const introWords = useMemo(() => introText.split(/\s+/).filter(Boolean), [introText]);

  // ── Phase 1: DILFU name ──
  const dilfuStyle = useMemo<React.CSSProperties>(() => {
    if (reducedMotion) {
      return { opacity: 1, transform: 'translate3d(0,0,0) rotate(-90deg) scale(1)' };
    }
    const opacity = clamp(p1 * 3);
    const slideX = (1 - clamp(p1 * 2)) * -15;
    const rotate = -90;
    // Phase 3: shift up + shrink
    const exitY = p3 * -30;
    const exitScale = 1 - p3 * 0.3;
    return {
      opacity: clamp(opacity - p3 * 0.6),
      transform: `translate3d(${slideX}vw, ${exitY}vh, 0) rotate(${rotate}deg) scale(${exitScale})`,
      willChange: 'transform, opacity',
    };
  }, [p1, p3, reducedMotion]);

  // ── Geometric arc from Scene 01 transition ──
  const arcStyle = useMemo<React.CSSProperties>(() => {
    if (reducedMotion) return { opacity: 0.5 };
    const opacity = clamp(p1 * 2) * clamp(1 - p2 * 1.5);
    const scale = 0.8 + p1 * 0.2 + Math.sin(p1 * Math.PI) * 0.08;
    return {
      opacity,
      transform: `scale(${scale})`,
      willChange: 'transform, opacity',
    };
  }, [p1, p2, reducedMotion]);

  // ── Phase 2: Role text ──
  const roleLineOneStyle = useMemo<React.CSSProperties>(() => {
    if (reducedMotion) return { opacity: 1, transform: 'translate3d(0,0,0)' };
    const slideX = (1 - clamp(p2 * 2)) * 100;
    const opacity = clamp(p2 * 2.5);
    const exitY = p3 * -25;
    const exitScale = 1 - p3 * 0.2;
    return {
      opacity: clamp(opacity - p3 * 0.5),
      transform: `translate3d(${slideX}%, ${exitY}vh, 0) scale(${exitScale})`,
      willChange: 'transform, opacity',
    };
  }, [p2, p3, reducedMotion]);

  const roleLineTwoStyle = useMemo<React.CSSProperties>(() => {
    if (reducedMotion) return { opacity: 1, transform: 'translate3d(0,0,0)' };
    const staggerP2 = phase(p, 0.35, 0.6);
    const slideX = (1 - clamp(staggerP2 * 2)) * 100;
    const opacity = clamp(staggerP2 * 2.5);
    const exitY = p3 * -25;
    const exitScale = 1 - p3 * 0.2;
    return {
      opacity: clamp(opacity - p3 * 0.5),
      transform: `translate3d(${slideX}%, ${exitY}vh, 0) scale(${exitScale})`,
      willChange: 'transform, opacity',
    };
  }, [p, p3, reducedMotion]);

  // ── Phase 2: Accent underline on "Developer" ──
  const underlineStyle = useMemo<React.CSSProperties>(() => {
    if (reducedMotion) return { transform: 'scaleX(1)' };
    const scaleX = clamp(phase(p, 0.4, 0.55));
    return {
      transform: `scaleX(${scaleX})`,
      transformOrigin: 'left',
      willChange: 'transform',
    };
  }, [p, reducedMotion]);

  // ── Phase 2: Connecting lines (SVG) ──
  const linesOpacity = useMemo(() => {
    if (reducedMotion) return 0.6;
    return clamp(phase(p, 0.35, 0.5)) * clamp(1 - p3 * 1.2) * 0.8;
  }, [p, p3, reducedMotion]);

  const lineDrawProgress = useMemo(() => {
    if (reducedMotion) return 1;
    return clamp(phase(p, 0.32, 0.55));
  }, [p, reducedMotion]);

  // ── Phase 3: Word-by-word intro ──
  const getWordOpacity = (index: number, total: number): number => {
    if (reducedMotion) return 1;
    const wordStart = (index / total) * 0.85;
    const wordEnd = wordStart + 0.25;
    return clamp(0.1 + phase(p3, wordStart, wordEnd) * 0.9);
  };

  // ── Phase 3: Expanding circle ──
  const circleStyle = useMemo<React.CSSProperties>(() => {
    if (reducedMotion) return { opacity: 0.3, transform: 'scale(0.6)' };
    const scale = 0.1 + p3 * 0.9;
    const opacity = clamp(p3 * 2) * clamp(1 - phase(p3, 0.6, 1));
    return {
      opacity: opacity * 0.5,
      transform: `translate(-50%, -50%) scale(${scale})`,
      willChange: 'transform, opacity',
    };
  }, [p3, reducedMotion]);

  // ── Overall scene translateY for exit ──
  const sceneTransformStyle = useMemo<React.CSSProperties>(() => {
    if (reducedMotion) return {};
    const exitShift = phase(p, 0.85, 1.0) * -8;
    return {
      transform: `translate3d(0, ${exitShift}vh, 0)`,
      willChange: 'transform',
    };
  }, [p, reducedMotion]);

  // Line paths for the SVG connecting lines
  const lineStrokeDasharray = 600;

  return (
    <section
      className="relative w-full h-screen overflow-hidden"
      style={{ backgroundColor: '#070707', ...sceneTransformStyle }}
    >
      {/* ── Expanding Circle (Phase 3) ── */}
      <div
        className="absolute top-1/2 left-1/2 pointer-events-none"
        style={circleStyle}
      >
        <svg
          width="60vw"
          height="60vw"
          viewBox="0 0 400 400"
          className="w-[60vw] h-[60vw]"
          fill="none"
        >
          <circle
            cx="200"
            cy="200"
            r="195"
            stroke="#d4f522"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      </div>

      {/* ── Geometric Arc / Semicircle (Phase 1 transition element) ── */}
      <div
        className="absolute top-[15%] left-[8%] md:left-[12%] pointer-events-none"
        style={arcStyle}
      >
        <svg
          width="120"
          height="120"
          viewBox="0 0 120 120"
          fill="none"
          className="w-16 h-16 md:w-[120px] md:h-[120px]"
        >
          <path
            d="M 10 60 A 50 50 0 0 1 110 60"
            stroke="#d4f522"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M 30 60 A 30 30 0 0 1 90 60"
            stroke="#f54922"
            strokeWidth="1"
            fill="none"
            opacity="0.6"
          />
        </svg>
      </div>

      {/* ── Connecting Lines SVG Overlay (Phase 2) ── */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: linesOpacity }}
        preserveAspectRatio="none"
        viewBox="0 0 1000 1000"
      >
        {/* Line from DILFU area toward "Fullstack Developer" */}
        <line
          x1="180"
          y1="400"
          x2="500"
          y2="380"
          stroke="#d4f522"
          strokeWidth="1"
          strokeDasharray={lineStrokeDasharray}
          strokeDashoffset={lineStrokeDasharray * (1 - lineDrawProgress)}
        />
        {/* Line from DILFU area toward "Mobile Developer" */}
        <line
          x1="180"
          y1="500"
          x2="500"
          y2="480"
          stroke="#d4f522"
          strokeWidth="1"
          strokeDasharray={lineStrokeDasharray}
          strokeDashoffset={lineStrokeDasharray * (1 - lineDrawProgress)}
        />
        {/* Diagonal accent */}
        <line
          x1="150"
          y1="350"
          x2="520"
          y2="440"
          stroke="#d4f522"
          strokeWidth="0.5"
          opacity="0.5"
          strokeDasharray={lineStrokeDasharray}
          strokeDashoffset={lineStrokeDasharray * (1 - lineDrawProgress * 0.8)}
        />
      </svg>

      {/* ── DILFU Name – Vertically Oriented (Phase 1) ── */}
      <div
        className="absolute left-[4%] sm:left-[6%] md:left-[10%] top-[44%] sm:top-1/2 -translate-y-1/2 origin-center"
        style={dilfuStyle}
      >
        <h2
          className="font-editorial text-[13vw] sm:text-[14vw] md:text-[12vw] leading-none tracking-tight select-none whitespace-nowrap"
          style={{ color: '#f5f2eb' }}
        >
          {t('hero.title')}
        </h2>
      </div>

      {/* ── Role Text (Phase 2) ── */}
      <div className="absolute top-[22%] sm:top-[32%] md:top-[36%] right-[6%] md:right-[10%] text-right max-w-[70vw] sm:max-w-none">
        {/* Line 1: Fullstack Developer */}
        <div style={roleLineOneStyle}>
          <h3
            className="font-editorial text-xl sm:text-3xl md:text-5xl lg:text-6xl leading-tight tracking-tight select-none"
            style={{ color: '#f5f2eb' }}
          >
            Fullstack Developer
            {/* Vermilion underline on "Developer" */}
            <span className="block relative mt-1">
              <span
                className="absolute bottom-0 right-0 h-[2px] md:h-[3px]"
                style={{
                  ...underlineStyle,
                  backgroundColor: '#f54922',
                  width: '58%',
                }}
              />
            </span>
          </h3>
        </div>

        {/* Line 2: & Mobile Developer (staggered) */}
        <div style={roleLineTwoStyle} className="mt-2 md:mt-4">
          <h3
            className="font-editorial text-xl sm:text-3xl md:text-5xl lg:text-6xl leading-tight tracking-tight select-none"
            style={{ color: '#f5f2eb' }}
          >
            &amp; Mobile Developer
          </h3>
        </div>
      </div>

      {/* ── Intro Quote – Word-by-word (Phase 3) ── */}
      <div className="absolute bottom-[13%] sm:bottom-[14%] md:bottom-[16%] left-[8%] md:left-[14%] right-[8%] md:right-[14%]">
        <p className="font-editorial-serif italic text-base sm:text-xl md:text-2xl leading-relaxed select-none">
          {introWords.map((word, i) => (
            <span
              key={`${word}-${i}`}
              className="inline-block mr-[0.35em]"
              style={{
                color: '#f5f2eb',
                opacity: getWordOpacity(i, introWords.length),
                transition: reducedMotion ? 'none' : undefined,
              }}
            >
              {word}
            </span>
          ))}
        </p>
      </div>

      {/* ── Small decorative label (bottom-left) ── */}
      <div
        className="absolute bottom-[5%] left-[8%] md:left-[14%]"
        style={{
          opacity: reducedMotion
            ? 0.5
            : clamp(phase(p, 0.5, 0.65)) * clamp(1 - phase(p, 0.9, 1)),
        }}
      >
        <span
          className="font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase select-none"
          style={{ color: '#d4f522' }}
        >
          002 // Identity
        </span>
      </div>
    </section>
  );
};

export default Scene02Identity;
