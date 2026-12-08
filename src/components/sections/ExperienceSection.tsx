import React, { useState } from 'react';
import { Briefcase, MapPin, ChevronRight } from 'lucide-react';
import { experienceData } from '../../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const currentItem = experienceData[activeTab];

  return (
    <section
      id="experience"
      className="relative py-32 sm:py-44 bg-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col items-start mb-16 space-y-3 border-b border-white/[0.08] pb-10">
          <span className="text-xs font-mono tracking-widest uppercase text-[#c89b65] block">
            Trajectory &amp; Career
          </span>
          <h2 className="font-editorial text-4xl sm:text-6xl font-bold tracking-tight text-[#f5f2eb]">
            EXPERIENCE
          </h2>
          <p className="font-editorial-serif italic text-base sm:text-lg text-[#827e77] max-w-xl">
            Engineering leadership, studio practice, and architectural milestones.
          </p>
        </div>

        {/* 2-Column Editorial Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column (4 Cols): Timeline Tabs */}
          <div className="lg:col-span-4 flex flex-col space-y-2">
            {experienceData.map((item, idx) => {
              const isSelected = activeTab === idx;
              return (
                <button
                  key={item.company}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-5 rounded border transition-all duration-300 cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#141414] border-white/[0.2] translate-x-1'
                      : 'bg-transparent border-white/[0.04] hover:border-white/[0.1]'
                  }`}
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#827e77] uppercase tracking-wider block">
                      {item.period}
                    </span>
                    <h3
                      className={`font-editorial text-lg font-bold transition-colors ${
                        isSelected ? 'text-[#f5f2eb]' : 'text-[#827e77]'
                      }`}
                    >
                      {item.company}
                    </h3>
                    <span className="text-xs font-sans text-[#827e77] block">
                      {item.role}
                    </span>
                  </div>

                  <ChevronRight
                    className={`w-4 h-4 transition-transform ${
                      isSelected ? 'text-[#c89b65] translate-x-0.5' : 'text-[#827e77]/40'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column (8 Cols): Experience Details */}
          <div className="lg:col-span-8 p-8 rounded bg-[#0e0e0e] border border-white/[0.08] space-y-8">
            <div className="border-b border-white/[0.06] pb-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
                <span className="text-[#f5f2eb] flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-[#c89b65]" />
                  <span>{currentItem.role}</span>
                </span>
                <span className="text-[#827e77] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#827e77]" />
                  <span>{currentItem.location}</span>
                </span>
              </div>
              <h3 className="font-editorial text-3xl font-bold text-[#f5f2eb]">
                {currentItem.company}
              </h3>
              <p className="text-sm font-sans text-[#d4cfc5] leading-relaxed">
                {currentItem.description}
              </p>
            </div>

            {/* Achievements */}
            <div className="space-y-3">
              <span className="text-xs font-mono text-[#827e77] uppercase tracking-wider block">
                Key Contributions
              </span>
              <ul className="space-y-2.5">
                {currentItem.achievements.map((ach, aIdx) => (
                  <li key={aIdx} className="flex items-start gap-3 text-xs sm:text-sm font-sans text-[#d4cfc5]">
                    <span className="text-[#c89b65] mt-0.5 text-xs">//</span>
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="pt-4 border-t border-white/[0.04]">
              <div className="flex flex-wrap gap-2 text-xs font-mono text-[#827e77]">
                {currentItem.technologies.map((t, tIdx) => (
                  <span key={t}>
                    {t}
                    {tIdx < currentItem.technologies.length - 1 && ' ·'}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
