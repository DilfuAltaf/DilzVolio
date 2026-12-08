import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Activity, Search, Volume2 } from 'lucide-react';
import { projectsData } from '../../data/portfolioData';
import type { Project } from '../../types/portfolio';
import { ProjectModal } from '../ui/ProjectModal';
import { ProjectPreview } from '../ui/ProjectPreview';
import { GithubIcon } from '../ui/BrandIcons';
import { Reveal } from '../interaction/Reveal';
import { useLanguage } from '../../hooks/useLanguage';
import { useCursor } from '../../hooks/useCursor';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const { t } = useLanguage();
  const { setCursorType, resetCursor } = useCursor();
  const reducedMotion = useReducedMotion();

  const motionDuration = reducedMotion ? 0 : 0.45;

  // Project-Specific Interactive States
  // 1. GrowSpace: Telemetry Valve Simulation
  const [growspaceSensor, setGrowspaceSensor] = useState<'moisture' | 'temp' | 'valve'>('moisture');
  const [valveActive, setValveActive] = useState(false);

  // 2. ORBIM: Web Audio Synthesizer Keys
  const [activeNote, setActiveNote] = useState<string | null>(null);

  // 3. Qifaya: Interactive Tailoring Sizing Slider
  const [heightVal, setHeightVal] = useState<number>(172);

  // 4. BroAgent: Semantic RAG Query Chip
  const [ragQuery, setRagQuery] = useState<'vector' | 'graph' | 'quiz'>('vector');

  // 5. PAMALI: Flashlight coordinates
  const [pamaliLight, setPamaliLight] = useState({ x: 50, y: 50 });

  const categories = ['All', 'Full-Stack', 'Web Audio & 3D', 'E-Commerce', 'AI & EdTech', 'Game Dev'];

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  // Web Audio Tone Generator for ORBIM
  const playSynthTone = (freq: number, noteName: string) => {
    setActiveNote(noteName);
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.5);

      setTimeout(() => setActiveNote(null), 300);
    } catch {
      setTimeout(() => setActiveNote(null), 300);
    }
  };

  const synthNotes = [
    { note: 'C4', freq: 261.63 },
    { note: 'D4', freq: 293.66 },
    { note: 'E4', freq: 329.63 },
    { note: 'G4', freq: 392.0 },
    { note: 'A4', freq: 440.0 },
  ];

  return (
    <section
      id="projects"
      className="relative py-32 sm:py-44 bg-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Editorial Section Header */}
        <Reveal mode="up">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 border-b border-white/[0.08] pb-10">
          <div className="space-y-3">
            <span className="text-xs font-mono tracking-widest uppercase text-[#c89b65] block">
              02 / {t('projects.label')}
            </span>
            <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#f5f2eb]">
              {t('projects.title')}
            </h2>
            <p className="font-editorial-serif italic text-base sm:text-lg text-[#827e77] max-w-xl">
              {t('projects.subtitle')}
            </p>
          </div>

          {/* Minimalist Filter Tabs */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                onMouseEnter={() => setCursorType('pointer')}
                onMouseLeave={resetCursor}
                className={`transition-colors cursor-pointer pb-1 ${
                  selectedCategory === cat
                    ? 'text-[#f5f2eb] font-semibold border-b border-[#c89b65]'
                    : 'text-[#827e77] hover:text-[#f5f2eb]'
                }`}
              >
                {cat === 'All' ? t('projects.all') : cat}
              </button>
            ))}
          </div>
        </div>
        </Reveal>

        {/* Cursor-following editorial preview (hover reveal layer) */}
        <ProjectPreview activeId={previewId} />

        {/* Unique Project Layouts with Living Interactive Components */}
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredProjects.map((project, idx) => {
            const indexStr = `0${idx + 1}`;
            const isEven = idx % 2 === 0;

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: motionDuration, ease: [0.16, 1, 0.3, 1] }}
                className="group relative"
              >
                {/* Asymmetrical 12-Column Grid */}
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
                    isEven ? '' : 'lg:grid-flow-dense'
                  }`}
                >
                  {/* Text & Narrative Column */}
                  <div
                    className={`lg:col-span-5 space-y-6 ${
                      isEven ? '' : 'lg:col-start-8'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm text-[#c89b65]">/{indexStr}</span>
                      <span className="text-xs font-mono tracking-wider uppercase text-[#827e77]">
                        {project.category}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3
                        onClick={() => {
                          setSelectedProject(project);
                          setPreviewId(null);
                        }}
                        onMouseEnter={() => {
                          setCursorType('project', 'VIEW');
                          setPreviewId(project.id);
                        }}
                        onMouseLeave={() => {
                          resetCursor();
                          setPreviewId(null);
                        }}
                        className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight text-[#f5f2eb] group-hover:text-[#c89b65] transition-colors cursor-pointer"
                      >
                        {project.title}
                      </h3>
                      <p className="font-editorial-serif italic text-base sm:text-lg text-[#d4cfc5]">
                        "{project.tagline}"
                      </p>
                    </div>

                    <p className="text-sm font-sans text-[#827e77] leading-relaxed max-w-lg font-light">
                      {project.description}
                    </p>

                    {/* Minimal Metrics */}
                    {project.metrics && project.metrics.length > 0 && (
                      <div className="flex flex-wrap gap-6 pt-2 border-t border-white/[0.06]">
                        {project.metrics.map((m, mIdx) => (
                          <div key={mIdx} className="space-y-0.5">
                            <span className="font-editorial text-base sm:text-lg font-bold text-[#f5f2eb]">
                              {m.value}
                            </span>
                            <p className="text-[10px] font-mono text-[#827e77] uppercase tracking-wider">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 pt-2 text-xs font-mono text-[#827e77]">
                      {project.technologies.map((tech, tIdx) => (
                        <span key={tech}>
                          {tech}
                          {tIdx < project.technologies.length - 1 && ' ·'}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex items-center gap-6 pt-4 text-xs font-mono">
                      <button
                        onClick={() => setSelectedProject(project)}
                        onMouseEnter={() => setCursorType('pointer')}
                        onMouseLeave={resetCursor}
                        className="text-[#f5f2eb] hover:text-[#c89b65] transition-colors flex items-center gap-1.5 cursor-pointer border-b border-white/[0.2] pb-0.5 hover:border-[#c89b65]"
                      >
                        <span>{t('projects.view')}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onMouseEnter={() => setCursorType('pointer')}
                          onMouseLeave={resetCursor}
                          className="text-[#827e77] hover:text-[#f5f2eb] transition-colors flex items-center gap-1.5"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>{t('projects.live')}</span>
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onMouseEnter={() => setCursorType('pointer')}
                          onMouseLeave={resetCursor}
                          className="text-[#827e77] hover:text-[#f5f2eb] transition-colors"
                          aria-label={`View source code for ${project.title}`}
                        >
                          <GithubIcon size={16} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Project-Specific Live Interactive Composition Frame */}
                  <div
                    className={`lg:col-span-7 ${
                      isEven ? '' : 'lg:col-start-1'
                    }`}
                  >
                    <div className="group/frame relative rounded-lg bg-[#0e0e0e] border border-white/[0.08] hover:border-white/[0.2] p-8 sm:p-12 overflow-hidden transition-all duration-500 min-h-[340px] sm:min-h-[400px] flex flex-col justify-between">
                      {/* 1. GROOWSPACE: Real-time Interactive Sensor Simulator */}
                      {project.id === 'growspace' && (
                        <div className="space-y-6">
                          <div className="flex items-center justify-between text-xs font-mono text-[#827e77] border-b border-white/[0.06] pb-4">
                            <span className="text-[#f5f2eb] flex items-center gap-2">
                              <Activity className="w-3.5 h-3.5 text-[#c89b65]" />
                              <span>LIVE TELEMETRY STREAM</span>
                            </span>
                            <span className="text-[#c89b65]">SUPABASE BAAS</span>
                          </div>

                          {/* Sensor Mode Switcher */}
                          <div className="flex gap-2">
                            {(['moisture', 'temp', 'valve'] as const).map((tab) => (
                              <button
                                key={tab}
                                onClick={() => setGrowspaceSensor(tab)}
                                className={`px-3 py-1 text-xs font-mono rounded transition-colors cursor-pointer ${
                                  growspaceSensor === tab
                                    ? 'bg-[#c89b65] text-[#070707] font-semibold'
                                    : 'bg-[#181818] text-[#827e77] hover:text-[#f5f2eb]'
                                }`}
                              >
                                {tab === 'moisture' ? 'Moisture' : tab === 'temp' ? 'Temperature' : 'Valve Trigger'}
                              </button>
                            ))}
                          </div>

                          {/* Interactive Display Area */}
                          <div className="p-5 rounded bg-[#141414] border border-white/[0.04] space-y-4">
                            {growspaceSensor === 'moisture' && (
                              <div className="space-y-2">
                                <div className="flex justify-between items-end">
                                  <span className="text-xs font-mono text-[#827e77]">SOIL MOISTURE VOLUMETRIC</span>
                                  <span className="font-editorial text-3xl font-bold text-[#f5f2eb]">64.2%</span>
                                </div>
                                <div className="h-1.5 bg-[#1f1f1f] rounded-full overflow-hidden">
                                  <div className="h-full bg-[#c89b65] w-[64.2%] transition-all duration-500" />
                                </div>
                                <p className="text-xs font-sans text-[#827e77]">Optimal saturation maintained across 120 sensor nodes.</p>
                              </div>
                            )}

                            {growspaceSensor === 'temp' && (
                              <div className="space-y-2">
                                <div className="flex justify-between items-end">
                                  <span className="text-xs font-mono text-[#827e77]">AMBIENT TEMPERATURE</span>
                                  <span className="font-editorial text-3xl font-bold text-[#f5f2eb]">24.8°C</span>
                                </div>
                                <div className="h-1.5 bg-[#1f1f1f] rounded-full overflow-hidden">
                                  <div className="h-full bg-[#d4cfc5] w-[50%] transition-all duration-500" />
                                </div>
                                <p className="text-xs font-sans text-[#827e77]">Sub-150ms MQTT broker relay latency.</p>
                              </div>
                            )}

                            {growspaceSensor === 'valve' && (
                              <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                  <span className="text-xs font-mono text-[#827e77]">MICRO-DRIP IRRIGATION VALVE</span>
                                  <p className="text-xs font-sans text-[#f5f2eb]">
                                    Status: {valveActive ? 'Active Flowing (1.2 L/min)' : 'Standby Closed'}
                                  </p>
                                </div>
                                <button
                                  onClick={() => setValveActive(!valveActive)}
                                  className={`px-3 py-1.5 text-xs font-mono rounded cursor-pointer transition-colors ${
                                    valveActive ? 'bg-red-500/20 text-red-300 border border-red-500/40' : 'bg-[#c89b65]/20 text-[#c89b65] border border-[#c89b65]/40'
                                  }`}
                                >
                                  {valveActive ? 'Stop Flow' : 'Trigger Valve'}
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* 2. ORBIM: Interactive Web Audio Synthesizer */}
                      {project.id === 'orbim' && (
                        <div className="space-y-6">
                          <div className="flex items-center justify-between text-xs font-mono text-[#827e77] border-b border-white/[0.06] pb-4">
                            <span className="text-[#f5f2eb] flex items-center gap-2">
                              <Volume2 className="w-3.5 h-3.5 text-[#c89b65]" />
                              <span>INTERACTIVE 3D WEB AUDIO SYNTH</span>
                            </span>
                            <span className="text-[#c89b65]">CLICK TO PLAY</span>
                          </div>

                          <p className="text-xs font-sans text-[#827e77]">
                            Test the real Web Audio API engine. Click or tap notes below to synthesize audio harmonics:
                          </p>

                          {/* Playable Key Pads */}
                          <div className="grid grid-cols-5 gap-2">
                            {synthNotes.map(({ note, freq }) => {
                              const isPlaying = activeNote === note;
                              return (
                                <button
                                  key={note}
                                  onClick={() => playSynthTone(freq, note)}
                                  onMouseEnter={() => setCursorType('play', 'PLAY')}
                                  onMouseLeave={resetCursor}
                                  className={`p-4 rounded border text-center transition-all cursor-pointer ${
                                    isPlaying
                                      ? 'bg-[#c89b65] text-[#070707] font-bold scale-95 border-[#c89b65]'
                                      : 'bg-[#141414] border-white/[0.06] text-[#f5f2eb] hover:border-[#c89b65]'
                                  }`}
                                >
                                  <span className="font-editorial text-lg block">{note}</span>
                                  <span className="text-[9px] font-mono opacity-60">{freq.toFixed(0)}Hz</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* 3. QIFAYA: Interactive Bespoke Tailoring Sizing Slider */}
                      {project.id === 'qifaya' && (
                        <div className="space-y-6">
                          <div className="flex items-center justify-between text-xs font-mono text-[#827e77] border-b border-white/[0.06] pb-4">
                            <span className="text-[#f5f2eb]">BESPOKE SIZING ALGORITHM</span>
                            <span className="text-[#c89b65]">INTERACTIVE</span>
                          </div>

                          <div className="p-5 rounded bg-[#141414] border border-white/[0.04] space-y-4">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-mono text-[#827e77]">INPUT HEIGHT PARAMETER:</span>
                              <span className="font-editorial text-2xl font-bold text-[#f5f2eb]">{heightVal} cm</span>
                            </div>

                            <input
                              type="range"
                              min="150"
                              max="195"
                              value={heightVal}
                              onChange={(e) => setHeightVal(Number(e.target.value))}
                              className="w-full accent-[#c89b65] cursor-pointer"
                            />

                            <div className="grid grid-cols-3 gap-3 pt-2 text-xs font-mono text-[#827e77] border-t border-white/[0.04]">
                              <div>
                                <span className="block opacity-60">CHEST</span>
                                <span className="text-[#f5f2eb] font-semibold">{Math.round(heightVal * 0.54)} cm</span>
                              </div>
                              <div>
                                <span className="block opacity-60">SLEEVE</span>
                                <span className="text-[#f5f2eb] font-semibold">{Math.round(heightVal * 0.36)} cm</span>
                              </div>
                              <div>
                                <span className="block opacity-60">RECOMMENDED</span>
                                <span className="text-[#c89b65] font-semibold">
                                  {heightVal > 182 ? 'XL Slim' : heightVal > 172 ? 'L Tailored' : 'M Classic'}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 4. BROAGENT: Interactive Semantic RAG Retrieval */}
                      {project.id === 'broagent' && (
                        <div className="space-y-6">
                          <div className="flex items-center justify-between text-xs font-mono text-[#827e77] border-b border-white/[0.06] pb-4">
                            <span className="text-[#f5f2eb] flex items-center gap-2">
                              <Search className="w-3.5 h-3.5 text-[#c89b65]" />
                              <span>CHROMADB SEMANTIC RETRIEVAL</span>
                            </span>
                            <span className="text-[#c89b65]">RAG ENGINE</span>
                          </div>

                          <div className="flex gap-2">
                            {(['vector', 'graph', 'quiz'] as const).map((chip) => (
                              <button
                                key={chip}
                                onClick={() => setRagQuery(chip)}
                                className={`px-2.5 py-1 text-xs font-mono rounded cursor-pointer transition-colors ${
                                  ragQuery === chip
                                    ? 'bg-[#c89b65] text-[#070707] font-semibold'
                                    : 'bg-[#181818] text-[#827e77] hover:text-[#f5f2eb]'
                                }`}
                              >
                                {chip === 'vector' ? 'Vector Chunks' : chip === 'graph' ? 'Concept Graph' : 'Adaptive Quiz'}
                              </button>
                            ))}
                          </div>

                          <div className="p-4 rounded bg-[#141414] border border-white/[0.04] space-y-2 text-xs font-mono text-[#827e77]">
                            {ragQuery === 'vector' && (
                              <>
                                <p className="text-[#f5f2eb]">$ query_rag --cosine "dijkstra graph shortest path"</p>
                                <p>Found 4 matching text embeddings (latency: 850ms, similarity: 0.942).</p>
                              </>
                            )}
                            {ragQuery === 'graph' && (
                              <>
                                <p className="text-[#f5f2eb]">$ build_graph --nodes 18 --edges 32</p>
                                <p>Synthesized visual topology of interdependent syllabus concepts.</p>
                              </>
                            )}
                            {ragQuery === 'quiz' && (
                              <>
                                <p className="text-[#f5f2eb]">$ generate_quiz --difficulty "adaptive_advanced"</p>
                                <p>Constructed 5 multiple-choice questions with step-by-step verification.</p>
                              </>
                            )}
                          </div>
                        </div>
                      )}

                      {/* 5. PAMALI: Interactive Flashlight Beam */}
                      {project.id === 'pamali' && (
                        <div
                          onMouseMove={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect();
                            const x = ((e.clientX - rect.left) / rect.width) * 100;
                            const y = ((e.clientY - rect.top) / rect.height) * 100;
                            setPamaliLight({ x, y });
                          }}
                          className="relative h-48 rounded bg-[#070707] border border-white/[0.06] p-6 overflow-hidden flex flex-col justify-between"
                        >
                          {/* Flashlight Beam Radial Mask */}
                          <div
                            className="absolute inset-0 pointer-events-none transition-all duration-75"
                            style={{
                              background: `radial-gradient(circle 120px at ${pamaliLight.x}% ${pamaliLight.y}%, rgba(200, 155, 101, 0.22) 0%, transparent 80%)`,
                            }}
                          />

                          <div className="flex items-center justify-between text-xs font-mono text-[#827e77]">
                            <span className="text-[#f5f2eb]">FLASHLIGHT ATMOSPHERE</span>
                            <span>MOVE CURSOR TO REVEAL</span>
                          </div>

                          <div className="space-y-1">
                            <span className="font-editorial text-2xl text-[#f5f2eb] block">ROBLOX ENGINE 3D</span>
                            <p className="text-xs font-sans text-[#827e77]">
                              Binaural spatial 3D audio, procedural entity AI, 350k+ plays.
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Bottom Minimalist Frame Action */}
                      <div className="pt-6 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-mono text-[#827e77]">
                        <span>{t('projects.specFrame')}</span>
                        <button
                          onClick={() => setSelectedProject(project)}
                          onMouseEnter={() => setCursorType('pointer')}
                          onMouseLeave={resetCursor}
                          className="group-hover/frame:text-[#f5f2eb] transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <span>{t('projects.inspectArtifact')}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};
