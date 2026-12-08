import { useState, useEffect } from 'react';
import { PersistentCanvas } from './three/scenes/PersistentCanvas';
import { Navbar } from './components/navigation/Navbar';
import { OrbitalNavigation } from './components/navigation/OrbitalNavigation';
import { CinematicPortfolio } from './components/cinematic/CinematicPortfolio';
import { CustomCursor } from './components/ui/CustomCursor';
import { ProjectDetailPage } from './components/project/ProjectDetailPage';
import { useScrollProgress } from './hooks/useScrollProgress';
import { useActiveSection } from './hooks/useActiveSection';
import { LanguageProvider } from './context/LanguageContext';
import { CursorProvider } from './context/CursorContext';
import { projectsData } from './data/portfolioData';

// Stable module-level constant for section navigation tracking
const SECTION_IDS = ['home', 'about', 'projects', 'skills', 'contact'];

function parseHashRoute(): { isDetail: boolean; projectId: string | null } {
  if (typeof window === 'undefined') return { isDetail: false, projectId: null };
  const hash = window.location.hash;
  const match = hash.match(/^#\/project\/([a-z0-9_-]+)/i);
  if (match) {
    const candidateId = match[1].toLowerCase();
    const exists = projectsData.some((p) => p.id === candidateId);
    if (exists) {
      return { isDetail: true, projectId: candidateId };
    }
  }
  return { isDetail: false, projectId: null };
}

function PortfolioApp() {
  const activeSection = useActiveSection(SECTION_IDS);
  const { progressRef, progressValue } = useScrollProgress();
  const [route, setRoute] = useState(() => parseHashRoute());

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenDetail = (projectId: string) => {
    window.location.hash = `#/project/${projectId}`;
  };

  const handleBackToTimeline = () => {
    window.location.hash = '#projects';
  };

  if (route.isDetail && route.projectId) {
    return (
      <div className="min-h-screen bg-[#070707] text-[#f5f2eb] selection:bg-[#d4f522] selection:text-[#070707] font-sans relative">
        <CustomCursor />
        <ProjectDetailPage
          projectId={route.projectId}
          onBack={handleBackToTimeline}
          onSelectProject={handleOpenDetail}
        />
      </div>
    );
  }

  const isCanvasOccluded =
    activeSection === 'projects' ||
    activeSection === 'skills' ||
    activeSection === 'contact';

  return (
    <div className="min-h-screen bg-[#070707] text-[#f5f2eb] selection:bg-[#d4f522] selection:text-[#070707] font-sans relative cursor-default">
      {/* 1. Global Custom Interactive Context Cursor */}
      <CustomCursor />

      {/* 2. Persistent 3D Canvas across the entire cinematic journey */}
      <PersistentCanvas progressRef={progressRef} paused={isCanvasOccluded} />

      {/* 3. Top Cinema Progress Line */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-white/[0.06] z-50 pointer-events-none">
        <div
          id="cinema-progress-bar"
          className="h-full w-full origin-left bg-gradient-to-r from-[#d4f522] via-[#2563eb] to-[#f54922] will-change-transform"
          style={{ transform: `scaleX(${Math.min(1, Math.max(0, progressValue))})` }}
        />
      </div>

      {/* 4. Global Minimal Top Header Status */}
      <Navbar />

      {/* 5. Primary Cinematic Orbital Radial Navigation System */}
      <OrbitalNavigation activeSection={activeSection} />

      {/* 6. Main Cinematic Scroll-Driven Experience */}
      <main className="relative z-10 w-full">
        <CinematicPortfolio onViewProjectDetail={handleOpenDetail} />
      </main>
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <CursorProvider>
        <PortfolioApp />
      </CursorProvider>
    </LanguageProvider>
  );
}

export default App;
