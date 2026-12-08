import React, { useState, useMemo } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useCursor } from '../../hooks/useCursor';
import { skillsData } from '../../data/portfolioData';
import { Cpu, CheckCircle2, ArrowRight } from 'lucide-react';

interface Scene05SkillsProps {
  progress: number; // 0-1 local progress within this scene
}

const clamp = (v: number, min = 0, max = 1): number => Math.max(min, Math.min(max, v));
const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number): number => a + (b - a) * clamp(t);

interface SkillDetail {
  name: string;
  category: string;
  paradigm: string;
  specs: string;
  evidence: string;
  connections: string[];
}

const SKILL_DETAILS: Record<string, SkillDetail> = {
  'Three.js / R3F': {
    name: 'Three.js / R3F',
    category: 'Spatial & 3D WebGL',
    paradigm: 'GPU Shaders, Custom Geometry & Math Curves',
    specs: 'Direct GPU scene composition, custom shader materials, requestAnimationFrame render loops locked to 60 FPS.',
    evidence: 'ORBIM 3D Audio Visualizer, PAMALI Folklore Flashlight Mask, and Portfolio Kinetic Titanium Sculpture.',
    connections: ['GLSL / Shaders', 'React', 'TypeScript', 'Vite'],
  },
  'React': {
    name: 'React',
    category: 'Interface Runtime',
    paradigm: 'Component Tree / Reactive Hooks / Fiber Architecture',
    specs: 'React 19 concurrent features, custom context telemetry, memoized reconciliation, and zero layout thrashing.',
    evidence: 'Core application engine across all 5 featured production platforms (ORBIM, GrowSpace, Qifaya, BroAgent, PAMALI).',
    connections: ['TypeScript', 'Next.js', 'React Native', 'Tailwind CSS', 'Three.js / R3F'],
  },
  'React Native': {
    name: 'React Native',
    category: 'Cross-Platform Mobile',
    paradigm: 'Hermes Engine / Native Bridge / New Architecture',
    specs: 'Expo Router navigation, native module bridging, gesture-driven transitions, and shared API contracts with the web client.',
    evidence: 'Shared TypeScript domain layer powering the mobile clients that pair with the GrowSpace and Koperasiku web platforms.',
    connections: ['Expo / EAS', 'TypeScript', 'React', 'Offline Storage'],
  },
  'Expo / EAS': {
    name: 'Expo / EAS',
    category: 'Mobile Toolchain',
    paradigm: 'Managed Workflow / Config Plugins / OTA Updates',
    specs: 'EAS Build profiles per environment, EAS Update channels, and config plugins for native permissions.',
    evidence: 'Build and release pipeline for React Native apps, including over-the-air JS updates and store binaries.',
    connections: ['React Native', 'Push Notifications', 'App Store & Play Store'],
  },
  'Flutter': {
    name: 'Flutter',
    category: 'Cross-Platform Mobile',
    paradigm: 'Widget Tree / Dart / Skia Rendering',
    specs: 'Composable widget trees, Dart null safety, and platform channels for native APIs.',
    evidence: 'Dart client prototypes for data-dense mobile dashboards backed by the same REST contracts as the web apps.',
    connections: ['Kotlin (Android)', 'Swift / SwiftUI (iOS)', 'Offline Storage'],
  },
  'TypeScript': {
    name: 'TypeScript',
    category: 'Type Safety & Logic',
    paradigm: 'Static Typing / Generics / Strict AST Checks',
    specs: 'Zero `any` policy, discriminant unions for telemetry events, strict compiler flags, and build-time safety.',
    evidence: 'Strict type safety enforced end-to-end across full-stack repositories and shared RPC schemas.',
    connections: ['React', 'Next.js', 'Node.js', 'Supabase'],
  },
  'Next.js': {
    name: 'Next.js',
    category: 'SSR & Edge Runtime',
    paradigm: 'Hybrid Rendering / RSC / Edge Middleware',
    specs: 'App Router architecture, edge caching strategies, ISR revalidation, and streaming SSR.',
    evidence: 'High-performance e-commerce frontend for Qifaya and SEO-optimized public landing architecture.',
    connections: ['React', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
  },
  'Tailwind CSS': {
    name: 'Tailwind CSS',
    category: 'Design Engineering',
    paradigm: 'Utility Engine / Design Tokens / PostCSS',
    specs: 'Tailwind v4 CSS-first architecture, zero runtime overhead, strictly calibrated typography and spacing scales.',
    evidence: 'Custom cinematic design token system powering this portfolio and multi-theme dashboards.',
    connections: ['React', 'Next.js', 'React Native'],
  },
  'Supabase': {
    name: 'Supabase',
    category: 'BaaS & Cloud Database',
    paradigm: 'PostgreSQL / Realtime / Row Level Security',
    specs: 'Postgres RLS policies, real-time change data capture (CDC), Edge Functions, and vector embeddings.',
    evidence: 'GrowSpace telemetry persistence, audit logs, and Qifaya bespoke order state management.',
    connections: ['PostgreSQL', 'TypeScript', 'Node.js', 'React'],
  },
  'Node.js': {
    name: 'Node.js',
    category: 'Server Runtime',
    paradigm: 'Event Loop / Non-blocking I/O / Microservices',
    specs: 'Streaming buffer pipelines, automated clustering, and JWT-authenticated session stores.',
    evidence: 'Production backend services and headless API gateways.',
    connections: ['NestJS', 'Express.js', 'TypeScript', 'PostgreSQL'],
  },
};

export const Scene05Skills: React.FC<Scene05SkillsProps> = ({ progress }) => {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const { setCursorType, resetCursor } = useCursor();

  const [activeCategory, setActiveCategory] = useState<string>('frontend');
  const [selectedSkill, setSelectedSkill] = useState<string>('Three.js / R3F');

  const p = clamp(progress);

  // Staggered entrance choreography as Projects recedes into depth
  const pEnter = smoothstep(0.0, 0.25, p);
  const pEnterStagger = smoothstep(0.06, 0.32, p);

  const activeMeta = useMemo(() => {
    return (
      SKILL_DETAILS[selectedSkill] || {
        name: selectedSkill,
        category: 'Core Engineering',
        paradigm: 'Production Architecture',
        specs: 'Built strictly to modern performance guidelines with 60 FPS rendering and type safety.',
        evidence: 'Integrated across client web platforms and production deployments.',
        connections: ['TypeScript', 'React', 'Tailwind CSS'],
      }
    );
  }, [selectedSkill]);

  const currentCategoryData = useMemo(() => {
    return skillsData.find((cat) => cat.id === activeCategory) || skillsData[0];
  }, [activeCategory]);

  // Diagram rotation & expansion driven by scroll progress
  const diagramRotation = lerp(-35, 145, p);
  const diagramScale = reducedMotion ? 1 : lerp(0.68, 1.05, pEnter) + p * 0.15;

  return (
    <section
      id="skills"
      className="relative w-full h-dvh overflow-hidden select-none bg-[#090909] text-[#f5f2eb] flex flex-col justify-between gap-2.5 sm:gap-5 pt-[68px] sm:pt-20 md:pt-24 pb-16 sm:pb-10 lg:pb-12 px-5 sm:px-10 md:pl-20 md:pr-12 lg:pl-28 lg:pr-16"
    >
      {/* ── Background Abstract SVG Network Circuit (Expands on entry & rotates on scroll) ── */}
      <div
        className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center"
        style={{
          opacity: reducedMotion ? 0.2 : lerp(0.04, 0.22, pEnter),
          transform: reducedMotion ? 'none' : `rotate(${diagramRotation}deg) scale(${diagramScale})`,
          willChange: 'transform, opacity',
        }}
      >
        <svg width="800" height="800" viewBox="0 0 800 800" fill="none" className="w-[120vw] h-[120vw] max-w-[900px] max-h-[900px]">
          <circle cx="400" cy="400" r="350" stroke="#2563eb" strokeWidth="1" strokeDasharray="6 8" />
          <circle cx="400" cy="400" r="240" stroke="#d4f522" strokeWidth="1.2" strokeDasharray="4 6" opacity="0.6" />
          <circle cx="400" cy="400" r="120" stroke="#f54922" strokeWidth="1" opacity="0.4" />
          <line x1="50" y1="400" x2="750" y2="400" stroke="#f5f2eb" strokeWidth="0.5" opacity="0.2" />
          <line x1="400" y1="50" x2="400" y2="750" stroke="#f5f2eb" strokeWidth="0.5" opacity="0.2" />
          <line x1="150" y1="150" x2="650" y2="650" stroke="#d4f522" strokeWidth="0.5" opacity="0.3" />
          <line x1="150" y1="650" x2="650" y2="150" stroke="#2563eb" strokeWidth="0.5" opacity="0.3" />
        </svg>
      </div>

      {/* ── Top Bar: Scene Index & Dynamic Header ── */}
      <div
        className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 border-b border-white/[0.08] pb-3 sm:pb-4 shrink-0"
        style={{
          opacity: reducedMotion ? 1 : pEnter,
          transform: reducedMotion ? 'none' : `translate3d(0, ${(1 - pEnter) * -18}px, 0)`,
          willChange: 'transform, opacity',
        }}
      >
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="font-mono text-[11px] sm:text-xs tracking-widest uppercase text-[#2563eb]">
              05 // {t('skills.label')}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] animate-ping" />
          </div>
          <h2 className="font-editorial text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#f5f2eb]">
            {t('skills.title')}
          </h2>
        </div>

        {/* Category Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
          {skillsData.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                onMouseEnter={() => setCursorType('pointer')}
                onMouseLeave={resetCursor}
                className={`min-h-[36px] sm:min-h-[32px] px-3 py-1.5 rounded transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[#2563eb] text-[#f5f2eb] font-bold border-[#2563eb] shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                    : 'bg-white/[0.03] text-[#827e77] hover:text-[#f5f2eb] border-white/[0.08]'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Middle: Two-Column Interactive Capabilities Matrix ── */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-5 lg:gap-12 items-center my-auto w-full py-0.5 sm:py-2">
        {/* Left Column (7 cols): Dynamic Skill Nodes Cloud */}
        <div
          className="lg:col-span-7 flex flex-col space-y-2.5 sm:space-y-5"
          style={{
            opacity: reducedMotion ? 1 : pEnter,
            transform: reducedMotion ? 'none' : `translate3d(${(1 - pEnter) * -22}px, ${(1 - pEnter) * 18}px, 0)`,
            willChange: 'transform, opacity',
          }}
        >
          <div className="space-y-1">
            <span className="font-mono text-xs text-[#d4f522] uppercase tracking-wider">
              {currentCategoryData.description}
            </span>
            <p className="text-xs font-sans text-[#827e77]">
              SELECT A NODE TO TRACE ARCHITECTURAL RUNTIME &amp; SYSTEM SYNERGIES:
            </p>
          </div>

          {/* Interactive Nodes Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2.5">
            {currentCategoryData.skills.map((skill) => {
              const isSelected = selectedSkill === skill.name;
              const isConnected = activeMeta.connections.includes(skill.name);

              return (
                <button
                  key={skill.name}
                  onClick={() => setSelectedSkill(skill.name)}
                  onMouseEnter={() => setCursorType('inspect', 'NODE')}
                  onMouseLeave={resetCursor}
                  className={`p-2 sm:p-3 rounded-lg border text-left transition-colors cursor-pointer relative overflow-hidden ${
                    isSelected
                      ? 'bg-[#2563eb] text-white border-[#2563eb] shadow-[0_0_20px_rgba(37,99,235,0.5)]'
                      : isConnected
                      ? 'bg-[#d4f522]/10 border-[#d4f522]/60 text-[#f5f2eb] ring-1 ring-[#d4f522]/40'
                      : 'bg-white/[0.03] border-white/[0.08] text-[#d4cfc5] hover:border-white/[0.3] hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-0.5 sm:mb-1">
                    <span
                      className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${
                        isSelected
                          ? 'bg-white'
                          : isConnected
                          ? 'bg-[#d4f522] animate-pulse'
                          : 'bg-white/20'
                      }`}
                    />
                    <span className="font-mono text-[9px] opacity-60">
                      {skill.level}
                    </span>
                  </div>
                  <div className="font-editorial text-xs sm:text-base font-bold truncate">
                    {skill.name}
                  </div>
                  {skill.tag && (
                    <span className="font-mono text-[9px] text-[#827e77] hidden sm:block mt-0.5 truncate">
                      {skill.tag}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Connected Relational Rays Indicator */}
          <div className="p-2.5 sm:p-3.5 rounded bg-white/[0.02] border border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 text-xs font-mono text-[#827e77]">
            <div className="flex items-center gap-2 shrink-0">
              <span className="w-2 h-2 rounded-full bg-[#d4f522]" />
              <span className="text-[#f5f2eb]">SYNERGY CONDUITS:</span>
            </div>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {activeMeta.connections.map((conn) => (
                <button
                  key={conn}
                  onClick={() => setSelectedSkill(conn)}
                  className="min-h-[28px] px-2.5 py-0.5 rounded bg-white/[0.05] hover:bg-[#d4f522] hover:text-[#070707] transition-colors text-[10px] text-[#d4cfc5] cursor-pointer"
                >
                  {conn}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Live Telemetry & Architectural Inspector */}
        <div
          className="lg:col-span-5"
          style={{
            opacity: reducedMotion ? 1 : pEnterStagger,
            transform: reducedMotion ? 'none' : `translate3d(${(1 - pEnterStagger) * 22}px, ${(1 - pEnterStagger) * 22}px, 0)`,
            willChange: 'transform, opacity',
          }}
        >
          <div className="p-3.5 sm:p-6 rounded-xl bg-[#121212] border border-white/[0.1] shadow-2xl space-y-2.5 sm:space-y-4">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 text-xs font-mono">
              <span className="text-[#2563eb] font-bold uppercase tracking-wider">
                {activeMeta.category}
              </span>
              <span className="text-[#827e77] px-2 py-0.5 rounded border border-white/[0.08] text-[9px]">
                TELEMETRY ACTIVE
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="font-editorial text-2xl sm:text-3xl font-extrabold text-[#f5f2eb]">
                {activeMeta.name}
              </h3>
              <p className="font-mono text-xs text-[#d4f522]">
                PARADIGM: {activeMeta.paradigm}
              </p>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/[0.06]">
              <span className="font-mono text-[10px] uppercase text-[#827e77] flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-[#2563eb]" />
                Runtime Performance Specification
              </span>
              <p className="font-sans text-xs sm:text-sm text-[#d4cfc5] leading-relaxed">
                {activeMeta.specs}
              </p>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/[0.06]">
              <span className="font-mono text-[10px] uppercase text-[#827e77] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#d4f522]" />
                Production Proof in Works
              </span>
              <p className="font-sans text-xs sm:text-sm text-[#827e77] leading-relaxed">
                {activeMeta.evidence}
              </p>
            </div>

            <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-[#827e77]">
              <span>STRICT TYPESCRIPT &amp; CLEAN ARCH</span>
              <span className="text-[#d4f522]">100% PRODUCTION VERIFIED</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Section Status Bar ── */}
      <div
        className="relative z-10 w-full pt-3 sm:pt-4 border-t border-white/[0.08] flex items-center justify-between text-[10px] sm:text-xs font-mono text-[#827e77] pr-14 sm:pr-0 shrink-0"
        style={{
          opacity: reducedMotion ? 1 : pEnterStagger,
          transform: reducedMotion ? 'none' : `translate3d(0, ${(1 - pEnterStagger) * 14}px, 0)`,
          willChange: 'transform, opacity',
        }}
      >
        <div className="flex items-center gap-2 sm:gap-3">
          <span>HIGH-PERFORMANCE RUNTIME</span>
          <span className="hidden sm:inline">·</span>
          <span className="text-[#d4f522] hidden sm:inline">SUB-SECOND PAINT TIMES</span>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-[#2563eb]">
          <span>SCROLL FOR FINAL SCENE</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </section>
  );
};

export default Scene05Skills;
