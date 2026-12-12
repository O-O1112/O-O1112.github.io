import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, ChevronLeft, ChevronRight, ExternalLink, GitBranch, X } from 'lucide-react';
import { EcosystemProject } from '../../data/ecosystem';
import { usePortal } from '../../context/PortalContext';
import { ButtonPill } from '../drafting/MonochromeSoftGeo';

export const ProjectGalleryModal: React.FC<{
  project: EcosystemProject | null;
  initialIndex?: number;
  onClose: () => void;
}> = ({ project, initialIndex = 0, onClose }) => {
  const { locale, t, navigate } = usePortal();
  const [index, setIndex] = useState(initialIndex);

  const images = project ? project.gallery : [];

  useEffect(() => {
    setIndex(initialIndex);
  }, [project?.id, initialIndex]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && images.length > 1) {
        setIndex((prev) => (prev + 1) % images.length);
      }
      if (e.key === 'ArrowLeft' && images.length > 1) {
        setIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, images.length, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.copy[locale].name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--paper-ink)]/50 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 340, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] border border-[var(--paper-line-strong)] bg-[var(--paper-surface)] shadow-[var(--paper-shadow-hover)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--paper-line)] px-6 py-4">
              <div>
                <h3 className="text-lg font-bold text-[var(--paper-ink)]">
                  {project.copy[locale].name}
                </h3>
                <p className="text-xs text-[var(--paper-muted)]">{project.copy[locale].tagline}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close gallery"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--paper-line)] text-[var(--paper-muted)] hover:border-[var(--paper-ink)] hover:text-[var(--paper-ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Stage */}
            <div className="relative flex items-center justify-center bg-[var(--paper-surface-alt)] p-4 sm:p-6">
              <div className="relative aspect-[16/10] w-full max-h-[52vh] overflow-hidden rounded-[18px] border border-[var(--paper-line)] bg-[var(--paper-bg)]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={images[index]}
                    src={images[index]}
                    alt={`${project.copy[locale].name} screenshot ${index + 1}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.01 }}
                    transition={{ duration: 0.22 }}
                    className={`h-full w-full object-contain ${
                      project.previewKind === 'monochrome' ? 'drafting-mono-art' : ''
                    }`}
                  />
                </AnimatePresence>
              </div>

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() => setIndex((prev) => (prev - 1 + images.length) % images.length)}
                    className="absolute left-6 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--paper-line-strong)] bg-[var(--paper-surface)]/90 text-[var(--paper-ink)] shadow-sm backdrop-blur-sm hover:scale-105"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() => setIndex((prev) => (prev + 1) % images.length)}
                    className="absolute right-6 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--paper-line-strong)] bg-[var(--paper-surface)]/90 text-[var(--paper-ink)] shadow-sm backdrop-blur-sm hover:scale-105"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails + Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--paper-line)] px-6 py-4">
              <div className="flex items-center gap-2 overflow-x-auto py-0.5">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setIndex(i)}
                    className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-[10px] border transition-all ${
                      i === index
                        ? 'border-[var(--paper-ink)] ring-2 ring-[var(--paper-ink)]/25'
                        : 'border-[var(--paper-line)] opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      className={`h-full w-full object-cover ${
                        project.previewKind === 'monochrome' ? 'drafting-mono-art' : ''
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {project.docSlug && (
                  <ButtonPill
                    variant="primary"
                    className="!px-3.5 !py-1.5 !text-xs"
                    onClick={() => {
                      onClose();
                      navigate('docs', project.docSlug);
                    }}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>{t.ecosystem.readDocs}</span>
                  </ButtonPill>
                )}
                {project.demoUrl && (
                  <ButtonPill
                    variant="outline"
                    className="!px-3.5 !py-1.5 !text-xs"
                    href={project.demoUrl}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{t.ecosystem.openDemo}</span>
                  </ButtonPill>
                )}
                <ButtonPill
                  variant="outline"
                  className="!px-3.5 !py-1.5 !text-xs"
                  href={project.repoUrl}
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  <span>{t.ecosystem.openRepo}</span>
                </ButtonPill>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
