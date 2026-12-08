import React, { useEffect, useRef, useState } from 'react';
import { useCursor } from '../../hooks/useCursor';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const CustomCursor: React.FC = () => {
  const { cursorType, cursorText } = useCursor();
  const reducedMotion = useReducedMotion();

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(pointer: coarse)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (isTouch) return;

    let animationFrameId: number | null = null;
    let isLoopRunning = false;

    const startLoop = () => {
      if (isLoopRunning) return;
      isLoopRunning = true;
      animateRing();
    };

    const animateRing = () => {
      const dx = mousePos.current.x - ringPos.current.x;
      const dy = mousePos.current.y - ringPos.current.y;

      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        ringPos.current.x = mousePos.current.x;
        ringPos.current.y = mousePos.current.y;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
        }
        isLoopRunning = false;
        animationFrameId = null;
        return; // Pause loop when cursor is resting
      }

      const ease = 0.18;
      ringPos.current.x += dx * ease;
      ringPos.current.y += dy * ease;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(animateRing);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      startLoop();
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
        isLoopRunning = false;
      }
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
      startLoop();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    startLoop();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isVisible, isTouch]);

  if (isTouch || reducedMotion || !isVisible) return null;

  const isEnlarged = cursorType === 'project' || cursorType === 'play' || cursorType === 'inspect';
  const isPointer = cursorType === 'pointer';

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {/* 1. Precise Center Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 rounded-full bg-[#f5f2eb] transition-opacity duration-200 pointer-events-none will-change-transform ${
          isEnlarged ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* 2. Inertial Trailing Ring / Context Badge */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 transition-[width,height,background-color,border-color,margin] duration-200 ease-out flex items-center justify-center pointer-events-none will-change-transform ${
          isEnlarged
            ? '-ml-8 -mt-8 w-16 h-16 rounded-full bg-[#c89b65] text-[#070707] font-mono font-bold text-[10px] tracking-widest shadow-xl scale-100'
            : isPointer
            ? '-ml-5 -mt-5 w-10 h-10 rounded-full border border-[#c89b65] bg-[#c89b65]/10 scale-100'
            : '-ml-4 -mt-4 w-8 h-8 rounded-full border border-white/20 bg-transparent scale-100'
        }`}
      >
        {isEnlarged && (
          <span className="uppercase select-none">
            {cursorText || (cursorType === 'play' ? 'PLAY' : 'VIEW')}
          </span>
        )}
      </div>
    </div>
  );
};
