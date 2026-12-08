import React, { useState, useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import type { Project } from '../../types/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [modalTab, setModalTab] = useState<'overview' | 'architecture' | 'metrics'>('overview');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#070707]/90 backdrop-blur-md transition-opacity cursor-pointer"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Box */}
      <div className="relative w-full max-w-3xl bg-[#0e0e0e] border border-white/[0.1] rounded-xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-[#0a0a0a]">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c89b65]" />
            <span className="text-xs font-mono uppercase tracking-wider text-[#827e77]">
              {project.category}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-[#827e77] hover:text-[#f5f2eb] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex items-center gap-6 px-6 pt-4 border-b border-white/[0.06] bg-[#0e0e0e]">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'architecture', label: 'Architecture & Features' },
            { id: 'metrics', label: 'Verified Metrics' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setModalTab(tab.id as any)}
              className={`pb-3 text-xs font-mono transition-all border-b-2 cursor-pointer ${
                modalTab === tab.id
                  ? 'border-[#c89b65] text-[#f5f2eb] font-semibold'
                  : 'border-transparent text-[#827e77] hover:text-[#f5f2eb]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Title & Tagline */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-white/[0.08] text-[#827e77]">
                {project.status}
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#f5f2eb]">
              {project.title}
            </h2>
            <p className="font-editorial-serif italic text-base text-[#d4cfc5] mt-1">
              "{project.tagline}"
            </p>
          </div>

          {modalTab === 'overview' && (
            <div className="space-y-6">
              <div className="text-sm font-sans text-[#d4cfc5] leading-relaxed bg-[#141414] p-5 rounded border border-white/[0.04]">
                <p>{project.longDescription}</p>
              </div>

              <div>
                <span className="text-xs font-mono text-[#827e77] uppercase block mb-3">
                  Applied Technology Stack
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded text-xs font-mono bg-[#141414] border border-white/[0.06] text-[#d4cfc5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {modalTab === 'architecture' && (
            <div className="space-y-4">
              <span className="text-xs font-mono text-[#827e77] uppercase block">
                Key Architectural Deliverables
              </span>
              <ul className="space-y-2.5">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm font-sans text-[#d4cfc5]">
                    <span className="text-[#c89b65] mt-0.5 text-xs">//</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {modalTab === 'metrics' && (
            <div className="space-y-4">
              <span className="text-xs font-mono text-[#827e77] uppercase block">
                Production Performance &amp; Results
              </span>
              {project.metrics && project.metrics.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {project.metrics.map((metric, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded bg-[#141414] border border-white/[0.04] space-y-1"
                    >
                      <div className="font-editorial text-2xl font-bold text-[#f5f2eb]">
                        {metric.value}
                      </div>
                      <div className="text-xs font-mono text-[#827e77] uppercase">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs font-mono text-[#827e77]">Metrics documented in system repository.</p>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-white/[0.08] bg-[#0a0a0a]">
          <div className="flex items-center gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#f5f2eb] hover:text-[#c89b65] transition-colors"
              >
                <span>Live System</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#827e77] hover:text-[#f5f2eb] transition-colors"
              >
                <GithubIcon size={14} />
                <span>Source</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="text-xs font-mono text-[#827e77] hover:text-[#f5f2eb] transition-colors cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};
