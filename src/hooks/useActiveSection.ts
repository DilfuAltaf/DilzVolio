import { useState, useEffect } from 'react';
import { getActiveScene, SCENE_TO_SECTION } from './useSceneProgress';

/**
 * Tracks which section is currently active based on the cinematic
 * scroll timeline progress.
 */
export function useActiveSection(sectionIds: string[]): string {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] || 'home');

  useEffect(() => {
    let ticking = false;

    const compute = () => {
      ticking = false;
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalScroll > 0 ? Math.max(0, Math.min(1, window.scrollY / totalScroll)) : 0;

      const scene = getActiveScene(progress);
      const section = SCENE_TO_SECTION[scene] || 'home';

      setActiveSection((prev) => (prev !== section ? section : prev));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(compute);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    compute();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sectionIds]);

  return activeSection;
}
