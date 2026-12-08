import React, { useEffect, useState, useMemo } from 'react';
import { ArrowLeft, ArrowUpRight, ExternalLink, Cpu, CheckCircle2, Layers, ShieldCheck, Zap, Activity, GitBranch } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { projectsData } from '../../data/portfolioData';
import { ProjectMachineIllustration } from './ProjectMachineIllustration';

interface ProjectDetailPageProps {
  projectId: string;
  onBack: () => void;
  onSelectProject: (id: string) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  projectId,
  onBack,
  onSelectProject,
}) => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'features' | 'process'>('architecture');

  const project = useMemo(() => {
    return projectsData.find((p) => p.id === projectId) || projectsData[0];
  }, [projectId]);

  const nextProject = useMemo(() => {
    const currentIndex = projectsData.findIndex((p) => p.id === project.id);
    const nextIndex = (currentIndex + 1) % projectsData.length;
    return projectsData[nextIndex];
  }, [project.id]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = `${project.title} — Digital Dimension Portfolio`;
    return () => {
      document.title = 'Digital Dimension — Creative Developer Portfolio';
    };
  }, [project]);

  const accent = project.accentColor || '#c89b65';

  return (
    <div className="min-h-screen bg-[#070707] text-[#f5f2eb] font-sans selection:bg-[#d4f522] selection:text-[#070707] relative pb-24">
      {/* ── Fixed Minimal Editorial Header ── */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#070707]/85 border-b border-white/[0.08] px-4 sm:px-12 py-3.5 sm:py-4 flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="min-h-[40px] group flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#827e77] hover:text-[#f5f2eb] transition-colors cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-[#d4f522]" />
          <span className="hidden sm:inline">PORTFOLIO TIMELINE</span>
          <span className="sm:hidden">TIMELINE</span>
        </button>

        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#827e77] truncate hidden sm:inline">
            {project.category}
          </span>
          <span className="text-white/20 hidden sm:inline">|</span>
          <span
            className="font-mono text-[10px] sm:text-[11px] px-2.5 py-0.5 rounded-full border border-white/10 uppercase shrink-0"
            style={{ color: accent, borderColor: `${accent}40` }}
          >
            {project.status}
          </span>
        </div>
      </header>

      {/* ── Main Editorial Article ── */}
      <main className="max-w-6xl mx-auto px-6 sm:px-12 pt-12 sm:pt-20 space-y-16 sm:space-y-24">
        {/* ── 1. Hero Overview Section ── */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#827e77]">
            <span style={{ color: accent }} className="font-bold">
              SYS // {project.id.toUpperCase()}
            </span>
            <span>/</span>
            <span>VERIFIED ARCHITECTURE</span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#f5f2eb] leading-none">
            {project.title}
          </h1>

          <p className="font-editorial-serif italic text-xl sm:text-2xl text-[#d4cfc5] max-w-3xl">
            "{project.tagline}"
          </p>

          <p className="text-base sm:text-lg text-[#827e77] leading-relaxed max-w-4xl">
            {project.longDescription || project.description}
          </p>

          {/* Quick Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#f5f2eb] text-[#070707] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#d4f522] transition-colors"
              >
                <span>Live Experience</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/20 bg-white/[0.04] text-[#f5f2eb] font-mono text-xs font-medium uppercase tracking-wider hover:border-white/40 hover:bg-white/[0.08] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>Source Code</span>
              </a>
            ) : (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/[0.08] bg-white/[0.02] text-[#827e77] font-mono text-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-[#34d399]" />
                <span>Verified Client Architecture (Confidential Codebase)</span>
              </div>
            )}
          </div>
        </section>

        {/* ── 2. Anatomy Bespoke Technical Machine / Isometric Visualization ── */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 text-xs font-mono text-[#827e77]">
            <div className="flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-[#d4f522]" />
              <span className="uppercase tracking-wider font-semibold text-[#f5f2eb]">
                ANATOMY SPECIFICATION // BESPOKE SYSTEM MACHINE
              </span>
            </div>
            <span className="text-[10px] hidden sm:inline-block">INTERACTIVE DIGITAL METAPHOR</span>
          </div>

          <div
            className="relative w-full rounded-2xl overflow-hidden border border-white/[0.12] bg-[#0c0c0c] shadow-2xl p-4 sm:p-8"
            style={{
              backgroundImage: `radial-gradient(circle at 50% 0%, ${accent}15 0%, transparent 70%)`,
            }}
          >
            <ProjectMachineIllustration project={project} />
          </div>
        </section>

        {/* ── 3. Verified Metrics Grid ── */}
        {project.metrics && project.metrics.length > 0 && (
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {project.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl border border-white/[0.08] bg-[#0b0b0b] flex flex-col justify-between space-y-3"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#827e77]">
                  {metric.label}
                </span>
                <span
                  className="font-editorial text-2xl sm:text-3xl font-bold tracking-tight"
                  style={{ color: accent }}
                >
                  {metric.value}
                </span>
              </div>
            ))}
          </section>
        )}

        {/* ── 4. Problem, Goals, and Role & Contributions ── */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Problem & Goals */}
          <div className="md:col-span-6 space-y-8">
            {project.problem && (
              <div className="p-6 sm:p-8 rounded-2xl border border-white/[0.08] bg-[#0c0c0c] space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#d4f522] uppercase tracking-wider">
                  <Activity className="w-4 h-4" />
                  <span>01 // The Problem & Motivation</span>
                </div>
                <h3 className="font-editorial text-2xl font-bold text-[#f5f2eb]">
                  Why this system was needed.
                </h3>
                <p className="text-sm sm:text-base text-[#827e77] leading-relaxed">
                  {project.problem}
                </p>
              </div>
            )}

            {project.goals && project.goals.length > 0 && (
              <div className="p-6 sm:p-8 rounded-2xl border border-white/[0.08] bg-[#0c0c0c] space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#d4f522] uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>02 // Project Goals & Execution Targets</span>
                </div>
                <h3 className="font-editorial text-2xl font-bold text-[#f5f2eb]">
                  Target milestones achieved.
                </h3>
                <ul className="space-y-3 pt-2">
                  {project.goals.map((goal, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#d4cfc5]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d4f522] mt-2 shrink-0" />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Column: Role & Key Contributions */}
          <div className="md:col-span-6 space-y-8">
            <div className="p-6 sm:p-8 rounded-2xl border border-white/[0.08] bg-[#0c0c0c] space-y-6">
              <div className="flex items-center gap-2 text-xs font-mono text-[#c89b65] uppercase tracking-wider">
                <Cpu className="w-4 h-4" />
                <span>03 // Role & Concrete Contributions</span>
              </div>
              <div>
                <span className="text-xs font-mono text-[#827e77] uppercase block mb-1">Assigned Role</span>
                <h3 className="font-editorial text-2xl font-bold text-[#f5f2eb]">
                  {project.role || 'Senior Full-Stack & Creative Technologist'}
                </h3>
              </div>

              {project.keyContributions && (
                <div className="space-y-3 pt-2">
                  <span className="text-xs font-mono text-[#827e77] uppercase block">Key Engineering Deliverables</span>
                  <div className="space-y-3">
                    {project.keyContributions.map((contrib, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl border border-white/[0.06] bg-[#080808] text-sm text-[#d4cfc5] leading-relaxed"
                      >
                        {contrib}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Architecture Summary Callout */}
            {project.architectureSummary && (
              <div className="p-6 rounded-2xl border border-white/[0.08] bg-[#090909] space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-mono text-[#827e77] uppercase">
                  <GitBranch className="w-3.5 h-3.5 text-[#38bdf8]" />
                  <span>Architecture Topology</span>
                </div>
                <p className="text-xs font-mono text-[#d4cfc5] leading-relaxed">
                  {project.architectureSummary}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* ── 5. Technologies Used ── */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 text-xs font-mono text-[#827e77]">
            <div className="flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-[#d4f522]" />
              <span className="uppercase tracking-wider font-semibold text-[#f5f2eb]">
                04 // PRODUCTION TECH STACK
              </span>
            </div>
            <span>{project.technologies.length} TECHNOLOGIES</span>
          </div>

          <div className="flex flex-wrap gap-3">
            {project.technologies.map((tech) => (
              <div
                key={tech}
                className="px-4 py-2 rounded-xl border border-white/[0.1] bg-[#0c0c0c] hover:border-white/30 text-xs font-mono text-[#f5f2eb] flex items-center gap-2 transition-all"
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accent }} />
                <span>{tech}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── 6. Features & Development Process Tabs ── */}
        <section className="p-6 sm:p-10 rounded-2xl border border-white/[0.08] bg-[#0c0c0c] space-y-8">
          <div className="flex items-center gap-4 sm:gap-6 border-b border-white/[0.08] pb-4 overflow-x-auto scrollbar-none">
            <button
              onClick={() => setActiveTab('architecture')}
              className={`text-xs font-mono uppercase tracking-wider pb-1 transition-colors cursor-pointer border-b-2 ${
                activeTab === 'architecture'
                  ? 'border-[#d4f522] text-[#f5f2eb] font-bold'
                  : 'border-transparent text-[#827e77] hover:text-[#f5f2eb]'
              }`}
            >
              Core Features ({project.features.length})
            </button>
            {project.developmentProcess && (
              <button
                onClick={() => setActiveTab('process')}
                className={`text-xs font-mono uppercase tracking-wider pb-1 transition-colors cursor-pointer border-b-2 ${
                  activeTab === 'process'
                    ? 'border-[#d4f522] text-[#f5f2eb] font-bold'
                    : 'border-transparent text-[#827e77] hover:text-[#f5f2eb]'
                }`}
              >
                Development Process
              </button>
            )}
          </div>

          {activeTab === 'architecture' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-white/[0.06] bg-[#080808] flex items-start gap-3"
                >
                  <span
                    className="font-mono text-xs font-bold px-2 py-0.5 rounded border border-white/10 shrink-0"
                    style={{ color: accent }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="text-sm text-[#d4cfc5] leading-relaxed">{feat}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'process' && project.developmentProcess && (
            <div className="space-y-4">
              {project.developmentProcess.map((step, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl border border-white/[0.06] bg-[#080808] flex items-start gap-4"
                >
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-white/[0.06] text-[#d4f522] shrink-0">
                    STAGE {idx + 1}
                  </span>
                  <p className="text-sm text-[#d4cfc5] leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ── 7. Next Project Footer Navigation ── */}
        <section className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-6">
          <button
            onClick={onBack}
            className="w-full sm:w-auto px-6 py-3 rounded-xl border border-white/20 bg-white/[0.04] text-xs font-mono uppercase tracking-wider hover:bg-white/[0.08] transition-colors cursor-pointer"
          >
            ← Back to All Projects
          </button>

          <button
            onClick={() => onSelectProject(nextProject.id)}
            className="w-full sm:w-auto group flex items-center justify-between sm:justify-end gap-4 p-4 sm:p-5 rounded-xl border border-white/[0.1] bg-[#0c0c0c] hover:border-white/30 transition-all cursor-pointer"
          >
            <div className="text-left">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#827e77] block">
                Next Project Showcase
              </span>
              <span className="font-editorial text-lg font-bold text-[#f5f2eb]">
                {nextProject.title}
              </span>
            </div>
            <ArrowUpRight className="w-5 h-5 text-[#d4f522] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </section>
      </main>
    </div>
  );
};
