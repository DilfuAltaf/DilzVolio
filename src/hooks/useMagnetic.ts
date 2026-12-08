import { useEffect, useRef } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Reusable magnetic attraction hook.
 *
 * Attaches direct DOM transform writes (no React re-renders) so any element
 * gravitates toward the pointer while hovered, then springs back on leave.
 * Automatically disabled for touch pointers and reduced-motion users.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.25) {
  const ref = useRef<T>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return;

    let baseRect: DOMRect | null = null;

    const onEnter = () => {
      // Temporarily clear any transform to accurately capture initial untransformed bounding rect
      el.style.transform = 'translate3d(0, 0, 0)';
      baseRect = el.getBoundingClientRect();
    };

    const onMove = (e: MouseEvent) => {
      if (!baseRect) {
        baseRect = el.getBoundingClientRect();
      }
      const dx = (e.clientX - (baseRect.left + baseRect.width / 2)) * strength;
      const dy = (e.clientY - (baseRect.top + baseRect.height / 2)) * strength;
      el.style.transition = 'none';
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    };

    const onLeave = () => {
      baseRect = null;
      el.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)';
      el.style.transform = 'translate3d(0, 0, 0)';
    };

    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [strength, reducedMotion]);

  return ref;
}
