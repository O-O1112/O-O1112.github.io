import React from 'react';
import { motion } from 'motion/react';
import { Contrast, Globe, Search } from 'lucide-react';
import { PageRoute, usePortal } from '../../context/PortalContext';

const NAV_ITEMS: { id: PageRoute; key: 'home' | 'projects' | 'docs' | 'about' }[] = [
  { id: 'home', key: 'home' },
  { id: 'projects', key: 'projects' },
  { id: 'docs', key: 'docs' },
  { id: 'about', key: 'about' },
];

export const Navbar: React.FC = () => {
  const {
    t,
    locale,
    toggleLocale,
    theme,
    toggleTheme,
    route,
    navigate,
    setSearchOpen,
  } = usePortal();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--paper-line)] bg-[var(--paper-bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-[60px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Clean Brand Mark */}
        <motion.button
          type="button"
          onClick={() => navigate('home')}
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.96 }}
          className="flex items-center gap-2.5 text-left"
        >
          <img
            src="/avatar.png"
            alt="O-O1112"
            className="h-8 w-8 rounded-[10px] border border-[var(--paper-line-strong)] bg-white object-cover"
          />
          <span className="hidden font-bold tracking-tight text-[var(--paper-ink)] sm:inline">
            O-O1112
          </span>
        </motion.button>

        {/* Elastic Shared-Layout Pill Navigation */}
        <nav
          aria-label="Primary"
          className="flex items-center gap-1 rounded-full border border-[var(--paper-line)] bg-[var(--paper-surface)] p-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = route.page === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`relative rounded-full px-3.5 py-1 text-xs font-medium transition-colors sm:px-4 ${
                  active
                    ? 'text-[var(--paper-inverse-ink)]'
                    : 'text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[var(--paper-inverse-bg)]"
                  />
                )}
                <span className="relative z-10">{t.nav[item.key]}</span>
              </button>
            );
          })}
        </nav>

        {/* Minimal Controls */}
        <div className="flex items-center gap-1.5">
          <motion.button
            type="button"
            onClick={() => setSearchOpen(true)}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.95 }}
            aria-label={t.nav.searchPlaceholder}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--paper-line)] bg-[var(--paper-surface)] px-3 py-1.5 text-xs text-[var(--paper-muted)] transition-colors hover:border-[var(--paper-line-strong)] hover:text-[var(--paper-ink)]"
          >
            <Search className="h-3.5 w-3.5" />
            <kbd className="hidden font-mono-tech text-[10px] sm:inline">{t.nav.searchHint}</kbd>
          </motion.button>

          <motion.button
            type="button"
            onClick={toggleLocale}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.94 }}
            title={locale === 'zh-TW' ? 'Switch to English' : '切換至繁體中文'}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--paper-line)] bg-[var(--paper-surface)] px-2.5 py-1.5 font-mono-tech text-[11px] font-medium text-[var(--paper-ink)] hover:border-[var(--paper-line-strong)]"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{locale === 'zh-TW' ? '繁中' : 'EN'}</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={toggleTheme}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.94, rotate: 180 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
            aria-label="Toggle Paper / Blueprint monochrome theme"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--paper-line)] bg-[var(--paper-surface)] px-2.5 py-1.5 font-mono-tech text-[11px] font-medium text-[var(--paper-ink)] hover:border-[var(--paper-line-strong)]"
          >
            <Contrast className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {theme === 'paper' ? t.nav.themePaper : t.nav.themeBlueprint}
            </span>
          </motion.button>
        </div>
      </div>
    </header>
  );
};
