import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { useCursor } from '../../hooks/useCursor';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();
  const { setCursorType, resetCursor } = useCursor();

  const scrollToHome = () => {
    resetCursor();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // At scrollY <= 20, the viewport shows Scene 01 (warm cream #f5f0e8).
  // Use dark ink on the transparent light opening header; switch to light ink on the dark frosted bar once scrolled.
  const isLightHeader = !isScrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#070707]/90 backdrop-blur-md border-b border-white/[0.08] py-2.5 sm:py-3.5'
          : 'bg-transparent py-3.5 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-[1fr_auto] md:grid-cols-3 items-center gap-4">
        {/* Left: Minimal Editorial Wordmark & Geolocation */}
        <button
          type="button"
          onClick={scrollToHome}
          onMouseEnter={() => setCursorType('pointer')}
          onMouseLeave={resetCursor}
          className="justify-self-start min-h-[44px] sm:min-h-[40px] flex items-center gap-2.5 sm:gap-3 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c89b65] rounded-sm"
          aria-label="Dilfu Home"
        >
          <span
            className={`font-editorial text-lg sm:text-xl font-bold tracking-tight transition-colors whitespace-nowrap ${
              isLightHeader
                ? 'text-[#0a0a0a] group-hover:text-[#8b6232]'
                : 'text-[#f5f2eb] group-hover:text-[#c89b65]'
            }`}
          >
            DILFU
          </span>
          <span
            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
              isLightHeader ? 'bg-[#059669]' : 'bg-[#10b981]'
            }`}
          />
          <span
            className={`hidden sm:inline-block text-[10px] font-mono tracking-wider pl-2 border-l whitespace-nowrap transition-colors ${
              isLightHeader
                ? 'text-[#524e48] border-[#0a0a0a]/15'
                : 'text-[#a39e95] border-white/[0.14]'
            }`}
          >
            JAKARTA [UTC+7]
          </span>
        </button>

        {/* Center: Subtle Editorial System Status */}
        <div
          className={`hidden md:flex justify-self-center items-center gap-2 text-xs font-mono transition-colors ${
            isLightHeader ? 'text-[#524e48]' : 'text-[#a39e95]'
          }`}
        >
          <span className="text-[10px] tracking-widest uppercase whitespace-nowrap">
            ORBITAL NAVIGATOR ACTIVE
          </span>
        </div>

        {/* Right Actions: Availability & Language Toggle */}
        <div className="justify-self-end flex items-center gap-3 sm:gap-5">
          {/* Subtle Studio Availability Status with Emerald Pip */}
          <div
            className={`flex items-center gap-2 text-xs font-sans transition-colors whitespace-nowrap ${
              isLightHeader ? 'text-[#524e48]' : 'text-[#a39e95]'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full animate-pulse shrink-0 ${
                isLightHeader ? 'bg-[#059669]' : 'bg-[#10b981]'
              }`}
            />
            <span className="hidden sm:inline">{t('nav.available')}</span>
            <span
              className={`sm:hidden text-[10px] font-mono font-medium ${
                isLightHeader ? 'text-[#047857]' : 'text-[#34d399]'
              }`}
            >
              ONLINE
            </span>
          </div>

          {/* Minimal Language Switcher */}
          <button
            type="button"
            onClick={toggleLanguage}
            onMouseEnter={() => setCursorType('pointer')}
            onMouseLeave={resetCursor}
            className={`min-h-[44px] sm:min-h-[36px] inline-flex items-center justify-center text-xs font-mono tracking-wider transition-colors cursor-pointer py-1.5 px-3 rounded border whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c89b65] ${
              isLightHeader
                ? 'text-[#3a3733] hover:text-[#0a0a0a] border-[#0a0a0a]/20 hover:border-[#0a0a0a]/45 bg-[#0a0a0a]/[0.04] hover:bg-[#0a0a0a]/[0.08]'
                : 'text-[#d4cfc5] hover:text-[#f5f2eb] border-white/[0.15] hover:border-white/[0.3] bg-white/[0.04] hover:bg-white/[0.08]'
            }`}
            title="Toggle Language"
            aria-label={`Toggle language. Current: ${language}`}
          >
            {language === 'EN' ? 'EN / ID' : 'ID / EN'}
          </button>
        </div>
      </div>
    </header>
  );
};
