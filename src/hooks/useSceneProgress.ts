import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scene progress ranges — the scroll-driven cinematic timeline.
 * Each scene owns a slice of the total 0→1 scroll progress.
 */
export const SCENE_RANGES: Record<string, [number, number]> = {
  opening:  [0.00, 0.14],
  identity: [0.14, 0.26],
  about:    [0.26, 0.40],
  projects: [0.40, 0.72],
  skills:   [0.72, 0.86],
  contact:  [0.86, 1.00],
};

/** Map scene ids to section element ids for navigation */
export const SCENE_TO_SECTION: Record<string, string> = {
  opening:  'home',
  identity: 'home',
  about:    'about',
  projects: 'projects',
  skills:   'skills',
  contact:  'contact',
};

export const SECTION_TO_SCENE: Record<string, string> = {
  home:     'opening',
  about:    'about',
  projects: 'projects',
  skills:   'skills',
  contact:  'contact',
};

/**
 * Settled landing progress inside each scene after its entrance transition finishes,
 * so clicking OrbitalNavigation lands cleanly on a framed view rather than mid-transition.
 */
export const SCENE_LANDING_PROGRESS: Record<string, number> = {
  opening:  0.00,
  identity: 0.17,
  about:    0.30,
  projects: 0.435,
  skills:   0.76,
  contact:  0.91,
};

/** Stable ref for external consumers (OrbitalNav, Three.js, etc.) */
export const globalProgressRef = { current: 0 };

/**
 * Returns the local 0→1 progress within a specific scene.
 * @param sceneId — key in SCENE_RANGES
 * @param globalProgress — the master scroll progress (0→1)
 */
export function getSceneLocalProgress(sceneId: string, globalProgress: number): number {
  const range = SCENE_RANGES[sceneId];
  if (!range) return 0;
  const [start, end] = range;
  if (globalProgress <= start) return 0;
  if (globalProgress >= end) return 1;
  return (globalProgress - start) / (end - start);
}

/**
 * Hook that provides the local progress for a scene given the global progress ref.
 * Updates via requestAnimationFrame for smooth rendering.
 */
export function useSceneProgress(
  sceneId: string,
  globalProgressRef: React.RefObject<number>
): number {
  const [localProgress, setLocalProgress] = useState(0);
  const rafId = useRef(0);

  useEffect(() => {
    const tick = () => {
      const gp = globalProgressRef.current ?? 0;
      const lp = getSceneLocalProgress(sceneId, gp);
      setLocalProgress((prev) => {
        // Only update if difference is meaningful (avoid re-renders)
        if (Math.abs(prev - lp) > 0.001) return lp;
        return prev;
      });
      rafId.current = requestAnimationFrame(tick);
    };
    rafId.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId.current);
  }, [sceneId, globalProgressRef]);

  return localProgress;
}

/**
 * Returns the active scene id based on global progress.
 */
export function getActiveScene(globalProgress: number): string {
  for (const [id, [start, end]] of Object.entries(SCENE_RANGES)) {
    if (globalProgress >= start && globalProgress < end) return id;
  }
  return 'contact';
}

/**
 * Returns the scroll position (in px) to navigate to a given scene.
 */
export function getScrollPositionForScene(sceneId: string): number {
  const targetProgress = SCENE_LANDING_PROGRESS[sceneId] ?? SCENE_RANGES[sceneId]?.[0];
  if (targetProgress === undefined) return 0;
  const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  return targetProgress * totalScrollHeight;
}

/**
 * Smoothly scrolls to a scene, using a clean void warp when skipping intermediate scenes
 * so jumping e.g. About -> Skills never flashes through all 8 project slides.
 */
export function scrollToScene(sceneId: string): void {
  const targetProgress = SCENE_LANDING_PROGRESS[sceneId] ?? SCENE_RANGES[sceneId]?.[0];
  if (targetProgress === undefined) return;

  const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pos = targetProgress * totalScrollHeight;
  const currentProgress = totalScrollHeight > 0 ? window.scrollY / totalScrollHeight : 0;
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    window.scrollTo({ top: pos, behavior: 'auto' });
    return;
  }

  if (Math.abs(targetProgress - currentProgress) > 0.25) {
    window.dispatchEvent(
      new CustomEvent('cinematic:warp', {
        detail: { top: pos, progress: targetProgress },
      })
    );
    return;
  }

  window.scrollTo({ top: pos, behavior: 'smooth' });
}

/**
 * Scrolls to a named section by mapping it to a scene first.
 */
export function scrollToSection(sectionId: string): void {
  const sceneId = SECTION_TO_SCENE[sectionId] || sectionId;
  scrollToScene(sceneId);
}
