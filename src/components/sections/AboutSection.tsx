import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Layers, Cpu, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useCursor } from '../../hooks/useCursor';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Reveal, KineticWords } from '../interaction/Reveal';
import { aboutContent } from '../../data/aboutNarrative';
import type { TopicKey } from '../../data/aboutNarrative';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const { language, t } = useLanguage();
  const { setCursorType, resetCursor } = useCursor();
  const reducedMotion = useReducedMotion();

  const content = aboutContent[language];
  const [activeTopic, setActiveTopic] = useState<TopicKey | null>(null);
  const [selectedMetric, setSelectedMetric] = useState<number>(0);
  const countersRef = useRef<(HTMLSpanElement | null)[]>([]);

  /** Scroll-triggered count-up: the metric values themselves animate. */
  useEffect(() => {
    if (reducedMotion) return;
    const targets = countersRef.current.filter(Boolean) as HTMLSpanElement[];
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      targets.forEach((el) => {
        const numeric = Number(el.dataset.numeric || '0');
        const suffix = el.dataset.suffix || '';
        const state = { val: 0 };
        gsap.to(state, {
          val: numeric,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onUpdate: () => {
            el.textContent = `${String(Math.round(state.val)).padStart(2, '0')}${suffix}`;
          },
        });
      });
    });
    return () => ctx.revert();
  }, [reducedMotion, selectedMetric, language]);

  const metricIcons = {
    layers: <Layers className="w-4 h-4 text-[#c89b65]" />,
    cpu: <Cpu className="w-4 h-4 text-[#c89b65]" />,
    check: <CheckCircle2 className="w-4 h-4 text-[#c89b65]" />,
  };

  return (
    <section
      id="about"
      className="relative min-h-screen py-32 sm:py-44 bg-transparent overflow-hidden flex flex-col justify-center"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (5 Cols): Topic Inspector fed by narrative hover states */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
            <Reveal mode="up">
              <div className="space-y-2">
                <span className="text-xs font-mono tracking-widest uppercase text-[#c89b65] block">
                  01 / {t('about.label')}
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-[#f5f2eb]">
                  {t('about.title')}
                </h2>
              </div>
            </Reveal>

            {/* Interactive Topic Inspector Box (driven by hover on narrative terms) */}
            <Reveal mode="up" delay={0.15}>
              <div className="min-h-[160px] p-6 rounded-lg bg-[#0e0e0e]/90 border border-white/[0.08] backdrop-blur-md transition-all duration-300">
                {activeTopic ? (
                  <div className="space-y-3">
                    {(() => {
                      const topic = content.topics[activeTopic];
                      return (
                        <>
                          <div className="flex items-center justify-between text-xs font-mono">
                            <span className="text-[#c89b65] uppercase tracking-wider">{topic.category}</span>
                            <span className="text-[#827e77]">ARCHITECTURAL SPEC</span>
                          </div>
                          <h4 className="font-editorial text-lg font-bold text-[#f5f2eb]">{topic.label}</h4>
                          <p className="text-xs font-sans text-[#d4cfc5] leading-relaxed">{topic.details}</p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {topic.stack.map((item) => (
                              <span key={item} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#181818] text-[#827e77]">
                                {item}
                              </span>
                            ))}
                          </div>
                        </>
                      );
                    })()}
                  </div>
                ) : (
                  <div className="h-full flex flex-col justify-center space-y-2 text-[#827e77]">
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <Sparkles className="w-3.5 h-3.5 text-[#c89b65]" />
                      <span>{t('about.radarTitle')}</span>
                    </div>
                    <p className="text-xs font-sans">{t('about.radarHint')}</p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>

          {/* Right Column (7 Cols): Kinetic Editorial Narrative */}
          <div className="lg:col-span-7 flex flex-col space-y-10">
            {/* Kinetic Pull Quote — scroll-scrubbed word-by-word ignition */}
            <div className="border-l-2 border-[#c89b65] pl-6 sm:pl-8">
              <KineticWords
                text={`"${t('about.quote')}"`}
                className="font-editorial-serif italic text-2xl sm:text-4xl lg:text-5xl text-[#f5f2eb] leading-[1.15] font-normal"
              />
            </div>

            {/* Localized narrative with interactive inspectable terms */}
            <div className="space-y-6 text-sm sm:text-base font-sans text-[#d4cfc5] leading-relaxed max-w-2xl font-light">
              {content.paragraphs.map((paragraph, pIdx) => (
                <Reveal key={pIdx} mode="up" duration={0.7} delay={pIdx * 0.08}>
                  <p className={pIdx === 0 ? 'text-base sm:text-lg text-[#f5f2eb] font-normal' : undefined}>
                    {paragraph.map((segment, sIdx) =>
                      segment.topic ? (
                        <button
                          key={sIdx}
                          onMouseEnter={() => {
                            setActiveTopic(segment.topic!);
                            setCursorType('inspect');
                          }}
                          onMouseLeave={() => {
                            setActiveTopic(null);
                            resetCursor();
                          }}
                          onFocus={() => setActiveTopic(segment.topic!)}
                          onBlur={() => setActiveTopic(null)}
                          className={`font-medium underline decoration-dashed underline-offset-4 transition-colors cursor-pointer ${
                            activeTopic === segment.topic
                              ? 'text-[#f5f2eb]'
                              : 'text-[#c89b65] hover:text-[#f5f2eb]'
                          }`}
                        >
                          {segment.text}
                        </button>
                      ) : (
                        <span key={sIdx}>{segment.text}</span>
                      )
                    )}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Interactive Studio Metrics — click to switch, count-up on scroll */}
            <div className="space-y-4 pt-6 border-t border-white/[0.08]">
              <div className="grid grid-cols-3 gap-4">
                {content.metrics.map((metric, idx) => {
                  const isSelected = selectedMetric === idx;
                  return (
                    <button
                      key={metric.value}
                      onClick={() => setSelectedMetric(idx)}
                      onMouseEnter={() => setCursorType('pointer')}
                      onMouseLeave={resetCursor}
                      className={`text-left p-4 rounded-lg border transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? 'bg-[#141414] border-[#c89b65]'
                          : 'bg-transparent border-white/[0.06] hover:border-white/[0.15]'
                      }`}
                    >
                      <span
                        ref={(el) => {
                          countersRef.current[idx] = el;
                        }}
                        data-numeric={metric.numeric}
                        data-suffix={metric.suffix}
                        className="font-editorial text-2xl sm:text-4xl font-bold text-[#f5f2eb] block"
                      >
                        {metric.value}
                      </span>
                      <p className="text-[10px] sm:text-xs font-mono text-[#827e77] uppercase tracking-wider mt-1">
                        {t(metric.labelKey)}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Metric Detail Breakdown (switches with selection) */}
              <div className="p-4 rounded-lg bg-[#0e0e0e] border border-white/[0.06] flex items-start gap-3.5">
                <div className="p-2 rounded bg-[#181818] shrink-0">
                  {metricIcons[content.metrics[selectedMetric].icon]}
                </div>
                <div className="space-y-0.5">
                  <span className="text-xs font-mono text-[#c89b65] font-semibold">
                    {content.metrics[selectedMetric].subtitle}
                  </span>
                  <p className="text-xs font-sans text-[#d4cfc5] leading-relaxed">
                    {content.metrics[selectedMetric].description}
                  </p>
                </div>
              </div>
            </div>

            {/* Academic Credential Note */}
            <Reveal mode="fade">
              <div className="pt-4 text-xs font-mono text-[#827e77] space-y-1 border-t border-white/[0.04]">
                <span className="text-[#c89b65] uppercase tracking-wider block">
                  {t('about.academic')}
                </span>
                <p className="text-[#d4cfc5]">{t('about.degree')}</p>
                <p>{t('about.focus')}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
