import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Compass, X, Radio, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useCursor } from '../../hooks/useCursor';
import { useReducedMotion } from '../../hooks/useReducedMotion';

import { scrollToSection } from '../../hooks/useSceneProgress';

interface OrbitItem {
  id: string;
  code: string;
  titleKey: string;
  defaultTitle: string;
  subtitleEn: string;
  subtitleId: string;
  angleDesktop: number; // degrees
  angleMobile: number;  // degrees
}

const ORBIT_ITEMS: OrbitItem[] = [
  {
    id: 'home',
    code: '01',
    titleKey: 'nav.home',
    defaultTitle: 'Opening Sequence',
    subtitleEn: 'The Digital Experience',
    subtitleId: 'Pengalaman Digital',
    angleDesktop: -60,
    angleMobile: 270,
  },
  {
    id: 'about',
    code: '02',
    titleKey: 'nav.about',
    defaultTitle: 'Identity & Radar',
    subtitleEn: 'Architectural Manifesto',
    subtitleId: 'Manifesto Arsitektur',
    angleDesktop: -30,
    angleMobile: 247.5,
  },
  {
    id: 'projects',
    code: '03',
    titleKey: 'nav.works',
    defaultTitle: 'Selected Works',
    subtitleEn: 'Living Simulators & Audio',
    subtitleId: 'Simulator & Audio Interaktif',
    angleDesktop: 0,
    angleMobile: 225,
  },
  {
    id: 'skills',
    code: '04',
    titleKey: 'nav.capabilities',
    defaultTitle: 'Capabilities Taxonomy',
    subtitleEn: 'Distributed Systems & WebGL',
    subtitleId: 'Sistem Terdistribusi & WebGL',
    angleDesktop: 30,
    angleMobile: 202.5,
  },
  {
    id: 'contact',
    code: '05',
    titleKey: 'nav.contact',
    defaultTitle: 'Direct Channel',
    subtitleEn: 'Inquiry & Endpoints',
    subtitleId: 'Pertanyaan & Saluran',
    angleDesktop: 60,
    angleMobile: 180,
  },
];

interface OrbitalNavigationProps {
  activeSection: string;
}

export const OrbitalNavigation: React.FC<OrbitalNavigationProps> = ({ activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [magneticOffset, setMagneticOffset] = useState({ x: 0, y: 0 });

  const coreButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { language, t } = useLanguage();
  const { setCursorType, resetCursor } = useCursor();
  const reducedMotion = useReducedMotion();

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Keyboard navigation & accessibility (Escape closes menu)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        resetCursor();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, resetCursor]);

  // Handle smooth scroll to scene in cinematic runway
  const handleNavigate = useCallback(
    (id: string) => {
      setIsOpen(false);
      resetCursor();
      scrollToSection(id);
    },
    [resetCursor]
  );

  // Magnetic attraction on core trigger
  const handleMouseMoveCore = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion || isMobile || !coreButtonRef.current) return;
    const rect = coreButtonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = (e.clientX - centerX) * 0.2;
    const dy = (e.clientY - centerY) * 0.2;
    setMagneticOffset({ x: dx, y: dy });
  };

  const handleMouseLeaveCore = () => {
    setMagneticOffset({ x: 0, y: 0 });
    resetCursor();
  };

  // Active section metadata
  const activeItem = useMemo(() => {
    return ORBIT_ITEMS.find((item) => item.id === activeSection) || ORBIT_ITEMS[0];
  }, [activeSection]);

  // Radius for orbital ring
  const orbitRadius = isMobile ? 112 : 140;

  // Geometry calculations for nodes
  const nodePositions = useMemo(() => {
    return ORBIT_ITEMS.map((item) => {
      const angleDeg = isMobile ? item.angleMobile : item.angleDesktop;
      const angleRad = (angleDeg * Math.PI) / 180;
      const x = Math.round(orbitRadius * Math.cos(angleRad));
      const y = Math.round(orbitRadius * Math.sin(angleRad));
      return {
        ...item,
        x,
        y,
        angleDeg,
      };
    });
  }, [isMobile, orbitRadius]);

  // SVG Arc generator
  const arcPath = useMemo(() => {
    if (nodePositions.length < 2) return '';
    const first = nodePositions[0];
    const last = nodePositions[nodePositions.length - 1];

    if (isMobile) {
      // Sweeps from (0, -112) down to (-112, 0) counter-clockwise
      return `M ${first.x} ${first.y} A ${orbitRadius} ${orbitRadius} 0 0 0 ${last.x} ${last.y}`;
    }
    // Desktop: sweeps from (x0, y0) down to (x4, y4)
    return `M ${first.x} ${first.y} A ${orbitRadius} ${orbitRadius} 0 0 1 ${last.x} ${last.y}`;
  }, [nodePositions, isMobile, orbitRadius]);

  return (
    <>
      {/* 1. Backdrop overlay for mobile to dismiss on outside click */}
      {isOpen && isMobile && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 transition-opacity"
          aria-hidden="true"
        />
      )}

      {/* 2. Main Orbital Navigation Container */}
      <nav
        ref={containerRef}
        aria-label="Orbital Navigation Menu"
        className={`fixed z-40 select-none ${
          isMobile
            ? 'bottom-6 right-6'
            : 'left-6 lg:left-8 top-1/2 -translate-y-1/2'
        }`}
      >
        <div className="relative flex items-center justify-center">
          {/* SVG Orbital Track & Connection Rays */}
          <div
            className={`absolute pointer-events-none transition-all duration-500 ease-out ${
              isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`}
            style={{
              width: `${orbitRadius * 2 + 60}px`,
              height: `${orbitRadius * 2 + 60}px`,
              left: `-${orbitRadius + 30}px`,
              top: `-${orbitRadius + 30}px`,
            }}
          >
            <svg
              className="w-full h-full overflow-visible"
              viewBox={`${-(orbitRadius + 30)} ${-(orbitRadius + 30)} ${
                (orbitRadius + 30) * 2
              } ${(orbitRadius + 30) * 2}`}
            >
              {/* Background Orbit Arc */}
              <path
                d={arcPath}
                fill="none"
                stroke="rgba(255, 255, 255, 0.12)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />

              {/* Secondary Outer Fine Guide Ring */}
              <circle
                cx="0"
                cy="0"
                r={orbitRadius}
                fill="none"
                stroke="rgba(255, 255, 255, 0.04)"
                strokeWidth="1"
              />

              {/* Radial Guide Rays from Core to Each Node */}
              {nodePositions.map((node) => {
                const isActive = node.id === activeSection;
                return (
                  <line
                    key={node.id}
                    x1="0"
                    y1="0"
                    x2={node.x}
                    y2={node.y}
                    stroke={
                      isActive
                        ? 'rgba(16, 185, 129, 0.35)'
                        : 'rgba(255, 255, 255, 0.06)'
                    }
                    strokeWidth={isActive ? '1.5' : '1'}
                    strokeDasharray={isActive ? 'none' : '2 4'}
                  />
                );
              })}
            </svg>
          </div>

          {/* Satellite Orbit Nodes */}
          {nodePositions.map((node, index) => {
            const isActive = node.id === activeSection;
            const isHovered = hoveredId === node.id;

            // Coordinates relative to center
            const targetX = isOpen ? node.x : 0;
            const targetY = isOpen ? node.y : 0;
            const transitionDelay = reducedMotion
              ? 0
              : isOpen
              ? index * 40
              : (nodePositions.length - index) * 25;

            return (
              <div
                key={node.id}
                style={{
                  transform: `translate3d(${targetX}px, ${targetY}px, 0)`,
                  transition: reducedMotion
                    ? 'none'
                    : `transform 450ms cubic-bezier(0.16, 1, 0.3, 1) ${transitionDelay}ms, opacity 350ms ease`,
                  pointerEvents: isOpen ? 'auto' : 'none',
                }}
                className={`absolute top-0 left-0 -ml-4 -mt-4 z-20 ${
                  isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                }`}
              >
                <button
                  onClick={() => handleNavigate(node.id)}
                  onMouseEnter={() => {
                    setHoveredId(node.id);
                    setCursorType('pointer');
                  }}
                  onMouseLeave={() => {
                    setHoveredId(null);
                    resetCursor();
                  }}
                  aria-label={`Navigate to ${node.defaultTitle}`}
                  className={`group relative w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#10b981] ${
                    isActive
                      ? 'bg-[#0e0e0e] border-[#10b981] text-[#10b981] shadow-[0_0_16px_rgba(16,185,129,0.4)]'
                      : 'bg-[#0a0a0a]/90 border-white/[0.12] text-[#827e77] hover:border-white/[0.4] hover:text-[#f5f2eb] hover:bg-[#141414]'
                  }`}
                >
                  {/* Active Orbital Pulse Pip */}
                  {isActive && (
                    <span className="absolute -inset-1 rounded-full border border-[#10b981]/40 animate-ping pointer-events-none" />
                  )}

                  {/* Numeral Code */}
                  <span className="font-mono text-[10px] font-bold tracking-tight">
                    {node.code}
                  </span>

                  {/* Node Hover Tooltip / Label */}
                  <div
                    className={`absolute z-30 pointer-events-none transition-all duration-200 whitespace-nowrap ${
                      isMobile
                        ? 'right-full mr-3 top-1/2 -translate-y-1/2'
                        : 'left-full ml-3 top-1/2 -translate-y-1/2'
                    } ${
                      isHovered
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-0 -translate-x-2'
                    }`}
                  >
                    <div className="bg-[#0e0e0e]/95 backdrop-blur-md border border-white/[0.1] px-3 py-1.5 shadow-2xl flex flex-col gap-0.5 text-left">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[9px] text-[#10b981]">
                          /{node.code}
                        </span>
                        <span className="font-editorial text-xs font-bold text-[#f5f2eb]">
                          {t(node.titleKey) || node.defaultTitle}
                        </span>
                        <ArrowUpRight className="w-2.5 h-2.5 text-[#827e77]" />
                      </div>
                      <span className="font-mono text-[9px] text-[#827e77]">
                        {language === 'ID' ? node.subtitleId : node.subtitleEn}
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}

          {/* Central Interactive Navigation Trigger Core */}
          <div className="relative z-30">
            <button
              ref={coreButtonRef}
              onClick={() => {
                setIsOpen(!isOpen);
                resetCursor();
              }}
              onMouseMove={handleMouseMoveCore}
              onMouseLeave={handleMouseLeaveCore}
              onMouseEnter={() => setCursorType('pointer')}
              style={{
                transform: `translate3d(${magneticOffset.x}px, ${magneticOffset.y}px, 0)`,
                transition:
                  magneticOffset.x === 0 ? 'transform 0.4s ease-out' : 'none',
              }}
              aria-expanded={isOpen}
              aria-label={
                isOpen
                  ? 'Collapse orbital navigation menu'
                  : 'Expand orbital navigation menu'
              }
              className={`group relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer focus:outline-none border shadow-2xl ${
                isOpen
                  ? 'bg-[#10b981] border-[#10b981] text-[#070707] shadow-[0_0_24px_rgba(16,185,129,0.5)]'
                  : 'bg-[#0a0a0a]/90 backdrop-blur-md border-white/[0.12] text-[#f5f2eb] hover:border-[#10b981]/60'
              }`}
            >
              {/* Outer Rotating Compass Ticks Ring */}
              <div
                className={`absolute inset-0 rounded-full border border-white/[0.08] transition-transform duration-700 pointer-events-none ${
                  isOpen ? 'rotate-90 scale-110' : 'rotate-0 scale-100 group-hover:scale-105'
                }`}
              />

              {/* Core Icon / Glyphs */}
              {isOpen ? (
                <X className="w-4 h-4 stroke-[2.5]" />
              ) : (
                <div className="relative flex items-center justify-center">
                  <Compass className="w-4 h-4 text-[#d4cfc5] group-hover:text-[#10b981] transition-colors" />
                  {/* Emerald Active Core Dot */}
                  <span className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-[#10b981] shadow-[0_0_6px_#10b981]" />
                </div>
              )}
            </button>

            {/* Micro Sector Readout (When collapsed on Desktop) */}
            {!isMobile && !isOpen && (
              <div
                onClick={() => setIsOpen(true)}
                onMouseEnter={() => setCursorType('pointer')}
                onMouseLeave={resetCursor}
                className="absolute left-14 top-1/2 -translate-y-1/2 flex items-center gap-2 px-2.5 py-1 bg-[#0a0a0a]/80 backdrop-blur-md border border-white/[0.08] text-[10px] font-mono text-[#827e77] hover:text-[#f5f2eb] hover:border-white/[0.2] transition-colors cursor-pointer whitespace-nowrap shadow-lg group/pill"
              >
                <Radio className="w-2.5 h-2.5 text-[#10b981] animate-pulse" />
                <span className="text-[#10b981] font-bold">{activeItem.code}</span>
                <span className="text-white/20">/</span>
                <span className="uppercase text-[#d4cfc5] group-hover/pill:text-[#f5f2eb]">
                  {activeItem.id}
                </span>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};
