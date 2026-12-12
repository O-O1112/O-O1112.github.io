import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, ExternalLink, Images } from 'lucide-react';
import { MotionPreset } from '../i18n/translations';
import { usePortal } from '../context/PortalContext';
import { ECOSYSTEM_PROJECTS, EcosystemProject, getRepoStats } from '../data/ecosystem';
import {
  CopyStampButton,
  DraftingRule,
  SoftGeoCard,
} from '../components/drafting/DraftingChrome';
import {
  ButtonPill,
  MonoGeoShape,
  MonoMascotCloud,
  MonoTicketCard,
  MonoWaveBars,
} from '../components/drafting/MonochromeSoftGeo';
import { ProjectGalleryModal } from '../components/projects/ProjectGalleryModal';

interface GalleryHighlight {
  projectId: string;
  shotIndex: number;
  src: string;
  label: string;
}

const GALLERY_HIGHLIGHTS: GalleryHighlight[] = [
  { projectId: 'soft-geo', shotIndex: 1, src: '/previews/soft-geo/2.png', label: 'soft-geo · Shelf' },
  { projectId: 'soft-geo', shotIndex: 2, src: '/previews/soft-geo/3.png', label: 'soft-geo · Desktop' },
  { projectId: 'cloudcontrol', shotIndex: 0, src: '/previews/cloudcontrol/1.png', label: 'CloudControl · Overview' },
  { projectId: 'cloudcontrol', shotIndex: 3, src: '/previews/cloudcontrol/4.png', label: 'CloudControl · Lockscreen' },
  { projectId: 'band-notes', shotIndex: 1, src: '/previews/band-notes/2.png', label: 'Band Notes · UI' },
  { projectId: 'band-browser', shotIndex: 0, src: '/previews/band-browser/1.png', label: 'Band Browser' },
  { projectId: 'cosmic-merge', shotIndex: 2, src: '/previews/cosmic-merge/3.png', label: 'Cosmic Merge' },
  { projectId: 'mist-flat-icons', shotIndex: 0, src: '/previews/mist-flat-icons/1.jpg', label: 'Mist Flat · 36 Icons' },
];

export const HomePage: React.FC = () => {
  const { locale, t, motionPreset, setMotionPreset, navigate } = usePortal();
  const [waveExcited, setWaveExcited] = useState(false);
  const [squishCount, setSquishCount] = useState(0);
  const [galleryState, setGalleryState] = useState<{
    project: EcosystemProject | null;
    index: number;
  }>({ project: null, index: 0 });

  const featured = ECOSYSTEM_PROJECTS.filter((p) => p.featured);
  const presets: MotionPreset[] = ['elastic', 'playful', 'calm'];

  const handleCloudSquish = () => {
    setSquishCount((c) => c + 1);
    setWaveExcited(true);
    window.setTimeout(() => setWaveExcited(false), 900);
  };

  const openShot = (projectId: string, shotIndex = 0) => {
    const found = ECOSYSTEM_PROJECTS.find((p) => p.id === projectId) ?? null;
    setGalleryState({ project: found, index: shotIndex });
  };

  return (
    <div className="space-y-20 py-4 sm:py-8">
      {/* SPACIOUS HERO WITH VISUAL SHOWCASE */}
      <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--paper-line)] bg-[var(--paper-surface)] px-3.5 py-1 text-xs font-medium text-[var(--paper-muted)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--paper-ink)]" />
            <span>O-O1112 · {ECOSYSTEM_PROJECTS.length} Projects &amp; Docs</span>
          </motion.div>

          <div className="space-y-2 overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl font-bold leading-[1.12] tracking-tight text-[var(--paper-ink)] sm:text-5xl"
            >
              <span className="block">{t.hero.titleLine1}</span>
              <span className="mt-1.5 block text-[var(--paper-muted)]">{t.hero.titleLine2}</span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-base leading-relaxed text-[var(--paper-muted)]"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <ButtonPill variant="primary" onClick={() => navigate('projects')}>
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="h-4 w-4" />
            </ButtonPill>
            <ButtonPill variant="outline" onClick={() => navigate('docs', 'ecosystem-overview')}>
              <BookOpen className="h-4 w-4" />
              <span>{t.hero.ctaSecondary}</span>
            </ButtonPill>
          </motion.div>
        </div>

        {/* HERO DRAFTING ILLUSTRATION + KINETIC DOCK */}
        <SoftGeoCard interactive={false} className="overflow-hidden">
          <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[var(--paper-line)] bg-[var(--paper-surface-alt)]">
            <motion.img
              src="/previews/hero-drafting.jpg"
              alt="Monochrome Drafting Paper and soft-geo Bento architectural artwork"
              initial={{ scale: 1.05, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="drafting-mono-art h-full w-full object-cover"
            />
            <span className="absolute right-3 top-3 rounded-full border border-[var(--paper-line-strong)] bg-[var(--paper-surface)]/90 px-2.5 py-0.5 font-mono-tech text-[10px] text-[var(--paper-ink)] backdrop-blur-sm">
              {squishCount > 0 ? `SQUISH ×${squishCount}` : 'SHEET 01'}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 bg-[var(--paper-surface)] px-5 py-3.5">
            <div className="flex items-center gap-3">
              <MonoMascotCloud size={44} onSquish={handleCloudSquish} />
              <div>
                <div className="text-xs font-bold text-[var(--paper-ink)]">O-O Studio</div>
                <div className="text-[11px] text-[var(--paper-muted)]">{t.hero.toyHint}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <MonoWaveBars bars={[10, 18, 24, 14, 20]} excited={waveExcited} />
              <div className="flex items-center gap-1 rounded-full border border-[var(--paper-line)] bg-[var(--paper-bg)] p-0.5">
                {presets.map((preset) => {
                  const active = motionPreset === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setMotionPreset(preset)}
                      className={`relative rounded-full px-2.5 py-1 font-mono-tech text-[10px] uppercase transition-colors ${
                        active
                          ? 'text-[var(--paper-inverse-ink)]'
                          : 'text-[var(--paper-muted)] hover:text-[var(--paper-ink)]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-motion-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[var(--paper-inverse-bg)]"
                        />
                      )}
                      <span className="relative z-10">{preset}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </SoftGeoCard>
      </section>

      <DraftingRule />

      {/* FEATURED 6 BENTO PROJECTS */}
      <section className="space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-[var(--paper-ink)] sm:text-3xl">
              {t.ecosystem.title}
            </h2>
            <p className="max-w-2xl text-sm text-[var(--paper-muted)]">{t.ecosystem.subtitle}</p>
          </div>
          <ButtonPill variant="outline" onClick={() => navigate('projects')}>
            <span>
              {t.ecosystem.viewAll} ({ECOSYSTEM_PROJECTS.length})
            </span>
            <ArrowRight className="h-4 w-4" />
          </ButtonPill>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => {
            const copy = project.copy[locale];
            const stats = getRepoStats(project.repo);
            return (
              <SoftGeoCard
                key={project.id}
                delay={index * 0.05}
                onClick={() => setGalleryState({ project, index: 0 })}
                className="overflow-hidden"
              >
                <div className="flex h-full flex-col">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--paper-line)] bg-[var(--paper-surface-alt)]">
                    <img
                      src={project.previewImage}
                      alt={copy.name}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                        project.previewKind === 'monochrome' ? 'drafting-mono-art' : ''
                      }`}
                    />
                    <div className="absolute left-3 top-3 flex items-center gap-1.5">
                      <span className="rounded-full border border-[var(--paper-line-strong)] bg-[var(--paper-surface)]/90 px-2.5 py-0.5 font-mono-tech text-[10px] text-[var(--paper-ink)] backdrop-blur-sm">
                        {stats.release}
                      </span>
                      {project.gallery.length > 1 && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--paper-line-strong)] bg-[var(--paper-inverse-bg)]/85 px-2 py-0.5 font-mono-tech text-[10px] text-[var(--paper-inverse-ink)] backdrop-blur-sm">
                          <Images className="h-2.5 w-2.5" />
                          <span>{project.gallery.length}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <h3 className="text-lg font-bold tracking-tight text-[var(--paper-ink)]">
                          {copy.name}
                        </h3>
                        <p className="text-xs font-medium text-[var(--paper-muted)] line-clamp-1">
                          {copy.tagline}
                        </p>
                      </div>
                      <MonoGeoShape
                        shape={project.shape}
                        finish={index === 0 ? 'ink' : 'wire'}
                        size={32}
                      />
                    </div>

                    <p className="text-xs leading-relaxed text-[var(--paper-muted)] line-clamp-2">
                      {copy.summary}
                    </p>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap gap-1">
                        {project.stack.slice(0, 2).map((item) => (
                          <span
                            key={item}
                            className="rounded-full bg-[var(--paper-surface-alt)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--paper-muted)]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--paper-ink)] transition-transform group-hover:translate-x-1">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </SoftGeoCard>
            );
          })}
        </div>
      </section>

      <DraftingRule />

      {/* REAL SCREENSHOTS GALLERY WALL */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-bold tracking-tight text-[var(--paper-ink)]">
              {t.ecosystem.galleryTitle}
            </h2>
            <p className="max-w-2xl text-sm text-[var(--paper-muted)]">
              {t.ecosystem.gallerySubtitle}
            </p>
          </div>
          <ButtonPill variant="outline" onClick={() => navigate('projects')}>
            <Images className="h-4 w-4" />
            <span>{t.ecosystem.viewGallery}</span>
          </ButtonPill>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {GALLERY_HIGHLIGHTS.map((shot, idx) => (
            <SoftGeoCard
              key={`${shot.projectId}-${shot.shotIndex}`}
              delay={idx * 0.04}
              onClick={() => openShot(shot.projectId, shot.shotIndex)}
              className="overflow-hidden"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--paper-surface-alt)]">
                <img
                  src={shot.src}
                  alt={shot.label}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
              </div>
              <div className="flex items-center justify-between px-3.5 py-2.5">
                <span className="truncate font-mono-tech text-[11px] font-medium text-[var(--paper-ink)]">
                  {shot.label}
                </span>
                <ArrowRight className="h-3 w-3 shrink-0 text-[var(--paper-muted)] transition-transform group-hover:translate-x-0.5" />
              </div>
            </SoftGeoCard>
          ))}
        </div>
      </section>

      {/* MONOCHROME TICKET QUICK-START BANNER */}
      <section>
        <MonoTicketCard badge="SOFT-GEO // CLI">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="space-y-1.5">
              <h3 className="text-xl font-bold sm:text-2xl">
                {locale === 'zh-TW'
                  ? '把相同的 Soft-Geo 幾何與彈性動效帶進你的專案'
                  : 'Bring Soft-Geo geometry & elastic motion into your app'}
              </h3>
              <p className="max-w-xl text-sm opacity-75">
                {locale === 'zh-TW'
                  ? '透過單行 CLI 腳手架或閱讀統一文件中心，30 秒套用 Tokens 與動效曲線。'
                  : 'Scaffold design tokens and drop-in CSS in 30 seconds or explore the unified docs.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <CopyStampButton
                text="npx --yes github:O-O1112/soft-geo init"
                label="npx github:O-O1112/soft-geo init"
                copiedLabel={t.ecosystem.copied}
                className="!border-current/25 !bg-white/10 !text-current hover:!border-current"
              />
              <a
                href="https://o-o1112.github.io/soft-geo/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-current/35 px-4 py-1.5 font-mono-tech text-xs hover:border-current"
              >
                <span>{t.ecosystem.openDemo}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </MonoTicketCard>
      </section>

      <ProjectGalleryModal
        project={galleryState.project}
        initialIndex={galleryState.index}
        onClose={() => setGalleryState({ project: null, index: 0 })}
      />
    </div>
  );
};
