import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import {
  SCENE_RANGES,
  getActiveScene,
  getSceneLocalProgress,
  globalProgressRef,
} from '../../hooks/useSceneProgress';

gsap.registerPlugin(ScrollTrigger);

/**
 * Color palettes for each scene — backgrounds transition between these.
 */
const SCENE_COLORS: Record<string, { bg: string; text: string }> = {
  opening:  { bg: '#f5f0e8', text: '#0a0a0a' },
  identity: { bg: '#070707', text: '#f5f2eb' },
  about:    { bg: '#0d0d0d', text: '#f5f2eb' },
  projects: { bg: '#070707', text: '#f5f2eb' },
  skills:   { bg: '#0a0808', text: '#f5f2eb' },
  contact:  { bg: '#f5f0e8', text: '#0a0a0a' },
};

function lerpColor(a: string, b: string, t: number): string {
  const parseHex = (h: string) => {
    const c = h.replace('#', '');
    return [
      parseInt(c.substring(0, 2), 16),
      parseInt(c.substring(2, 4), 16),
      parseInt(c.substring(4, 6), 16),
    ];
  };
  const ca = parseHex(a);
  const cb = parseHex(b);
  const r = Math.round(ca[0] + (cb[0] - ca[0]) * t);
  const g = Math.round(ca[1] + (cb[1] - ca[1]) * t);
  const bl = Math.round(ca[2] + (cb[2] - ca[2]) * t);
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${bl.toString(16).padStart(2, '0')}`;
}

interface SceneControllerProps {
  children: (ctx: {
    globalProgress: number;
    activeScene: string;
    sceneProgress: (id: string) => number;
    bgColor: string;
    textColor: string;
  }) => React.ReactNode;
}

/**
 * SceneController — The cinematic scroll engine.
 *
 * Creates a tall scroll runway and provides global + per-scene progress
 * to child scenes via render props.  Background colors interpolate between
 * scene palettes automatically.
 */
export const SceneController: React.FC<SceneControllerProps> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const warpVeilRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [globalProgress, setGlobalProgress] = useState(0);
  const [activeScene, setActiveScene] = useState('opening');
  const bgColor = SCENE_COLORS.opening.bg;
  const textColor = SCENE_COLORS.opening.text;
  const reducedMotion = useReducedMotion();

  // Memoised scene progress getter using reactive globalProgress state
  const sceneProgress = useCallback(
    (id: string) => getSceneLocalProgress(id, globalProgress),
    [globalProgress]
  );

  useEffect(() => {
    ScrollTrigger.refresh();

    let rafId: number | null = null;
    let warpTimerId: number | null = null;
    let warpRevealRafId: number | null = null;
    let pendingP = 0;
    let lastScene = 'opening';

    const applyScenePalette = (p: number) => {
      const scene = getActiveScene(p);
      if (scene !== lastScene) {
        lastScene = scene;
        setActiveScene(scene);
      }

      const sceneKeys = Object.keys(SCENE_RANGES);
      const currentIdx = sceneKeys.indexOf(scene);
      const range = SCENE_RANGES[scene];
      let nextBg = SCENE_COLORS[scene]?.bg || SCENE_COLORS.opening.bg;
      let nextText = SCENE_COLORS[scene]?.text || SCENE_COLORS.opening.text;

      if (range) {
        const localP = getSceneLocalProgress(scene, p);
        const currentColors = SCENE_COLORS[scene];
        const nextSceneKey = sceneKeys[currentIdx + 1];
        const nextColors = nextSceneKey ? SCENE_COLORS[nextSceneKey] : currentColors;

        const transitionStart = scene === 'skills' ? 0.90 : 0.80;
        if (localP > transitionStart && nextSceneKey) {
          const transT = (localP - transitionStart) / (1 - transitionStart);
          const eased = transT * transT * (3 - 2 * transT);
          nextBg = lerpColor(currentColors.bg, nextColors.bg, eased);
          nextText = lerpColor(currentColors.text, nextColors.text, eased);
        } else {
          nextBg = currentColors.bg;
          nextText = currentColors.text;
        }
      }

      if (viewportRef.current) {
        viewportRef.current.style.backgroundColor = nextBg;
        viewportRef.current.style.color = nextText;
      }
    };

    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: reducedMotion ? false : 0.22,
      onUpdate: (self) => {
        const p = self.progress;
        progressRef.current = p;
        globalProgressRef.current = p;
        pendingP = p;

        applyScenePalette(p);

        // Throttle React state update to at most once per animation frame
        if (rafId === null) {
          rafId = requestAnimationFrame(() => {
            rafId = null;
            setGlobalProgress(pendingP);
          });
        }
      },
    });

    const handleWarp = (e: Event) => {
      const detail = (e as CustomEvent<{ top: number; progress: number }>).detail;
      if (!detail || !warpVeilRef.current) return;

      if (warpTimerId !== null) window.clearTimeout(warpTimerId);
      if (warpRevealRafId !== null) cancelAnimationFrame(warpRevealRafId);

      warpVeilRef.current.style.transition = 'opacity 160ms ease-out';
      warpVeilRef.current.style.opacity = '1';

      warpTimerId = window.setTimeout(() => {
        warpTimerId = null;
        window.scrollTo({ top: detail.top, behavior: 'auto' });
        trigger.getTween()?.progress(1);
        ScrollTrigger.update();

        progressRef.current = detail.progress;
        globalProgressRef.current = detail.progress;
        pendingP = detail.progress;
        applyScenePalette(detail.progress);
        setGlobalProgress(detail.progress);

        warpRevealRafId = requestAnimationFrame(() => {
          warpRevealRafId = null;
          if (warpVeilRef.current) {
            warpVeilRef.current.style.transition = 'opacity 240ms ease-in';
            warpVeilRef.current.style.opacity = '0';
          }
        });
      }, 165);
    };

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', handleResize);
    window.addEventListener('cinematic:warp', handleWarp);

    return () => {
      trigger.kill();
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (warpTimerId !== null) window.clearTimeout(warpTimerId);
      if (warpRevealRafId !== null) cancelAnimationFrame(warpRevealRafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('cinematic:warp', handleWarp);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative"
      style={{ height: '600vh' }}
    >
      {/* Fixed viewport — the cinematic canvas */}
      <div
        ref={viewportRef}
        className="fixed inset-0 w-screen h-screen overflow-hidden"
        style={{ backgroundColor: bgColor, color: textColor }}
      >
        {children({
          globalProgress,
          activeScene,
          sceneProgress,
          bgColor,
          textColor,
        })}
        <div
          ref={warpVeilRef}
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-50 bg-[#070707]"
          style={{ opacity: 0 }}
        />
      </div>
    </div>
  );
};


