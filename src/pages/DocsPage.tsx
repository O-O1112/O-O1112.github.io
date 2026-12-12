import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { DOC_ENTRIES } from '../data/docs';
import { ECOSYSTEM_PROJECTS } from '../data/ecosystem';
import { CopyStampButton, DraftingRule, SoftGeoCard } from '../components/drafting/DraftingChrome';
import { ProjectGalleryModal } from '../components/projects/ProjectGalleryModal';

export const DocsPage: React.FC = () => {
  const { locale, t, route, navigate } = usePortal();
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);

  const currentIdx = Math.max(
    0,
    DOC_ENTRIES.findIndex((d) => d.slug === route.docSlug),
  );
  const currentDoc = DOC_ENTRIES[currentIdx] ?? DOC_ENTRIES[0];
  const copy = currentDoc.copy[locale];
  const prevDoc = currentIdx > 0 ? DOC_ENTRIES[currentIdx - 1] : null;
  const nextDoc = currentIdx < DOC_ENTRIES.length - 1 ? DOC_ENTRIES[currentIdx + 1] : null;

  const linkedProject = ECOSYSTEM_PROJECTS.find((p) => p.docSlug === currentDoc.slug) ?? null;
  const bannerSrc = linkedProject?.previewImage ?? '/previews/hero-drafting.jpg';
  const bannerIsMono = linkedProject ? linkedProject.previewKind === 'monochrome' : true;

  return (
    <div className="space-y-8 py-4">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--paper-ink)] sm:text-4xl">
          {t.docs.title}
        </h1>
        <p className="max-w-2xl text-sm text-[var(--paper-muted)]">{t.docs.subtitle}</p>
      </div>

      <DraftingRule />

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-3">
          <div className="font-mono-tech text-[11px] tracking-widest text-[var(--paper-subtle)]">
            {t.docs.sidebarTitle}
          </div>
          <nav className="space-y-1.5">
            {DOC_ENTRIES.map((doc) => {
              const active = doc.slug === currentDoc.slug;
              return (
                <button
                  key={doc.slug}
                  type="button"
                  onClick={() => navigate('docs', doc.slug)}
                  className={`relative flex w-full items-center justify-between rounded-[14px] border px-3.5 py-2.5 text-left text-xs transition-colors ${
                    active
                      ? 'border-[var(--paper-inverse-bg)] text-[var(--paper-inverse-ink)]'
                      : 'border-[var(--paper-line)] bg-[var(--paper-surface)] text-[var(--paper-muted)] hover:border-[var(--paper-line-strong)] hover:text-[var(--paper-ink)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="doc-sidebar-active"
                      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                      className="absolute inset-0 rounded-[14px] bg-[var(--paper-inverse-bg)]"
                    />
                  )}
                  <span className="relative z-10 line-clamp-1 font-medium">
                    {doc.copy[locale].title}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        <AnimatePresence mode="wait">
          <motion.article
            key={`${currentDoc.slug}-${locale}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
          >
            <SoftGeoCard interactive={false} className="overflow-hidden">
              <div className="aspect-[21/9] w-full overflow-hidden border-b border-[var(--paper-line)] bg-[var(--paper-surface-alt)]">
                <img
                  src={bannerSrc}
                  alt={copy.title}
                  className={`h-full w-full object-cover ${
                    bannerIsMono ? 'drafting-mono-art' : ''
                  }`}
                />
              </div>

              {linkedProject && linkedProject.gallery.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto border-b border-[var(--paper-line)] bg-[var(--paper-bg)] px-6 py-3">
                  {linkedProject.gallery.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setGalleryIndex(i)}
                      className="h-14 w-24 shrink-0 overflow-hidden rounded-[10px] border border-[var(--paper-line)] transition-transform hover:scale-105 hover:border-[var(--paper-ink)]"
                    >
                      <img src={img} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              <div className="space-y-8 p-7 sm:p-9">
                <div className="flex flex-col justify-between gap-4 border-b border-dashed border-[var(--paper-line)] pb-6 sm:flex-row sm:items-start">
                  <div className="space-y-2">
                    <div className="font-mono-tech text-[11px] text-[var(--paper-subtle)]">
                      {currentDoc.code}
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight text-[var(--paper-ink)]">
                      {copy.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[var(--paper-muted)]">
                      {copy.summary}
                    </p>
                  </div>
                  {currentDoc.repoUrl && (
                    <a
                      href={currentDoc.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--paper-line-strong)] px-3.5 py-1.5 font-mono-tech text-xs text-[var(--paper-ink)] hover:border-[var(--paper-ink)]"
                    >
                      <span>{t.docs.openSourceRepo}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <div className="space-y-8">
                  {copy.sections.map((section, idx) => (
                    <section key={section.id} className="space-y-3">
                      <h3 className="flex items-center gap-2 text-lg font-bold text-[var(--paper-ink)]">
                        <span className="font-mono-tech text-xs text-[var(--paper-subtle)]">
                          0{idx + 1}.
                        </span>
                        <span>{section.heading}</span>
                      </h3>
                      <div className="space-y-2.5 text-sm leading-relaxed text-[var(--paper-muted)]">
                        {section.body.map((para, i) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>
                      {section.code && (
                        <div className="mt-3 overflow-hidden rounded-[16px] border border-[var(--paper-line)] bg-[var(--paper-bg)]">
                          <div className="flex items-center justify-between border-b border-[var(--paper-line)] px-4 py-2">
                            <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--paper-subtle)]">
                              {section.code.lang}
                            </span>
                            <CopyStampButton
                              text={section.code.snippet}
                              label={t.docs.copyCode}
                              copiedLabel={t.docs.copiedCode}
                            />
                          </div>
                          <pre className="overflow-x-auto p-4 font-mono-tech text-xs leading-relaxed text-[var(--paper-ink)]">
                            <code>{section.code.snippet}</code>
                          </pre>
                        </div>
                      )}
                    </section>
                  ))}
                </div>

                <div className="grid gap-3 border-t border-dashed border-[var(--paper-line)] pt-6 sm:grid-cols-2">
                  {prevDoc ? (
                    <motion.button
                      type="button"
                      whileHover={{ x: -3 }}
                      onClick={() => navigate('docs', prevDoc.slug)}
                      className="flex items-center gap-3 rounded-[16px] border border-[var(--paper-line)] bg-[var(--paper-bg)] p-4 text-left hover:border-[var(--paper-line-strong)]"
                    >
                      <ArrowLeft className="h-4 w-4 shrink-0 text-[var(--paper-muted)]" />
                      <div>
                        <div className="font-mono-tech text-[10px] text-[var(--paper-subtle)]">
                          {t.docs.prevDoc}
                        </div>
                        <div className="text-xs font-semibold text-[var(--paper-ink)]">
                          {prevDoc.copy[locale].title}
                        </div>
                      </div>
                    </motion.button>
                  ) : (
                    <div />
                  )}

                  {nextDoc && (
                    <motion.button
                      type="button"
                      whileHover={{ x: 3 }}
                      onClick={() => navigate('docs', nextDoc.slug)}
                      className="flex items-center justify-end gap-3 rounded-[16px] border border-[var(--paper-line)] bg-[var(--paper-bg)] p-4 text-right hover:border-[var(--paper-line-strong)]"
                    >
                      <div>
                        <div className="font-mono-tech text-[10px] text-[var(--paper-subtle)]">
                          {t.docs.nextDoc}
                        </div>
                        <div className="text-xs font-semibold text-[var(--paper-ink)]">
                          {nextDoc.copy[locale].title}
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[var(--paper-muted)]" />
                    </motion.button>
                  )}
                </div>
              </div>
            </SoftGeoCard>
          </motion.article>
        </AnimatePresence>
      </div>

      <ProjectGalleryModal
        project={galleryIndex !== null ? linkedProject : null}
        initialIndex={galleryIndex ?? 0}
        onClose={() => setGalleryIndex(null)}
      />
    </div>
  );
};
