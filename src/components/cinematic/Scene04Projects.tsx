import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useCursor } from '../../hooks/useCursor';
import { projectsData } from '../../data/portfolioData';
import type { Project } from '../../types/portfolio';
import { ProjectModal } from '../ui/ProjectModal';
import { LocalizedDepthCard } from '../ui/LocalizedDepthCard';
import { ArrowUpRight, ExternalLink, ArrowRight, Activity } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';

interface Scene04ProjectsProps {
  progress: number; // 0-1 local progress within this scene
  onViewProjectDetail?: (id: string) => void;
}

const clamp = (v: number, min = 0, max = 1): number => Math.max(min, Math.min(max, v));
const phase = (p: number, start: number, end: number): number => clamp((p - start) / (end - start));
const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

export const Scene04Projects: React.FC<Scene04ProjectsProps> = ({
  progress,
  onViewProjectDetail,
}) => {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const { setCursorType, resetCursor } = useCursor();

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Interactive Project Simulations
  // 1. GrowSpace
  const [moistureLevel, setMoistureLevel] = useState(64.2);
  const [valveOpen, setValveOpen] = useState(false);

  // 2. ORBIM Audio Synthesizer
  const [activeSynthNote, setActiveSynthNote] = useState<string | null>(null);
  const playSynth = (freq: number, note: string) => {
    setActiveSynthNote(note);
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.45);
      }
    } catch {
      // Audio fallback
    }
    setTimeout(() => setActiveSynthNote(null), 300);
  };

  // 3. Qifaya Bespoke Sizing
  const [heightCm, setHeightCm] = useState(175);

  // 4. BroAgent RAG query
  const [ragMode, setRagMode] = useState<'vector' | 'graph' | 'quiz'>('vector');

  // 5. PAMALI horror torch
  const [torchPos, setTorchPos] = useState({ x: 50, y: 50 });

  // 6. Lentera Sosmed: WebSocket stream
  const [lenteraOnlineUsers, setLenteraOnlineUsers] = useState(148);
  const [lenteraLastMessage, setLenteraLastMessage] = useState('New discussion posted in #engineering');

  // 7. Smart Gadget Hub: Benchmark comparison
  const [gadgetSpecTab, setGadgetSpecTab] = useState<'cpu' | 'battery' | 'camera'>('cpu');

  // 8. Koperasiku: Financial SHU simulator
  const [koperasiCapital, setKoperasiCapital] = useState(15000000);

  const p = clamp(progress);

  const totalProjects = projectsData.length;
  // Hold Project 01 during lateral entrance (0..0.08) and Project 08 during exit into Skills (0.92..1.0)
  const panProgress = phase(p, 0.08, 0.92);
  const barIn = smoothstep(0.0, 0.09, p);
  const barOut = smoothstep(0.92, 1.0, p);
  const barOpacity = reducedMotion ? 1 : barIn * (1 - barOut);
  const barTranslateY = reducedMotion ? 0 : (1 - barIn) * -100 - barOut * 100;

  const currentProjectIndex = Math.min(totalProjects - 1, Math.round(panProgress * (totalProjects - 1)));
  const translateXPercent = reducedMotion ? 0 : panProgress * ((totalProjects - 1) * 100);

  // Smoothly scroll window to the exact timeline offset for the clicked project
  // so quick-selection never locks or blocks subsequent scrolling.
  const scrollToProjectIndex = (idx: number) => {
    if (typeof window === 'undefined') return;
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (totalScroll <= 0) return;
    const targetPan = totalProjects > 1 ? idx / (totalProjects - 1) : 0;
    const targetLocalP = 0.08 + targetPan * (0.92 - 0.08);
    const targetGlobalP = 0.40 + targetLocalP * (0.72 - 0.40);
    window.scrollTo({
      top: targetGlobalP * totalScroll,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="projects"
      className="relative w-full h-dvh overflow-hidden select-none bg-[#070707] text-[#f5f2eb]"
    >
      {/* ── Top Floating Cinema Bar: Project Index & Category Stream (positioned below fixed Navbar) ── */}
      <div
        className="absolute top-[58px] sm:top-[64px] left-0 right-0 z-30 px-5 sm:px-10 md:pl-20 md:pr-12 lg:pl-28 lg:pr-16 py-2 sm:py-3 flex flex-col md:flex-row md:items-center justify-between gap-2 sm:gap-3 border-b border-white/[0.08] bg-[#070707]/95 will-change-transform"
        style={{
          opacity: barOpacity,
          transform: `translate3d(0, ${barTranslateY}%, 0)`,
        }}
      >
        <div className="flex items-center justify-between md:justify-start gap-2.5 sm:gap-3">
          <span className="font-mono text-[11px] sm:text-xs tracking-widest uppercase text-[#d4f522]">
            04 // {t('projects.label')}
          </span>
          <span className="text-white/20 hidden sm:inline">|</span>
          <span className="font-mono text-[11px] sm:text-xs text-[#827e77]">
            {String(currentProjectIndex + 1).padStart(2, '0')} / {String(totalProjects).padStart(2, '0')}
          </span>
        </div>

        {/* Dynamic Project Quick-Selector Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-0.5 md:pb-0 scrollbar-none">
          {projectsData.map((proj, idx) => {
            const isActive = idx === currentProjectIndex;
            return (
              <button
                key={proj.id}
                onClick={() => scrollToProjectIndex(idx)}
                className={`min-h-[32px] sm:min-h-[30px] flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-white/10 text-[#f5f2eb] border border-[#d4f522]/50 font-bold'
                    : 'bg-white/[0.03] text-[#827e77] hover:text-[#f5f2eb] border border-transparent'
                }`}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: proj.accentColor || '#d4f522' }}
                />
                <span>{proj.title}</span>
              </button>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-[#827e77] shrink-0">
          <span>DIGITAL COLLECTION</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#d4f522]" />
        </div>
      </div>

      {/* ── Continuous Horizontal Filmstrip of Projects ── */}
      <div
        className="flex h-full w-full will-change-transform"
        style={{
          transform: reducedMotion ? 'none' : `translate3d(-${translateXPercent}vw, 0, 0)`,
          width: `${totalProjects * 100}vw`,
        }}
      >
        {projectsData.map((project, idx) => {
          const indexFormatted = String(idx + 1).padStart(2, '0');
          const accent = project.accentColor || '#c89b65';

          return (
            <div
              key={project.id}
              className="w-screen h-full shrink-0 flex items-center justify-center pt-[136px] sm:pt-[134px] md:pt-[122px] pb-16 sm:pb-10 px-5 sm:px-10 md:pl-20 md:pr-12 lg:pl-28 lg:pr-16 relative overflow-hidden"
              style={{
                backgroundColor: idx % 2 === 0 ? '#070707' : '#0a0a0a',
              }}
            >
              {/* Giant Background Number Watermark */}
              <div className="absolute right-4 bottom-2 sm:right-12 sm:bottom-6 pointer-events-none font-editorial text-[26vw] font-black text-white/[0.03] select-none leading-none z-0">
                {indexFormatted}
              </div>

              {/* Diagonal Dynamic Accent Glow */}
              <div
                className="absolute inset-0 pointer-events-none opacity-20 z-0"
                style={{
                  backgroundImage: `radial-gradient(circle at 75% 40%, ${accent}22 0%, transparent 60%)`,
                }}
              />

              {/* Main Content Grid: Left Narrative + Right Live Simulator Frame */}
              <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-8 lg:gap-12 items-center my-auto">
                {/* Left 5 cols: Typographic Storytelling */}
                <div className="lg:col-span-5 flex flex-col space-y-2 sm:space-y-5">
                  {/* Category & Status Badges */}
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <span
                      className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest rounded border font-semibold"
                      style={{
                        borderColor: `${accent}40`,
                        color: accent,
                        backgroundColor: `${accent}10`,
                      }}
                    >
                      {project.category}
                    </span>
                    <span className="text-white/20 text-xs">/</span>
                    <span className="text-[11px] sm:text-xs font-mono text-[#827e77] uppercase tracking-wider">
                      {project.status}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <div className="space-y-1 sm:space-y-2">
                    <h2 className="font-editorial text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#f5f2eb]">
                      {project.title}
                    </h2>
                    <p className="font-editorial-serif italic text-sm sm:text-lg md:text-xl text-[#d4cfc5]">
                      "{project.tagline}"
                    </p>
                  </div>

                  {/* Short Description */}
                  <p className="text-xs sm:text-sm text-[#827e77] leading-relaxed line-clamp-2 sm:line-clamp-3">
                    {project.description}
                  </p>

                  {/* Production Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-0.5">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] font-mono rounded bg-white/[0.04] text-[#d4cfc5] border border-white/[0.06]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="px-2 py-0.5 sm:py-1 text-[10px] font-mono text-[#827e77]">
                        +{project.technologies.length - 5} MORE
                      </span>
                    )}
                  </div>

                  {/* Primary Gateway CTAs */}
                  <div className="flex flex-wrap items-center gap-3 pt-2 sm:pt-3">
                    <button
                      onClick={() => {
                        if (onViewProjectDetail) {
                          onViewProjectDetail(project.id);
                        } else {
                          setSelectedProject(project);
                        }
                      }}
                      onMouseEnter={() => setCursorType('pointer')}
                      onMouseLeave={resetCursor}
                      className="min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl bg-[#f5f2eb] text-[#070707] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#d4f522] transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <span>EXPLORE ARCHITECTURE</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-3 rounded-xl border border-white/20 bg-white/[0.04] text-[#f5f2eb] hover:bg-white/[0.08] transition-colors"
                        aria-label="GitHub Repository"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-3 rounded-xl border border-white/20 bg-white/[0.04] text-[#f5f2eb] hover:bg-white/[0.08] transition-colors"
                        aria-label="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right 7 cols: Interactive Localized Depth Card & Simulator */}
                <div className="lg:col-span-7">
                  <LocalizedDepthCard
                    accentColor={accent}
                    className="p-4 sm:p-6 lg:p-8 shadow-2xl"
                  >
                    {/* Header Bar */}
                    <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] text-xs font-mono">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-2 h-2 rounded-full animate-pulse"
                          style={{ backgroundColor: accent }}
                        />
                        <span className="uppercase text-[#f5f2eb] font-semibold">
                          {project.id.toUpperCase()} // TACTILE PROTOTYPE
                        </span>
                      </div>
                      <span className="text-[#827e77]">60 FPS RUNTIME</span>
                    </div>

                    {/* Interactive Showcase Bodies per Project */}
                    <div className="my-auto py-3 sm:py-6">
                      {/* 1. GROWSPACE: Live Sensor Valve */}
                      {project.id === 'growspace' && (
                        <div className="space-y-5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono text-[#827e77]">SOIL MOISTURE TELEMETRY</span>
                            <span className="font-editorial text-3xl font-extrabold text-[#00e89a]">
                              {moistureLevel.toFixed(1)}%
                            </span>
                          </div>
                          <div className="h-2 w-full bg-white/[0.06] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#00e89a] transition-all duration-300"
                              style={{ width: `${moistureLevel}%` }}
                            />
                          </div>
                          <div className="flex items-center justify-between pt-2">
                            <button
                              onClick={() => {
                                setValveOpen(!valveOpen);
                                setMoistureLevel(valveOpen ? 64.2 : 82.5);
                              }}
                              className={`px-4 py-2 rounded text-xs font-mono uppercase tracking-wider font-semibold cursor-pointer transition-colors ${
                                valveOpen
                                  ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                                  : 'bg-[#00e89a]/20 text-[#00e89a] border border-[#00e89a]/40'
                              }`}
                            >
                              {valveOpen ? 'CLOSE IRRIGATOR' : 'OPEN DRIP VALVE'}
                            </button>
                            <span className="text-xs font-mono text-[#827e77]">
                              MQTT: {valveOpen ? '1.8L/MIN FLOWING' : 'IDLE 0.0L/MIN'}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* 2. ORBIM: Interactive Synthesizer */}
                      {project.id === 'orbim' && (
                        <div className="space-y-4">
                          <p className="text-xs font-mono text-[#827e77]">
                            CLICK PADS TO SYNTHESIZE HARMONICS IN BROWSER AUDIO CONTEXT:
                          </p>
                          <div className="grid grid-cols-5 gap-2">
                            {[
                              { note: 'C4', freq: 261.63 },
                              { note: 'D4', freq: 293.66 },
                              { note: 'E4', freq: 329.63 },
                              { note: 'G4', freq: 392.0 },
                              { note: 'A4', freq: 440.0 },
                            ].map(({ note, freq }) => {
                              const isLit = activeSynthNote === note;
                              return (
                                <button
                                  key={note}
                                  onClick={() => playSynth(freq, note)}
                                  onMouseEnter={() => setCursorType('play', 'NOTE')}
                                  onMouseLeave={resetCursor}
                                  className={`p-3.5 sm:p-4 rounded border text-center transition-all cursor-pointer ${
                                    isLit
                                      ? 'bg-[#d4cfc5] text-[#070707] font-bold scale-95 border-[#d4cfc5]'
                                      : 'bg-white/[0.03] border-white/[0.08] text-[#f5f2eb] hover:border-[#d4cfc5]'
                                  }`}
                                >
                                  <span className="font-editorial text-lg block">{note}</span>
                                  <span className="text-[9px] font-mono opacity-50">{freq.toFixed(0)}Hz</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* 3. QIFAYA: Bespoke Tailoring Sizer */}
                      {project.id === 'qifaya' && (
                        <div className="space-y-4">
                          <div className="flex justify-between items-center text-xs font-mono">
                            <span className="text-[#827e77]">BODY HEIGHT INPUT:</span>
                            <span className="font-editorial text-2xl font-bold text-[#e2b17a]">{heightCm} cm</span>
                          </div>
                          <input
                            type="range"
                            min="150"
                            max="195"
                            value={heightCm}
                            onChange={(e) => setHeightCm(Number(e.target.value))}
                            className="w-full accent-[#e2b17a] cursor-pointer"
                          />
                          <div className="grid grid-cols-3 gap-2 pt-2 text-center text-xs font-mono border-t border-white/[0.08]">
                            <div className="p-2 bg-white/[0.02] rounded">
                              <span className="block text-[#827e77] text-[10px]">CHEST</span>
                              <span className="font-bold text-[#f5f2eb]">{Math.round(heightCm * 0.54)} cm</span>
                            </div>
                            <div className="p-2 bg-white/[0.02] rounded">
                              <span className="block text-[#827e77] text-[10px]">SLEEVE</span>
                              <span className="font-bold text-[#f5f2eb]">{Math.round(heightCm * 0.36)} cm</span>
                            </div>
                            <div className="p-2 bg-white/[0.02] rounded">
                              <span className="block text-[#827e77] text-[10px]">FIT CUT</span>
                              <span className="font-bold text-[#e2b17a]">
                                {heightCm > 180 ? 'XL SLIM' : heightCm > 170 ? 'L BESPOKE' : 'M CLASSIC'}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 4. BROAGENT: Vector RAG Query Simulator */}
                      {project.id === 'broagent' && (
                        <div className="space-y-4">
                          <div className="flex gap-2">
                            {(['vector', 'graph', 'quiz'] as const).map((mode) => (
                              <button
                                key={mode}
                                onClick={() => setRagMode(mode)}
                                className={`px-2.5 py-1 text-xs font-mono rounded cursor-pointer uppercase ${
                                  ragMode === mode
                                    ? 'bg-[#827e77] text-[#070707] font-bold'
                                    : 'bg-white/[0.04] text-[#827e77] hover:text-[#f5f2eb]'
                                }`}
                              >
                                {mode}
                              </button>
                            ))}
                          </div>
                          <div className="p-3.5 rounded bg-[#070707] border border-white/[0.08] font-mono text-xs text-[#827e77] space-y-1">
                            {ragMode === 'vector' && (
                              <>
                                <p className="text-[#38bdf8]">&gt; gemini.stream(embeddings, context=syllabus)</p>
                                <p className="text-[#f5f2eb]">Latency: 320ms first-token | Cosine: 0.942</p>
                              </>
                            )}
                            {ragMode === 'graph' && (
                              <>
                                <p className="text-[#38bdf8]">&gt; synthesize_topology(depth=3)</p>
                                <p className="text-[#f5f2eb]">Generated 18 concept nodes and 32 causal edges</p>
                              </>
                            )}
                            {ragMode === 'quiz' && (
                              <>
                                <p className="text-[#38bdf8]">&gt; adaptive_test_builder(difficulty=0.8)</p>
                                <p className="text-[#f5f2eb]">5 diagnostic problems calibrated to student knowledge</p>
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
                            setTorchPos({ x, y });
                          }}
                          className="relative h-44 rounded-lg bg-[#050505] border border-white/[0.08] p-5 overflow-hidden flex flex-col justify-between"
                        >
                          <div
                            className="absolute inset-0 pointer-events-none transition-all duration-75"
                            style={{
                              background: `radial-gradient(circle 130px at ${torchPos.x}% ${torchPos.y}%, rgba(184, 144, 111, 0.3) 0%, transparent 80%)`,
                            }}
                          />
                          <div className="flex justify-between items-center text-xs font-mono text-[#827e77]">
                            <span className="text-[#f5f2eb]">TORCH VOLUMETRIC CONE</span>
                            <span>HOVER TO ILLUMINATE</span>
                          </div>
                          <div>
                            <span className="font-editorial text-2xl font-bold text-[#f5f2eb] block">
                              ATMOSPHERIC 3D SOUND &amp; ENTITY AI
                            </span>
                            <span className="text-xs font-mono text-[#b8906f]">350K+ PLAYS ON ROBLOX</span>
                          </div>
                        </div>
                      )}

                      {/* 6. LENTERA SOSMED: Realtime WebSocket Gateway Stream */}
                      {project.id === 'lentera' && (
                        <div className="space-y-4">
                          <div className="flex justify-between items-center text-xs font-mono">
                            <span className="text-[#827e77]">WS CONNECTION GATEWAY:</span>
                            <span className="text-[#38bdf8] font-bold">ONLINE ({lenteraOnlineUsers} PEERS)</span>
                          </div>
                          <div className="p-3.5 rounded bg-[#070707] border border-white/[0.08] font-mono text-xs space-y-1.5">
                            <div className="flex items-center gap-2 text-[#38bdf8]">
                              <Activity className="w-3.5 h-3.5" />
                              <span>events.gateway.ts &gt; BROADCAST</span>
                            </div>
                            <p className="text-[#f5f2eb]">{lenteraLastMessage}</p>
                          </div>
                          <div className="flex items-center justify-between pt-1">
                            <button
                              onClick={() => {
                                setLenteraOnlineUsers((prev) => prev + 1);
                                setLenteraLastMessage(`Direct message ping received at ${new Date().toLocaleTimeString()}`);
                              }}
                              className="px-3 py-1.5 rounded text-xs font-mono bg-[#38bdf8]/20 text-[#38bdf8] border border-[#38bdf8]/40 hover:bg-[#38bdf8]/30 cursor-pointer"
                            >
                              + Emit Message Ping
                            </button>
                            <span className="text-xs font-mono text-[#827e77]">LATENCY: 42ms</span>
                          </div>
                        </div>
                      )}

                      {/* 7. SMART GADGET HUB: Specification Matrix */}
                      {project.id === 'smartgadget' && (
                        <div className="space-y-4">
                          <div className="flex gap-2">
                            {(['cpu', 'battery', 'camera'] as const).map((tab) => (
                              <button
                                key={tab}
                                onClick={() => setGadgetSpecTab(tab)}
                                className={`px-2.5 py-1 text-xs font-mono rounded cursor-pointer uppercase ${
                                  gadgetSpecTab === tab
                                    ? 'bg-[#a78bfa] text-[#070707] font-bold'
                                    : 'bg-white/[0.04] text-[#827e77] hover:text-[#f5f2eb]'
                                }`}
                              >
                                {tab}
                              </button>
                            ))}
                          </div>
                          <div className="p-3.5 rounded bg-[#070707] border border-white/[0.08] font-mono text-xs text-[#827e77] space-y-1.5">
                            {gadgetSpecTab === 'cpu' && (
                              <>
                                <p className="text-[#a78bfa]">&gt; SoC Normalization Index</p>
                                <p className="text-[#f5f2eb]">Dimensity 9400 vs Snapdragon 8 Elite: +18% IPC Efficiency</p>
                              </>
                            )}
                            {gadgetSpecTab === 'battery' && (
                              <>
                                <p className="text-[#a78bfa]">&gt; Discharge Curve Modeling</p>
                                <p className="text-[#f5f2eb]">6,000 mAh Silicon-Carbon: 14.8 hrs screen-on benchmark</p>
                              </>
                            )}
                            {gadgetSpecTab === 'camera' && (
                              <>
                                <p className="text-[#a78bfa]">&gt; Optical Sensor Evaluation</p>
                                <p className="text-[#f5f2eb]">1-inch Sony LYT-900 with dynamic 14 EV sensor range</p>
                              </>
                            )}
                          </div>
                        </div>
                      )}

                      {/* 8. KOPERASIKU: Double-Entry Ledger SHU Simulator */}
                      {project.id === 'koperasiku' && (
                        <div className="space-y-4">
                          <div className="flex justify-between items-center text-xs font-mono">
                            <span className="text-[#827e77]">MEMBER CAPITAL BALANCE:</span>
                            <button
                              onClick={() => setKoperasiCapital((prev) => (prev >= 30000000 ? 10000000 : prev + 5000000))}
                              className="font-editorial text-2xl font-bold text-[#34d399] hover:underline cursor-pointer"
                              title="Click to adjust member capital"
                            >
                              Rp {koperasiCapital.toLocaleString('id-ID')}
                            </button>
                          </div>
                          <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
                            <div className="p-2.5 rounded bg-white/[0.02] border border-white/[0.06]">
                              <span className="text-[#827e77] text-[10px] block">ESTIMATED SHU (8.5%)</span>
                              <span className="text-[#34d399] font-bold">
                                Rp {Math.round(koperasiCapital * 0.085).toLocaleString('id-ID')}
                              </span>
                            </div>
                            <div className="p-2.5 rounded bg-white/[0.02] border border-white/[0.06]">
                              <span className="text-[#827e77] text-[10px] block">AUDIT STATUS</span>
                              <span className="text-[#f5f2eb] font-bold">ATOMIC BALANCED</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Frame Footer Spec */}
                    <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-[#827e77]">
                      <span>VERIFIED PRODUCTION ARTIFACT</span>
                      <button
                        onClick={() => {
                          if (onViewProjectDetail) {
                            onViewProjectDetail(project.id);
                          } else {
                            setSelectedProject(project);
                          }
                        }}
                        onMouseEnter={() => setCursorType('pointer')}
                        onMouseLeave={resetCursor}
                        className="text-[#f5f2eb] hover:text-[#d4f522] transition-colors flex items-center gap-1 cursor-pointer font-bold"
                      >
                        <span>FULL SPECIFICATION &amp; MACHINE</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </LocalizedDepthCard>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Project Detail Modal Fallback */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};

export default Scene04Projects;
