import { useState, useEffect } from 'react';
import { PageId } from './types';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import CursorGlow from './components/CursorGlow';
import CommandPalette from './components/CommandPalette';
import CVModal from './components/CVModal';
import SEOModal from './components/SEOModal';

// Views
import HomeView from './views/HomeView';
import AboutView from './views/AboutView';
import ProjectsView from './views/ProjectsView';
import ResearchView from './views/ResearchView';
import ExperienceView from './views/ExperienceView';
import SkillsView from './views/SkillsView';
import AchievementsView from './views/AchievementsView';
import ArticlesView from './views/ArticlesView';
import ContactView from './views/ContactView';

import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [seoModalOpen, setSeoModalOpen] = useState(false);

  // Scroll to top on page change
  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#FFFFFF] font-sans relative selection:bg-[#2563EB]/30 selection:text-white overflow-x-hidden">
      {/* Sleek Interface Background Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-dot-grid" />
      <div className="fixed top-[-20%] left-[10%] w-[600px] h-[600px] bg-[#2563EB]/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-[-20%] right-[10%] w-[500px] h-[500px] bg-[#7C3AED]/10 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Top Scroll Indicator */}
      <ScrollProgress />

      {/* Reactive Desktop Cursor Glow Effect */}
      <CursorGlow />

      {/* Sticky Glass Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenCVModal={() => setCvModalOpen(true)}
      />

      {/* Main Page Content Area */}
      <main className="pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {currentPage === 'home' && (
              <HomeView
                onNavigate={handleNavigate}
                onOpenCVModal={() => setCvModalOpen(true)}
              />
            )}
            {currentPage === 'about' && <AboutView />}
            {currentPage === 'projects' && <ProjectsView />}
            {currentPage === 'research' && <ResearchView />}
            {currentPage === 'experience' && <ExperienceView />}
            {currentPage === 'skills' && <SkillsView />}
            {currentPage === 'achievements' && <AchievementsView />}
            {currentPage === 'articles' && <ArticlesView />}
            {currentPage === 'contact' && <ContactView />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenSEOModal={() => setSeoModalOpen(true)}
      />

      {/* Command Palette (⌘K) Modal */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigate={handleNavigate}
        onOpenCVModal={() => setCvModalOpen(true)}
      />

      {/* Executive CV Modal */}
      <CVModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
      />

      {/* SEO & Sitemap Inspector Modal */}
      <SEOModal
        isOpen={seoModalOpen}
        onClose={() => setSeoModalOpen(false)}
      />
    </div>
  );
}
