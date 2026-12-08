import React, { useState, useMemo } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useCursor } from '../../hooks/useCursor';
import { aboutContent } from '../../data/aboutNarrative';
import type { TopicKey } from '../../data/aboutNarrative';
import { Sparkles, Layers, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';

interface Scene03AboutProps {
  progress: number; // 0-1 local progress within this scene
}

const clamp = (v: number, min = 0, max = 1): number => Math.max(min, Math.min(max, v));
const phase = (p: number, start: number, end: number): number => clamp((p - start) / (end - start));
const lerp = (a: number, b: number, t: number): number => a + (b - a) * clamp(t);

export const Scene03About: React.FC<Scene03AboutProps> = ({ progress }) => {
  const { language, t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const { setCursorType, resetCursor } = useCursor();

  const [activeTopic, setActiveTopic] = useState<TopicKey | null>('hci');
  const [selectedMetric, setSelectedMetric] = useState<number>(0);

  const content = aboutContent[language];
  const p = clamp(progress);

  // ── Animation Phases ───────────────────────────────────────────────────
  // Phase 1 (0 -> 0.22): Massive section label entrance + sweeping pull quote
  // Phase 2 (0.20 -> 0.50): Narrative paragraphs slide in & topic radar unveils
  // Phase 3 (0.48 -> 0.75): Metric counters & architectural telemetry diagram
  // Phase 4 (0.80 -> 1.00): Subtle internal parallax drift during lateral handoff to Projects
  const p1 = phase(p, 0.0, 0.22);
  const p2 = phase(p, 0.20, 0.50);
  const p3 = phase(p, 0.48, 0.75);
  const p4 = phase(p, 0.80, 1.00);

  // Decorative large background wordmark lateral slide
  const bgMarqueeX = lerp(10, -32, p);

  // Quote words split for scrubbed reveal
  const quoteText = t('about.quote');
  const quoteWords = useMemo(() => quoteText.split(/\s+/).filter(Boolean), [quoteText]);

  // Metric icons map
  const metricIcons = {
    layers: <Layers className="w-4 h-4 text-[#d4f522]" />,
    cpu: <Cpu className="w-4 h-4 text-[#d4f522]" />,
    check: <CheckCircle2 className="w-4 h-4 text-[#d4f522]" />,
  };

  // Internal horizontal parallax drift (container opacity & main pan handled by CinematicPortfolio)
  const sceneExitStyle: React.CSSProperties = reducedMotion
    ? {}
    : {
        transform: `translate3d(${p4 * -10}vw, 0, 0)`,
        willChange: 'transform',
      };

  return (
    <section
      id="about"
      className="relative w-full h-dvh overflow-hidden select-none flex flex-col justify-between gap-2.5 sm:gap-5 pt-[68px] sm:pt-20 md:pt-24 pb-16 sm:pb-10 lg:pb-12 px-5 sm:px-10 md:pl-20 md:pr-12 lg:pl-28 lg:pr-16"
      style={sceneExitStyle}
    >
      {/* ── Background Editorial Watermark Typography (Moving horizontally) ── */}
      <div
        className="absolute inset-y-0 right-[-10vw] flex items-center pointer-events-none select-none z-0 overflow-hidden"
        style={{
          transform: `translate3d(${bgMarqueeX}vw, 0, 0)`,
          opacity: reducedMotion ? 0.04 : lerp(0.02, 0.07, p2),
          willChange: 'transform',
        }}
      >
        <span className="font-editorial text-[24vw] font-black uppercase text-white tracking-tighter whitespace-nowrap leading-none">
          APPROACH &amp; METHOD
        </span>
      </div>

      {/* ── Geometric Abstract Diagram Ring Overlay (Top Right) ── */}
      <div
        className="hidden sm:block absolute top-16 right-8 md:top-20 md:right-16 pointer-events-none z-10"
        style={{
          transform: `rotate(${p * 240}deg) scale(${lerp(0.8, 1.15, p2)})`,
          opacity: reducedMotion ? 0.3 : lerp(0.15, 0.6, p2) * (1 - p4),
          willChange: 'transform, opacity',
        }}
      >
        <svg width="180" height="180" viewBox="0 0 180 180" fill="none" className="w-24 h-24 md:w-44 md:h-44">
          <circle cx="90" cy="90" r="80" stroke="#d4f522" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="90" cy="90" r="54" stroke="#f54922" strokeWidth="1" opacity="0.4" />
          <polygon points="90,20 150,130 30,130" stroke="#f5f2eb" strokeWidth="0.8" opacity="0.3" fill="none" />
          <line x1="10" y1="90" x2="170" y2="90" stroke="#d4f522" strokeWidth="0.5" opacity="0.4" />
          <circle cx="90" cy="90" r="4" fill="#d4f522" />
        </svg>
      </div>

      {/* ── TOP SECTION: Metadata & Cinematic Title ── */}
      <div className="relative z-10 w-full flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4 border-b border-white/[0.08] pb-3 sm:pb-4 shrink-0">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="font-mono text-[11px] sm:text-xs tracking-widest uppercase text-[#d4f522]">
              03 // {t('about.label')}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4f522] animate-ping" />
          </div>
          <h2
            className="font-editorial text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#f5f2eb]"
            style={{
              transform: reducedMotion ? 'none' : `translate3d(${(1 - p1) * -40}px, 0, 0)`,
              opacity: reducedMotion ? 1 : clamp(p1 * 2),
            }}
          >
            {t('about.title')}
          </h2>
        </div>

        {/* Dynamic Architectural Coordinate Status */}
        <div className="hidden sm:flex items-center gap-4 text-xs font-mono text-[#827e77]">
          <span>ACADEMIC HCI &amp; SPATIAL DEV</span>
          <span className="text-[#d4f522]">/</span>
          <span>SYSTEMATIC CODE</span>
        </div>
      </div>

      {/* ── MIDDLE SECTION: 2-Column Split Composition ── */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-12 items-center my-auto w-full py-0.5 sm:py-2">
        {/* Left Col (7 cols): Cinematic Pull Quote + Narrative with Topic Highlights */}
        <div className="lg:col-span-7 flex flex-col space-y-2.5 sm:space-y-5">
          {/* Kinetic Pull Quote */}
          <div
            className="border-l-2 border-[#d4f522] pl-3 sm:pl-6"
            style={{
              transform: reducedMotion ? 'none' : `translate3d(${(1 - p1) * -20}px, 0, 0)`,
              opacity: reducedMotion ? 1 : clamp(p1 * 1.8),
            }}
          >
            <p className="font-editorial-serif italic text-base sm:text-2xl md:text-3xl lg:text-4xl text-[#f5f2eb] leading-snug font-normal">
              "{quoteWords.map((word, wIdx) => {
                const wordThreshold = 0.05 + (wIdx / quoteWords.length) * 0.35;
                const isLit = p >= wordThreshold;
                return (
                  <span
                    key={`${word}-${wIdx}`}
                    className="inline-block mr-[0.3em] transition-opacity duration-200"
                    style={{
                      opacity: reducedMotion ? 1 : isLit ? 1 : 0.18,
                      color: isLit ? '#f5f2eb' : '#827e77',
                    }}
                  >
                    {word}
                  </span>
                );
              })}"
            </p>
          </div>

          {/* Narrative Paragraphs */}
          <div
            className="space-y-1.5 sm:space-y-3 text-[11px] sm:text-sm md:text-base font-sans text-[#d4cfc5] leading-snug sm:leading-relaxed max-w-2xl font-light"
            style={{
              transform: reducedMotion ? 'none' : `translate3d(0, ${(1 - p2) * 24}px, 0)`,
              opacity: reducedMotion ? 1 : clamp(p2 * 2),
            }}
          >
            {content.paragraphs.map((paragraph, pIdx) => (
              <p key={pIdx}>
                {paragraph.map((segment, sIdx) =>
                  segment.topic ? (
                    <button
                      key={sIdx}
                      onClick={() => setActiveTopic(segment.topic!)}
                      onMouseEnter={() => {
                        setActiveTopic(segment.topic!);
                        setCursorType('inspect', 'TOPIC');
                      }}
                      onMouseLeave={resetCursor}
                      className={`font-semibold underline decoration-dashed underline-offset-4 transition-all cursor-pointer px-1 py-0.5 rounded ${
                        activeTopic === segment.topic
                          ? 'bg-[#d4f522] text-[#070707] font-bold decoration-transparent'
                          : 'text-[#d4f522] hover:text-[#f5f2eb]'
                      }`}
                    >
                      {segment.text}
                    </button>
                  ) : (
                    <span key={sIdx}>{segment.text}</span>
                  )
                )}
              </p>
            ))}
          </div>
        </div>

        {/* Right Col (5 cols): Interactive Topic Radar & Architecture Inspector */}
        <div
          className="lg:col-span-5 flex flex-col space-y-4"
          style={{
            transform: reducedMotion ? 'none' : `translate3d(${(1 - p2) * 40}px, 0, 0)`,
            opacity: reducedMotion ? 1 : clamp(p2 * 2),
          }}
        >
          {/* Active Topic Inspection Panel */}
          <div className="p-3.5 sm:p-6 rounded-lg bg-[#141414] border border-white/[0.1] shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#d4f522] via-[#2563eb] to-[#f54922]" />

            {activeTopic ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#d4f522] uppercase tracking-wider font-bold">
                    {content.topics[activeTopic]?.category}
                  </span>
                  <span className="text-[#827e77] px-2 py-0.5 border border-white/[0.08] rounded text-[9px]">
                    ARCHITECTURAL SPEC
                  </span>
                </div>

                <h4 className="font-editorial text-lg sm:text-xl font-bold text-[#f5f2eb]">
                  {content.topics[activeTopic]?.label}
                </h4>

                <p className="text-xs sm:text-sm font-sans text-[#d4cfc5] leading-relaxed">
                  {content.topics[activeTopic]?.details}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {content.topics[activeTopic]?.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1e1e1e] border border-white/[0.06] text-[#827e77]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 text-[#827e77] py-6">
                <Sparkles className="w-4 h-4 text-[#d4f522]" />
                <p className="text-xs font-sans">{t('about.radarHint')}</p>
              </div>
            )}
          </div>

          {/* Quick Topic Chips Selector */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-mono text-[#827e77] uppercase mr-1">RADAR NODES:</span>
            {(['fullstack', 'hci', 'webgl', 'performance'] as TopicKey[]).map((topicKey) => {
              const isCurr = activeTopic === topicKey;
              return (
                <button
                  key={topicKey}
                  onClick={() => setActiveTopic(topicKey)}
                  onMouseEnter={() => setCursorType('pointer')}
                  onMouseLeave={resetCursor}
                  className={`min-h-[36px] sm:min-h-[30px] px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase transition-all rounded cursor-pointer border ${
                    isCurr
                      ? 'bg-[#d4f522] text-[#070707] font-bold border-[#d4f522]'
                      : 'bg-white/[0.03] text-[#827e77] hover:text-[#f5f2eb] border-white/[0.08]'
                  }`}
                >
                  {topicKey}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── BOTTOM SECTION: Metrics Strip (Scroll-Ignited in Phase 3) ── */}
      <div
        className="relative z-10 w-full pt-3 sm:pt-4 border-t border-white/[0.08] shrink-0"
        style={{
          transform: reducedMotion ? 'none' : `translate3d(0, ${(1 - p3) * 20}px, 0)`,
          opacity: reducedMotion ? 1 : clamp(p3 * 2.5),
        }}
      >
        <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6">
          {content.metrics.map((metric, idx) => {
            const isSelected = selectedMetric === idx;
            return (
              <button
                key={metric.value}
                onClick={() => setSelectedMetric(idx)}
                onMouseEnter={() => setCursorType('pointer')}
                onMouseLeave={resetCursor}
                className={`text-left p-2.5 sm:p-4 rounded-lg border transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-[#141414] border-[#d4f522] shadow-[0_0_20px_rgba(212,245,34,0.1)]'
                    : 'bg-white/[0.02] border-white/[0.06] hover:border-white/[0.15]'
                }`}
              >
                <div className="flex items-baseline gap-1">
                  <span className="font-editorial text-lg sm:text-3xl md:text-4xl font-extrabold text-[#f5f2eb]">
                    {metric.value}
                  </span>
                </div>
                <p className="text-[9px] sm:text-[11px] font-mono text-[#827e77] uppercase tracking-wider truncate mt-0.5">
                  {t(metric.labelKey)}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Metric Explanation */}
        <div className="mt-2.5 flex items-center justify-between gap-2 text-[10px] sm:text-xs font-mono text-[#827e77] pr-14 sm:pr-0">
          <div className="flex items-center gap-2 min-w-0">
            {metricIcons[content.metrics[selectedMetric]?.icon]}
            <span className="text-[#d4f522] font-semibold truncate">{content.metrics[selectedMetric]?.subtitle}:</span>
            <span className="text-[#d4cfc5] hidden sm:inline">{content.metrics[selectedMetric]?.description}</span>
          </div>
          <div className="hidden sm:flex items-center gap-1 text-[#d4f522] shrink-0">
            <span>EXPLORE NEXT SCENE</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Scene03About;