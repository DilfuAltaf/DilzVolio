import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useCursor } from '../../hooks/useCursor';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const { t } = useLanguage();
  const { setCursorType, resetCursor } = useCursor();
  const reducedMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const roleRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const hoverIndexRef = useRef<number>(-1);
  const [hoveredLetter, setHoveredLetter] = useState<number>(-1);

  const title = t('hero.title');
  const letters = title.split('').filter((c) => c !== ' ');
  const midIndex = (letters.length - 1) / 2;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  /**
   * 1. Entrance choreography — content-level, staged timeline.
   *    Reduced motion: everything renders in its final state instantly.
   */
  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.15 });
      tl.fromTo(
        letterRefs.current.filter(Boolean),
        { opacity: 0, y: 90, rotateX: -55 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.1, stagger: 0.07 },
        0
      )
        .fromTo(
          roleRef.current,
          { opacity: 0, x: -24 },
          { opacity: 1, x: 0, duration: 0.7 },
          0.35
        )
        .fromTo(
          introRef.current,
          { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' },
          { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9 },
          0.75
        )
        .fromTo(
          actionsRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          1.0
        )
        .fromTo(
          metaRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.8 },
          1.1
        );
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion, title]);

  /**
   * 2. Scroll-scrubbed cinematic exit — the hero recedes as the About
   *    chapter arrives. Driven by scroll, not by the background.
   */
  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        yPercent: -16,
        opacity: 0.08,
        scale: 0.985,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom 55%',
          scrub: 0.5,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  /**
   * 3. Mouse-responsive interactive typography.
   *    rAF-smoothed direct style writes: zero re-renders per mousemove.
   *    Each letter carries a positional displacement factor plus
   *    rotateX/rotateY tilt; the hovered letter lifts off the plane.
   */
  useEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      target.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      target.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    let raf = 0;
    const tick = () => {
      current.x += (target.x - current.x) * 0.075;
      current.y += (target.y - current.y) * 0.075;

      letterRefs.current.forEach((el, i) => {
        if (!el) return;
        const spread = i - midIndex;
        const hovered = i === hoverIndexRef.current;

        const dx = hovered ? current.x * 26 : current.x * (8 + spread * 4);
        const dy = hovered ? current.y * 14 - 16 : current.y * 6;
        const dz = hovered ? 46 : 0;
        const rotX = -current.y * (hovered ? 16 : 8);
        const rotY = current.x * (hovered ? 20 : 9 + spread * 2.5);

        el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, ${dz}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      });

      if (roleRef.current) {
        roleRef.current.style.transform = `translate3d(${(current.x * 7).toFixed(2)}px, ${(current.y * 7).toFixed(2)}px, 0)`;
      }
      if (metaRef.current) {
        metaRef.current.style.transform = `translate3d(${(current.x * -12).toFixed(2)}px, ${(current.y * -12).toFixed(2)}px, 0)`;
      }

      raf = requestAnimationFrame(tick);
    };

    section.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      section.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [reducedMotion, midIndex]);

  const setLetterRef = (i: number) => (el: HTMLSpanElement | null) => {
    letterRefs.current[i] = el;
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative w-full min-h-screen flex flex-col justify-between pt-36 sm:pt-48 pb-12 sm:pb-16 bg-transparent overflow-hidden"
    >
      {/* 1. Parallax Architectural Coordinate Layer (mouse-responsive) */}
      <div className="absolute inset-0 pointer-events-none z-0 will-change-transform" ref={metaRef}>
        <div className="max-w-7xl mx-auto h-full px-6 sm:px-8 lg:px-12 relative">
          <div className="absolute top-28 left-6 sm:left-12 font-mono text-[10px] text-[#827e77]/40 select-none tracking-widest">
            + [SPATIAL_INDEX // 01]
          </div>
          <div className="hidden sm:block absolute top-28 right-6 sm:right-12 font-mono text-[10px] text-[#827e77]/40 select-none tracking-widest">
            [COORD: -6.2088° S, 106.8456° E] +
          </div>
        </div>
      </div>

      {/* 2. Main Interactive Hero Content (scroll-scrubbed exit) */}
      <div ref={contentRef} className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full my-auto will-change-transform">
        <div className="max-w-4xl flex flex-col items-start space-y-8 sm:space-y-12">
          {/* Role Identifier */}
          <div ref={roleRef} className="flex items-center gap-3 will-change-transform">
            <span className="w-8 h-[1px] bg-[#c89b65]" />
            <span className="text-xs sm:text-sm font-mono tracking-widest uppercase text-[#827e77]">
              {t('hero.role')}
            </span>
          </div>

          {/* Monumental Interactive Typography — per-letter 3D displacement */}
          <div
            className="space-y-4 select-none"
            style={{ perspective: '1000px' }}
            onMouseLeave={() => {
              hoverIndexRef.current = -1;
              setHoveredLetter(-1);
            }}
          >
            <div
              className="flex items-center font-editorial font-extrabold text-7xl sm:text-9xl md:text-[11rem] lg:text-[14rem] tracking-[-0.04em] text-[#f5f2eb] leading-[0.82]"
              onMouseEnter={() => setCursorType('pointer')}
              onMouseLeave={resetCursor}
            >
              {letters.map((char, index) => (
                <span
                  key={`${char}-${index}`}
                  ref={setLetterRef(index)}
                  onMouseEnter={() => {
                    hoverIndexRef.current = index;
                    setHoveredLetter(index);
                  }}
                  className={`inline-block will-change-transform cursor-pointer transition-colors duration-300 ${
                    hoveredLetter === index ? 'text-[#c89b65]' : ''
                  }`}
                >
                  {char}
                </span>
              ))}
            </div>

            {/* Personal Introduction */}
            <p
              ref={introRef}
              className="font-editorial-serif italic text-xl sm:text-2xl md:text-3xl text-[#d4cfc5] max-w-2xl leading-relaxed font-normal pt-2"
            >
              "{t('hero.intro')}"
            </p>
          </div>

          {/* Interactive Action Links */}
          <div ref={actionsRef} className="pt-2 flex items-center gap-8">
            <button
              onClick={() => scrollTo('projects')}
              onMouseEnter={() => setCursorType('project', 'VIEW')}
              onMouseLeave={resetCursor}
              className="group inline-flex items-center gap-3 text-sm font-sans tracking-wide text-[#f5f2eb] hover:text-[#c89b65] transition-all cursor-pointer py-2 px-1"
            >
              <span className="border-b border-[#f5f2eb]/40 group-hover:border-[#c89b65] pb-0.5 transition-colors">
                {t('projects.label')}
              </span>
              <span className="text-xs font-mono text-[#827e77] group-hover:translate-x-1 transition-transform">
                →
              </span>
            </button>

            <button
              onClick={() => scrollTo('about')}
              onMouseEnter={() => setCursorType('pointer')}
              onMouseLeave={resetCursor}
              className="text-xs font-mono text-[#827e77] hover:text-[#f5f2eb] transition-colors cursor-pointer"
            >
              {t('hero.learnApproach')}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Bottom Minimal Status & Scroll Invitation */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
        <div className="flex items-center justify-between pt-8 border-t border-white/[0.06] text-xs font-mono text-[#827e77]">
          <div className="flex items-center gap-6">
            <span>JAKARTA, ID</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">FULL-STACK &amp; 3D GRAPHICS</span>
          </div>

          <button
            onClick={() => scrollTo('about')}
            onMouseEnter={() => setCursorType('pointer')}
            onMouseLeave={resetCursor}
            className="flex items-center gap-2 text-[#827e77] hover:text-[#f5f2eb] transition-colors cursor-pointer group"
          >
            <span>{t('hero.scroll')}</span>
            <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform text-[#c89b65]" />
          </button>
        </div>
      </div>
    </section>
  );
};
