import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

type RevealMode = 'fade' | 'up' | 'clip';

interface RevealProps {
  /** Animation flavour. `clip` wipes content in from below like a curtain. */
  mode?: RevealMode;
  delay?: number;
  duration?: number;
  /** Initial vertical offset in px (mode: up). */
  y?: number;
  className?: string;
  children: React.ReactNode;
  /** ScrollTrigger start string. */
  start?: string;
}

/**
 * Scroll-triggered entrance reveal for any content block.
 * Content-level animation architecture: every major section composes
 * these instead of relying on the background 3D for motion.
 *
 * Reduced motion: renders the final visible state immediately, no tween.
 */
export const Reveal: React.FC<RevealProps> = ({
  mode = 'up',
  delay = 0,
  duration = 0.9,
  y = 36,
  className,
  children,
  start = 'top 86%',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el) return;

    const from =
      mode === 'fade'
        ? { opacity: 0 }
        : mode === 'clip'
        ? { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)', y: 12 }
        : { opacity: 0, y };
    const to =
      mode === 'fade'
        ? { opacity: 1 }
        : mode === 'clip'
        ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', y: 0 }
        : { opacity: 1, y: 0 };

    const ctx = gsap.context(() => {
      gsap.fromTo(el, from, {
        ...to,
        duration,
        delay,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start, once: true },
      });
    });
    return () => ctx.revert();
  }, [reducedMotion, mode, delay, duration, y, start]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

interface KineticWordsProps {
  /** Plain text; split into words and revealed word-by-word on scroll. */
  text: string;
  className?: string;
  /** Opacity of words before they are revealed. */
  baseOpacity?: number;
}

/**
 * Kinetic typography: scroll-scrubbed word-by-word reveal.
 * Words start muted and ignite to full contrast as the user scrolls
 * through them — the section content itself performs the animation.
 *
 * Reduced motion: text renders at full contrast with no scrubbing.
 */
export const KineticWords: React.FC<KineticWordsProps> = ({
  text,
  className,
  baseOpacity = 0.14,
}) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const reducedMotion = useReducedMotion();
  const words = text.split(/\s+/).filter(Boolean);

  useEffect(() => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el) return;
    const spans = el.querySelectorAll<HTMLElement>('[data-word]');
    if (!spans.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spans,
        { opacity: baseOpacity },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.05,
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            end: 'bottom 42%',
            scrub: 0.4,
          },
        }
      );
    });
    return () => ctx.revert();
  }, [reducedMotion, baseOpacity, text]);

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          data-word
          className="inline-block"
          style={reducedMotion ? undefined : { opacity: baseOpacity }}
        >
          {word}
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </p>
  );
};
