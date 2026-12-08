import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useCursor } from '../../hooks/useCursor';

const currentYear = new Date().getFullYear();

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const { setCursorType, resetCursor } = useCursor();

  const scrollToTop = () => {
    resetCursor();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/[0.06] bg-[#070707] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono text-[#827e77]">
        {/* Left: Brand & Copyright */}
        <div className="flex items-center gap-4">
          <span className="font-editorial text-sm font-bold tracking-tight text-[#f5f2eb]">
            DILFU
          </span>
          <span>·</span>
          <span>© {currentYear} {t('footer.rights')}</span>
        </div>

        {/* Center: Location */}
        <div className="hidden md:flex items-center gap-2">
          <span>JAKARTA, INDONESIA [UTC+7]</span>
        </div>

        {/* Right: Back to Top */}
        <button
          onClick={scrollToTop}
          onMouseEnter={() => setCursorType('pointer')}
          onMouseLeave={resetCursor}
          className="flex items-center gap-2 text-[#827e77] hover:text-[#f5f2eb] transition-colors cursor-pointer group"
          aria-label="Scroll back to top"
        >
          <span>{t('footer.backToTop')}</span>
          <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform text-[#c89b65]" />
        </button>
      </div>
    </footer>
  );
};
