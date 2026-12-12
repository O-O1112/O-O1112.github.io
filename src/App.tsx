import React from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { PortalProvider, usePortal } from './context/PortalContext';
import { DraftingProgressLine } from './components/drafting/DraftingChrome';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CommandPalette } from './components/search/CommandPalette';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { DocsPage } from './pages/DocsPage';
import { AboutPage } from './pages/AboutPage';

const PortalShell: React.FC = () => {
  const { route } = usePortal();

  return (
    <div className="drafting-paper-bg relative flex min-h-screen flex-col">
      <div className="drafting-grid-overlay" aria-hidden="true" />
      <Navbar />
      <DraftingProgressLine />

      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 pt-6 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={route.page}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          >
            {route.page === 'home' && <HomePage />}
            {route.page === 'projects' && <ProjectsPage />}
            {route.page === 'docs' && <DocsPage />}
            {route.page === 'about' && <AboutPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <CommandPalette />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <PortalProvider>
        <PortalShell />
      </PortalProvider>
    </MotionConfig>
  );
};

export default App;
