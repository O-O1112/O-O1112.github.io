import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, FileText, FolderKanban, Search, X } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { ECOSYSTEM_PROJECTS } from '../../data/ecosystem';
import { DOC_ENTRIES } from '../../data/docs';

export const CommandPalette: React.FC = () => {
  const { searchOpen, setSearchOpen, locale, t, navigate } = usePortal();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, setSearchOpen]);

  const normalized = query.trim().toLowerCase();

  const matchedProjects = useMemo(() => {
    if (!normalized) return ECOSYSTEM_PROJECTS.slice(0, 5);
    return ECOSYSTEM_PROJECTS.filter((p) => {
      const copy = p.copy[locale];
      const hay = `${p.repo} ${copy.name} ${copy.tagline} ${p.stack.join(' ')}`.toLowerCase();
      return hay.includes(normalized);
    });
  }, [normalized, locale]);

  const matchedDocs = useMemo(() => {
    if (!normalized) return DOC_ENTRIES.slice(0, 4);
    return DOC_ENTRIES.filter((d) => {
      const copy = d.copy[locale];
      const hay = `${d.code} ${d.slug} ${copy.title} ${copy.summary}`.toLowerCase();
      return hay.includes(normalized);
    });
  }, [normalized, locale]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t.search.placeholder}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--paper-ink)]/35 px-4 pt-20 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-[24px] border border-[var(--paper-ink)] bg-[var(--paper-surface)] shadow-[var(--paper-shadow-hover)]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--paper-line)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--paper-muted)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.search.placeholder}
                className="flex-1 bg-transparent text-sm text-[var(--paper-ink)] placeholder:text-[var(--paper-subtle)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label={t.search.close}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--paper-line)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--paper-muted)] hover:border-[var(--paper-ink)] hover:text-[var(--paper-ink)]"
              >
                <X className="h-3 w-3" />
                <span>ESC</span>
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
              {matchedProjects.length === 0 && matchedDocs.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-[var(--paper-muted)]">
                  {t.search.empty}
                </div>
              ) : (
                <>
                  {matchedProjects.length > 0 && (
                    <div>
                      <div className="px-3 pb-1.5 font-mono-tech text-[10px] tracking-widest text-[var(--paper-subtle)]">
                        {t.search.groupProjects}
                      </div>
                      <div className="space-y-1">
                        {matchedProjects.map((project) => (
                          <motion.button
                            key={project.id}
                            type="button"
                            whileHover={{ x: 4 }}
                            onClick={() => {
                              setSearchOpen(false);
                              navigate('projects', project.id);
                            }}
                            className="flex w-full items-center justify-between rounded-[14px] px-3 py-2.5 text-left transition-colors hover:bg-[var(--paper-surface-alt)]"
                          >
                            <div className="flex items-center gap-3">
                              <FolderKanban className="h-4 w-4 shrink-0 text-[var(--paper-muted)]" />
                              <div>
                                <div className="text-sm font-semibold text-[var(--paper-ink)]">
                                  {project.copy[locale].name}
                                </div>
                                <div className="text-xs text-[var(--paper-muted)] line-clamp-1">
                                  {project.copy[locale].tagline}
                                </div>
                              </div>
                            </div>
                            <span className="font-mono-tech text-[10px] text-[var(--paper-subtle)]">
                              {project.figCode}
                            </span>
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  )}

                  {matchedDocs.length > 0 && (
                    <div>
                      <div className="px-3 pb-1.5 font-mono-tech text-[10px] tracking-widest text-[var(--paper-subtle)]">
                        {t.search.groupDocs}
                      </div>
                      <div className="space-y-1">
                        {matchedDocs.map((doc) => (
                          <motion.button
                            key={doc.slug}
                            type="button"
                            whileHover={{ x: 4 }}
                            onClick={() => {
                              setSearchOpen(false);
                              navigate('docs', doc.slug);
                            }}
                            className="flex w-full items-center justify-between rounded-[14px] px-3 py-2.5 text-left transition-colors hover:bg-[var(--paper-surface-alt)]"
                          >
                            <div className="flex items-center gap-3">
                              <FileText className="h-4 w-4 shrink-0 text-[var(--paper-muted)]" />
                              <div>
                                <div className="text-sm font-semibold text-[var(--paper-ink)]">
                                  {doc.copy[locale].title}
                                </div>
                                <div className="text-xs text-[var(--paper-muted)] line-clamp-1">
                                  {doc.copy[locale].summary}
                                </div>
                              </div>
                            </div>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--paper-subtle)]" />
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
