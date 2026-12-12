import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, ExternalLink, GitBranch, Images, Star } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { ECOSYSTEM_PROJECTS, EcosystemProject, getRepoStats, ProjectCategory } from '../data/ecosystem';
import { CopyStampButton, DraftingRule, SoftGeoCard } from '../components/drafting/DraftingChrome';
import { ButtonPill, MonoGeoShape } from '../components/drafting/MonochromeSoftGeo';
import { ProjectGalleryModal } from '../components/projects/ProjectGalleryModal';

type FilterTab = 'all' | ProjectCategory;

const FILTER_TABS: FilterTab[] = ['all', 'design', 'language', 'desktop', 'web', 'wearable'];

export const ProjectsPage: React.FC = () => {
  const { locale, t, route, navigate } = usePortal();
  const [filter, setFilter] = useState<FilterTab>('all');
  const [expandedId, setExpandedId] = useState<string | null>(route.projectId);
  const [galleryProject, setGalleryProject] = useState<EcosystemProject | null>(null);

  useEffect(() => {
    if (route.projectId) {
      setExpandedId(route.projectId);
      setFilter('all');
    }
  }, [route.projectId]);

  const filtered = useMemo(() => {
    if (filter === 'all') return ECOSYSTEM_PROJECTS;
    return ECOSYSTEM_PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <div className="space-y-10 py-4">
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-[var(--paper-ink)] sm:text-4xl">
            {t.nav.projects}
          </h1>
          <span className="rounded-full border border-[var(--paper-line)] bg-[var(--paper-surface)] px-3 py-0.5 font-mono-tech text-xs text-[var(--paper-muted)]">
            {filtered.length} / {ECOSYSTEM_PROJECTS.length}
          </span>
        </div>
        <p className="max-w-2xl text-sm text-[var(--paper-muted)]">{t.ecosystem.subtitle}</p>

        <div className="flex flex-wrap items-center gap-1.5 pt-2">
          {FILTER_TABS.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`relative rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[var(--paper-inverse-bg)] text-[var(--paper-inverse-ink)]'
                    : 'border-[var(--paper-line)] bg-[var(--paper-surface)] text-[var(--paper-muted)] hover:border-[var(--paper-line-strong)] hover:text-[var(--paper-ink)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[var(--paper-inverse-bg)]"
                  />
                )}
                <span className="relative z-10">{t.ecosystem.categories[tab]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <DraftingRule />

      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => {
            const copy = project.copy[locale];
            const stats = getRepoStats(project.repo);
            const isExpanded = expandedId === project.id;

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 320, damping: 25 }}
              >
                <SoftGeoCard
                  onClick={() => setExpandedId(isExpanded ? null : project.id)}
                  className={`overflow-hidden ${isExpanded ? 'ring-1 ring-[var(--paper-ink)]' : ''}`}
                >
                  {/* Visual Preview Cover (click image to launch Gallery Lightbox) */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setGalleryProject(project);
                    }}
                    className="relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden border-b border-[var(--paper-line)] bg-[var(--paper-surface-alt)]"
                  >
                    <img
                      src={project.previewImage}
                      alt={copy.name}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] ${
                        project.previewKind === 'monochrome' ? 'drafting-mono-art' : ''
                      }`}
                    />
                    <div className="absolute right-3 top-3 flex items-center gap-1.5">
                      {project.gallery.length > 1 && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--paper-line-strong)] bg-[var(--paper-inverse-bg)]/85 px-2.5 py-0.5 font-mono-tech text-[10px] text-[var(--paper-inverse-ink)] backdrop-blur-sm">
                          <Images className="h-3 w-3" />
                          <span>
                            {project.gallery.length} {t.ecosystem.photosUnit}
                          </span>
                        </span>
                      )}
                      {stats.stars > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--paper-line-strong)] bg-[var(--paper-surface)]/90 px-2 py-0.5 font-mono-tech text-[10px] text-[var(--paper-ink)] backdrop-blur-sm">
                          <Star className="h-3 w-3" />
                          <span>{stats.stars}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3.5 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h2 className="text-lg font-bold text-[var(--paper-ink)]">{copy.name}</h2>
                          <span className="font-mono-tech text-[10px] text-[var(--paper-subtle)]">
                            {stats.release}
                          </span>
                        </div>
                        <p className="text-xs font-medium text-[var(--paper-muted)] line-clamp-1">
                          {copy.tagline}
                        </p>
                      </div>
                      <MonoGeoShape
                        shape={project.shape}
                        finish={idx === 0 ? 'ink' : 'wire'}
                        size={32}
                      />
                    </div>

                    <p className="text-xs leading-relaxed text-[var(--paper-muted)] line-clamp-3">
                      {copy.summary}
                    </p>

                    <div className="flex flex-wrap gap-1">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-[var(--paper-surface-alt)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--paper-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-2 space-y-3 border-t border-dashed border-[var(--paper-line)] pt-3">
                            <ul className="space-y-1.5 text-xs text-[var(--paper-ink)]">
                              {copy.highlights.map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--paper-ink)]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>

                            {project.installCmd && (
                              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-[var(--paper-line)] bg-[var(--paper-bg)] px-3 py-2">
                                <code className="break-all font-mono-tech text-[11px] text-[var(--paper-ink)]">
                                  {project.installCmd}
                                </code>
                                <CopyStampButton
                                  text={project.installCmd}
                                  label={t.ecosystem.copyCmd}
                                  copiedLabel={t.ecosystem.copied}
                                />
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="flex flex-wrap items-center gap-1.5 pt-1"
                    >
                      {project.gallery.length > 1 && (
                        <ButtonPill
                          variant="primary"
                          className="!px-3 !py-1.5 !text-[11px]"
                          onClick={() => setGalleryProject(project)}
                        >
                          <Images className="h-3 w-3" />
                          <span>{t.ecosystem.viewGallery}</span>
                        </ButtonPill>
                      )}
                      {project.docSlug && (
                        <ButtonPill
                          variant="outline"
                          className="!px-3 !py-1.5 !text-[11px]"
                          onClick={() => navigate('docs', project.docSlug)}
                        >
                          <BookOpen className="h-3 w-3" />
                          <span>{t.ecosystem.readDocs}</span>
                        </ButtonPill>
                      )}
                      {project.demoUrl && (
                        <ButtonPill
                          variant="outline"
                          className="!px-3 !py-1.5 !text-[11px]"
                          href={project.demoUrl}
                        >
                          <ExternalLink className="h-3 w-3" />
                          <span>{t.ecosystem.openDemo}</span>
                        </ButtonPill>
                      )}
                      <ButtonPill
                        variant="outline"
                        className="!px-3 !py-1.5 !text-[11px]"
                        href={project.repoUrl}
                      >
                        <GitBranch className="h-3 w-3" />
                        <span>Repo</span>
                      </ButtonPill>
                    </div>
                  </div>
                </SoftGeoCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <ProjectGalleryModal
        project={galleryProject}
        onClose={() => setGalleryProject(null)}
      />
    </div>
  );
};
