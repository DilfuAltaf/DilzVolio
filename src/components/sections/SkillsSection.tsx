import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Layers, Cpu, Compass, CheckCircle2, ArrowRight } from 'lucide-react';
import { skillsData } from '../../data/portfolioData';
import { Reveal } from '../interaction/Reveal';
import { useLanguage } from '../../hooks/useLanguage';
import { useCursor } from '../../hooks/useCursor';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface SkillMeta {
  name: string;
  category: string;
  paradigm: string;
  relations: string[];
  evidence: string;
  specs: string;
}

const SKILL_METADATA: Record<string, SkillMeta> = {
  'Three.js / R3F': {
    name: 'Three.js / R3F',
    category: 'Graphics & Spatial',
    paradigm: 'WebGL2 / GPU Shaders / Scene Graphs',
    relations: ['React', 'GLSL / Shaders', 'TypeScript', 'Vite', 'Motion (Framer)'],
    evidence: 'ORBIM 3D Audio Visualizer, PAMALI Folklore Flashlight Mask, and Portfolio Kinetic Titanium Sculpture.',
    specs: 'Direct GPU scene composition, custom shader materials, requestAnimationFrame render loops locked to 60 FPS.',
  },
  'React': {
    name: 'React',
    category: 'Interface Runtime',
    paradigm: 'Component Tree / Reactive Hooks / Fiber',
    relations: ['TypeScript', 'Next.js', 'React Native', 'Tailwind CSS', 'Three.js / R3F', 'Supabase'],
    evidence: 'Core application engine across all 5 featured production platforms (ORBIM, GrowSpace, Qifaya, BroAgent, PAMALI).',
    specs: 'React 19 concurrent features, custom context telemetry, memoized reconciliation, and zero layout thrashing.',
  },
  'React Native': {
    name: 'React Native',
    category: 'Cross-Platform Mobile',
    paradigm: 'Native Bridge / Hermes / New Architecture',
    relations: ['Expo / EAS', 'TypeScript', 'React', 'Offline Storage', 'Push Notifications'],
    evidence: 'Shared TypeScript domain layer powering the mobile clients that pair with the GrowSpace and Koperasiku web platforms.',
    specs: 'Expo Router navigation, native module bridging, gesture-driven transitions, and shared API contracts with the web client.',
  },
  'Expo / EAS': {
    name: 'Expo / EAS',
    category: 'Mobile Toolchain',
    paradigm: 'Managed Workflow / Config Plugins / OTA Updates',
    relations: ['React Native', 'Push Notifications', 'App Store & Play Store', 'TypeScript'],
    evidence: 'Build and release pipeline for React Native apps, including over-the-air JS updates and store binaries.',
    specs: 'EAS Build profiles per environment, EAS Update channels, config plugins for native permissions, and Expo Router file-based routing.',
  },
  'Flutter': {
    name: 'Flutter',
    category: 'Cross-Platform Mobile',
    paradigm: 'Widget Tree / Dart / Skia Rendering',
    relations: ['Kotlin (Android)', 'Swift / SwiftUI (iOS)', 'Offline Storage'],
    evidence: 'Dart client prototypes for data-dense mobile dashboards backed by the same REST contracts as the web apps.',
    specs: 'Composable widget trees, Dart null safety, platform channels for native APIs, and const-driven rebuild discipline.',
  },
  'TypeScript': {
    name: 'TypeScript',
    category: 'Type Safety & Logic',
    paradigm: 'Static Typing / Generics / AST',
    relations: ['React', 'Next.js', 'Node.js', 'NestJS', 'Supabase'],
    evidence: 'Strict type safety enforced end-to-end across full-stack repositories and shared RPC schemas.',
    specs: 'Zero `any` policy, discriminant unions for telemetry events, strict compiler flags, and build-time safety.',
  },
  'Next.js': {
    name: 'Next.js',
    category: 'SSR & Edge Runtime',
    paradigm: 'Hybrid Rendering / RSC / Edge Middleware',
    relations: ['React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Supabase'],
    evidence: 'High-performance e-commerce frontend for Qifaya and SEO-optimized public landing architecture.',
    specs: 'App Router architecture, edge caching strategies, ISR revalidation, and streaming SSR.',
  },
  'Tailwind CSS': {
    name: 'Tailwind CSS',
    category: 'Design Engineering',
    paradigm: 'Utility Engine / Design Tokens / PostCSS',
    relations: ['React', 'Next.js', 'React Native', 'Supabase'],
    evidence: 'Custom cinematic design token system powering this portfolio and multi-theme dashboards.',
    specs: 'Tailwind v4 CSS-first architecture, zero runtime overhead, strictly calibrated typography and spacing scales.',
  },
  'Go (Golang)': {
    name: 'Go (Golang)',
    category: 'High-Throughput Systems',
    paradigm: 'Compiled / Concurrency / Goroutines',
    relations: ['Docker', 'PostgreSQL', 'WebSockets', 'REST & GraphQL'],
    evidence: 'Telemetry edge collector and sensor streaming daemon for GrowSpace agricultural sensors.',
    specs: 'Sub-millisecond latency, CSP channel concurrency, lightweight memory footprint (<20MB per worker daemon).',
  },
  'Supabase': {
    name: 'Supabase',
    category: 'Backend & Data Store',
    paradigm: 'PostgreSQL / Realtime / Row Level Security',
    relations: ['PostgreSQL', 'TypeScript', 'React', 'Next.js', 'WebSockets'],
    evidence: 'GrowSpace telemetry persistence, audit logs, and Qifaya bespoke order state management.',
    specs: 'Postgres RLS policies, real-time change data capture (CDC), Edge Functions, and vector embeddings.',
  },
  'Node.js': {
    name: 'Node.js',
    category: 'Server Runtime',
    paradigm: 'Event Loop / V8 / Microservices',
    relations: ['NestJS', 'Express.js', 'TypeScript', 'PostgreSQL', 'Redis'],
    evidence: 'Production backend services and headless API gateways.',
    specs: 'Non-blocking I/O, streaming buffer pipelines, automated clustering, and JWT-authenticated session stores.',
  },
  'PostgreSQL': {
    name: 'PostgreSQL',
    category: 'Relational Database',
    paradigm: 'ACID / Relational / JSONB / Indices',
    relations: ['Supabase', 'Go (Golang)', 'Node.js', 'SQL', 'Docker'],
    evidence: 'Structured relational data model for GrowSpace, BroAgent quiz history, and Qifaya inventory.',
    specs: 'B-tree & GiST indexing, transactional isolation, connection pooling via PgBouncer, automated backups.',
  },
  'Docker': {
    name: 'Docker',
    category: 'DevOps & Containers',
    paradigm: 'Linux Namespaces / OCI / Reproducibility',
    relations: ['Go (Golang)', 'Node.js', 'PostgreSQL', 'Vercel & AWS'],
    evidence: 'Containerized deployment pipelines for GrowSpace microservices and local development topologies.',
    specs: 'Multi-stage Docker builds yielding minimal alpine images (<30MB), Docker Compose orchestration.',
  },
  'WebSockets': {
    name: 'WebSockets',
    category: 'Real-Time Communication',
    paradigm: 'Bi-directional Full-Duplex / Frames',
    relations: ['Node.js', 'Go (Golang)', 'Supabase', 'React'],
    evidence: 'Instant telemetry broadcast in GrowSpace live irrigation dashboard and real-time alerts.',
    specs: 'Heartbeat ping-pong monitoring, automated exponential backoff reconnection, low frame overhead.',
  },
  'GLSL / Shaders': {
    name: 'GLSL / Shaders',
    category: 'Computer Graphics',
    paradigm: 'Fragment & Vertex Programs / GPU Pipeline',
    relations: ['Three.js / R3F', 'React', 'HTML5 / CSS3'],
    evidence: 'Custom dynamic flashlight beam shader in PAMALI and atmospheric volumetric lighting.',
    specs: 'Fragment math, noise functions (Simplex/Perlin), ray-surface projection, uniform time-varying uniforms.',
  },
};

const STACK_PRESETS = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'graphics', label: '3D & Spatial' },
  { id: 'fullstack', label: 'Full-Stack Web' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'systems', label: 'Cloud & Systems' },
];

export const SkillsSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStack, setActiveStack] = useState('all');
  const [selectedSkillName, setSelectedSkillName] = useState<string>('Three.js / R3F');
  const { t } = useLanguage();
  const { setCursorType, resetCursor } = useCursor();
  const reducedMotion = useReducedMotion();

  const motionDuration = reducedMotion ? 0 : 0.35;

  // Active skill meta lookup with smart fallback
  const activeMeta = useMemo(() => {
    return (
      SKILL_METADATA[selectedSkillName] || {
        name: selectedSkillName,
        category: 'Software Engineering',
        paradigm: 'Modular Architecture / Modern Standards',
        relations: ['TypeScript', 'React', 'Tailwind CSS'],
        evidence: 'Integrated across client platforms and production delivery repositories.',
        specs: 'Engineered according to modern best practices, clean architecture, and strict automated testing.',
      }
    );
  }, [selectedSkillName]);

  // Filter categories by search and stack preset
  const filteredCategories = useMemo(() => {
    return skillsData
      .filter((cat) => {
        if (activeStack === 'all') return true;
        if (activeStack === 'graphics') return cat.id === 'frontend' || cat.id === 'languages';
        if (activeStack === 'fullstack') return cat.id === 'frontend' || cat.id === 'backend';
        if (activeStack === 'mobile') return cat.id === 'mobile';
        if (activeStack === 'systems') return cat.id === 'backend' || cat.id === 'database' || cat.id === 'tools';
        return true;
      })
      .map((cat) => ({
        ...cat,
        skills: cat.skills.filter(
          (s) =>
            s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.tag?.toLowerCase().includes(searchQuery.toLowerCase())
        ),
      }))
      .filter((cat) => cat.skills.length > 0);
  }, [activeStack, searchQuery]);

  return (
    <section
      id="skills"
      className="relative py-32 sm:py-44 bg-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <Reveal mode="up">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 border-b border-white/[0.08] pb-10">
          <div className="space-y-3">
            <span className="text-xs font-mono tracking-widest uppercase text-[#c89b65] block">
              03 / {t('skills.label')}
            </span>
            <h2 className="font-editorial text-4xl sm:text-6xl font-bold tracking-tight text-[#f5f2eb]">
              {t('skills.title')}
            </h2>
            <p className="font-editorial-serif italic text-base sm:text-lg text-[#827e77] max-w-xl">
              {t('skills.subtitle')}
            </p>
          </div>

          {/* Minimal Search & Filter */}
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#827e77]" />
            <input
              type="text"
              placeholder={t('skills.filterPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-6 pr-2 py-1.5 bg-transparent border-b border-white/[0.1] focus:border-[#c89b65] text-xs font-mono text-[#f5f2eb] placeholder-[#827e77] transition-colors focus:outline-none"
            />
          </div>
        </div>
        </Reveal>

        {/* Stack Presets Filter */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          <span className="text-xs font-mono text-[#827e77] mr-3 uppercase tracking-wider flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-[#c89b65]" />
            Filter Discipline:
          </span>
          {STACK_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => setActiveStack(preset.id)}
              onMouseEnter={() => setCursorType('pointer')}
              onMouseLeave={resetCursor}
              className={`px-3 py-1 text-xs font-mono tracking-wide transition-all duration-200 cursor-pointer ${
                activeStack === preset.id
                  ? 'bg-[#c89b65] text-[#070707] font-bold shadow-sm'
                  : 'bg-white/[0.03] text-[#827e77] hover:text-[#f5f2eb] hover:bg-white/[0.08] border border-white/[0.06]'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* 2-Column Interactive Architecture Playground */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column (7 Cols): Interactive Skills Taxonomy */}
          <div className="lg:col-span-7 divide-y divide-white/[0.06]">
            <AnimatePresence mode="popLayout" initial={false}>
            {filteredCategories.map((cat, idx) => {
              const disciplineCode = `0${idx + 1}`;

              return (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: motionDuration, ease: [0.16, 1, 0.3, 1] }}
                  className="py-8 space-y-4"
                >
                  {/* Category Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#c89b65]">/{disciplineCode}</span>
                      <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#f5f2eb]">
                        {cat.name}
                      </h3>
                    </div>
                    <span className="text-[10px] font-mono text-[#827e77] uppercase tracking-wider hidden sm:inline">
                      {cat.skills.length} MODULES
                    </span>
                  </div>

                  {/* Skills Node Cloud with Relational Highlights */}
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {cat.skills.map((skill) => {
                      const isSelected = selectedSkillName === skill.name;
                      const isConnected =
                        activeMeta.relations.includes(skill.name) && !isSelected;

                      return (
                        <button
                          key={skill.name}
                          onClick={() => setSelectedSkillName(skill.name)}
                          onMouseEnter={() => setCursorType('inspect', 'INSPECT')}
                          onMouseLeave={resetCursor}
                          className={`group/node relative px-3 py-1.5 text-xs font-mono transition-all duration-200 cursor-pointer border text-left ${
                            isSelected
                              ? 'bg-[#c89b65] text-[#070707] border-[#c89b65] font-bold shadow-md'
                              : isConnected
                              ? 'bg-[#c89b65]/10 text-[#f5f2eb] border-[#c89b65]/50 ring-1 ring-[#c89b65]/30'
                              : 'bg-white/[0.02] text-[#d4cfc5] border-white/[0.08] hover:border-white/[0.25] hover:bg-white/[0.05]'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                                isSelected
                                  ? 'bg-[#070707]'
                                  : isConnected
                                  ? 'bg-[#c89b65] animate-pulse'
                                  : 'bg-[#c89b65]/40 group-hover/node:bg-[#c89b65]'
                              }`}
                            />
                            <span>{skill.name}</span>
                            {skill.tag && (
                              <span
                                className={`text-[9px] tracking-tight ${
                                  isSelected
                                    ? 'text-[#070707]/80'
                                    : isConnected
                                    ? 'text-[#c89b65]'
                                    : 'text-[#827e77]'
                                }`}
                              >
                                {skill.tag}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
            </AnimatePresence>
          </div>

          {/* Right Column (5 Cols): Live Architectural Inspector Panel */}
          <div className="lg:col-span-5 sticky top-28 bg-[#0e0e0e] border border-white/[0.08] p-6 sm:p-8 space-y-6">
            {/* Inspector Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#c89b65]" />
                <span className="text-xs font-mono uppercase tracking-widest text-[#827e77]">
                  Architectural Inspector
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#c89b65] uppercase px-2 py-0.5 border border-[#c89b65]/30">
                LIVE TELEMETRY
              </span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeMeta.name}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: motionDuration, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
            {/* Target Skill Identity */}
            <div className="space-y-2">
              <span className="text-xs font-mono text-[#c89b65] uppercase tracking-wider block">
                {activeMeta.category}
              </span>
              <h4 className="font-editorial text-3xl sm:text-4xl font-bold text-[#f5f2eb]">
                {activeMeta.name}
              </h4>
              <p className="text-xs font-mono text-[#827e77]">
                PARADIGM: <span className="text-[#d4cfc5]">{activeMeta.paradigm}</span>
              </p>
            </div>

            {/* Engineering Specifications */}
            <div className="space-y-2 pt-2 border-t border-white/[0.06]">
              <div className="flex items-center gap-2 text-xs font-mono text-[#827e77] uppercase tracking-wider">
                <Cpu className="w-3.5 h-3.5 text-[#c89b65]" />
                <span>Runtime Engineering Specs</span>
              </div>
              <p className="text-xs sm:text-sm font-sans text-[#d4cfc5] leading-relaxed">
                {activeMeta.specs}
              </p>
            </div>

            {/* Production Evidence in Portfolio */}
            <div className="space-y-2 pt-2 border-t border-white/[0.06]">
              <div className="flex items-center gap-2 text-xs font-mono text-[#827e77] uppercase tracking-wider">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#c89b65]" />
                <span>Production Evidence in Works</span>
              </div>
              <p className="text-xs sm:text-sm font-sans text-[#827e77] leading-relaxed">
                {activeMeta.evidence}
              </p>
            </div>

            {/* Dynamic Graph Synergy & Connected Nodes */}
            <div className="space-y-3 pt-2 border-t border-white/[0.06]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono text-[#827e77] uppercase tracking-wider">
                  <Layers className="w-3.5 h-3.5 text-[#c89b65]" />
                  <span>Stack Connections</span>
                </div>
                <span className="text-[10px] font-mono text-[#827e77]">Click node to inspect</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeMeta.relations.map((rel) => (
                  <button
                    key={rel}
                    onClick={() => setSelectedSkillName(rel)}
                    onMouseEnter={() => setCursorType('pointer')}
                    onMouseLeave={resetCursor}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono text-[#d4cfc5] bg-white/[0.04] hover:bg-[#c89b65] hover:text-[#070707] transition-colors border border-white/[0.06] cursor-pointer"
                  >
                    <span>{rel}</span>
                    <ArrowRight className="w-2.5 h-2.5 opacity-60" />
                  </button>
                ))}
              </div>
            </div>
            </motion.div>
            </AnimatePresence>

            {/* Live Status Footnote */}
            <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-[#827e77]">
              <span>VERIFIED PRODUCTION STACK</span>
              <span>100% DEPLOYED</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
