import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface ScrollProgressController {
  progressRef: React.RefObject<number>;
  activeState: number; // 1 to 5
  progressValue: number;
}

/**
 * useScrollProgress
 * Optimized: Only updates React state when the discrete section state changes,
 * preventing continuous full-tree re-renders on every scroll tick.
 */
export function useScrollProgress(): ScrollProgressController {
  const progressRef = useRef<number>(0);
  const [activeState, setActiveState] = useState<number>(1);
  const progressValue = 0;

  useEffect(() => {
    ScrollTrigger.refresh();

    let lastState = 1;

    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.22,
      onUpdate: (self) => {
        const p = self.progress;
        progressRef.current = p;

        // Update progress bar element directly via CSS variable or scaleX
        const progressBar = document.getElementById('cinema-progress-bar');
        if (progressBar) {
          progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
        }

        // Determine discrete state:
        let state = 1;
        if (p < 0.20) state = 1;
        else if (p < 0.40) state = 2;
        else if (p < 0.60) state = 3;
        else if (p < 0.80) state = 4;
        else state = 5;

        if (state !== lastState) {
          lastState = state;
          setActiveState(state);
        }
      }
    });

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', handleResize);

    return () => {
      trigger.kill();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return { progressRef, activeState, progressValue };
}
