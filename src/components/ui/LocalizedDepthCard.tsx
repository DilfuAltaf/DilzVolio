import React, { useRef, useCallback } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface LocalizedDepthCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  accentColor?: string;
  className?: string;
  onClick?: () => void;
}

/**
 * LocalizedDepthCard
 *
 * Implements Phase 5 specification:
 * - Localized cursor-based depth / magnetic displacement (NOT a generic card tilt).
 * - The area near the cursor appears pushed inward / recessed with localized lighting shift.
 * - Normalized pointer coordinates written directly to CSS custom properties (--px, --py, --norm-x, --norm-y).
 * - Avoids React state re-renders during pointer tracking for 60-120 FPS performance.
 * - Smooth cubic-bezier spring return on pointer leave.
 * - Fully accessible and respects prefers-reduced-motion & touch devices.
 */
export const LocalizedDepthCard: React.FC<LocalizedDepthCardProps> = ({
  children,
  accentColor = '#c89b65',
  className = '',
  onClick,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (reducedMotion || e.pointerType === 'touch') return;
      const card = cardRef.current;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const clientX = e.clientX;
      const clientY = e.clientY;

      // Compute normalized coordinates (0 to 1) and centered (-1 to 1)
      const px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      const normX = (px - 0.5) * 2;
      const normY = (py - 0.5) * 2;

      // Update CSS variables directly on DOM node — zero React re-renders
      card.style.setProperty('--px', `${(px * 100).toFixed(2)}%`);
      card.style.setProperty('--py', `${(py * 100).toFixed(2)}%`);
      card.style.setProperty('--norm-x', normX.toFixed(3));
      card.style.setProperty('--norm-y', normY.toFixed(3));
      card.style.setProperty('--depth-active', '1');

      if (contentRef.current) {
        // Subtle localized content displacement away from the recessed pointer focal point
        contentRef.current.style.transform = `translate3d(${-normX * 4}px, ${-normY * 4}px, 0)`;
      }
    },
    [reducedMotion]
  );

  const handlePointerLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;

    card.style.setProperty('--depth-active', '0');
    if (contentRef.current) {
      contentRef.current.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)';
      contentRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  }, []);

  const handlePointerEnter = useCallback(() => {
    if (contentRef.current) {
      contentRef.current.style.transition = 'none';
    }
  }, []);

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerEnter={handlePointerEnter}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c0c0c] transition-all duration-300 hover:border-white/20 ${className}`}
      style={{
        // Default initial CSS custom properties
        ['--px' as any]: '50%',
        ['--py' as any]: '50%',
        ['--norm-x' as any]: '0',
        ['--norm-y' as any]: '0',
        ['--depth-active' as any]: '0',
      }}
      {...rest}
    >
      {/* 1. Localized Inward Displacement Shadow (Depression at pointer) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: 'calc(var(--depth-active) * 0.9)',
          background: `radial-gradient(circle 200px at var(--px) var(--py), rgba(0, 0, 0, 0.55) 0%, transparent 80%)`,
        }}
      />

      {/* 2. Soft Specular Rim Reflection surrounding the recessed surface */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: 'calc(var(--depth-active) * 0.6)',
          background: `radial-gradient(circle 240px at var(--px) var(--py), ${accentColor}18 0%, rgba(255,255,255,0.04) 50%, transparent 80%)`,
        }}
      />

      {/* 3. Subtle Top-Right Ambient Accent Glow (radial gradient, zero GPU blur filter) */}
      <div
        className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full opacity-30 transition-opacity duration-500 group-hover:opacity-50"
        style={{
          background: `radial-gradient(circle, ${accentColor}40 0%, transparent 70%)`,
        }}
      />

      {/* 4. Localized Displaced Content Layer */}
      <div ref={contentRef} className="relative z-10 w-full h-full will-change-transform">
        {children}
      </div>
    </div>
  );
};
