import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Github, MessageSquare } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { ECOSYSTEM_PROJECTS, getRepoStats } from '../data/ecosystem';
import { DraftingRule, SoftGeoCard } from '../components/drafting/DraftingChrome';
import { MonoMascotCloud } from '../components/drafting/MonochromeSoftGeo';

const CORE_STACKS = [
  { group: 'UI & Web', items: ['TypeScript', 'React 19', 'Tailwind v4', 'Motion'] },
  { group: 'Systems & Desktop', items: ['Rust', 'Tauri v2', 'C#', 'Windows CLI'] },
  { group: 'Scripting & Edge', items: ['Python', 'Vela QuickApp', 'GitHub Actions'] },
];

export const AboutPage: React.FC = () => {
  const { locale, t, navigate } = usePortal();

  const pulseItems = [...ECOSYSTEM_PROJECTS]
    .sort((a, b) => getRepoStats(b.repo).updatedAt.localeCompare(getRepoStats(a.repo).updatedAt))
    .slice(0, 6);

  return (
    <div className="space-y-12 py-4">
      <SoftGeoCard interactive={false} className="p-7 sm:p-9">
        <div className="grid items-center gap-8 sm:grid-cols-[auto_1fr]">
          <div className="flex flex-col items-center gap-3">
            <div className="h-24 w-24 overflow-hidden rounded-[22px] border border-[var(--paper-line-strong)] bg-white p-1">
              <img
                src="/avatar.png"
                alt="O-O1112 geometric avatar"
                className="h-full w-full rounded-[16px] object-cover"
              />
            </div>
            <MonoMascotCloud size={52} />
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight text-[var(--paper-ink)]">
              {t.about.title}
            </h1>
            <p className="text-sm font-medium text-[var(--paper-muted)]">{t.about.subtitle}</p>
            <p className="text-sm leading-relaxed text-[var(--paper-muted)]">{t.about.bioBody}</p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href="https://github.com/O-O1112"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--paper-inverse-bg)] px-4 py-2 text-xs font-semibold text-[var(--paper-inverse-ink)] transition-opacity hover:opacity-90"
              >
                <Github className="h-4 w-4" />
                <span>github.com/O-O1112</span>
              </a>
              <a
                href="https://discord.gg/MmCZBAP9d8"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--paper-line-strong)] bg-[var(--paper-surface)] px-4 py-2 text-xs font-semibold text-[var(--paper-ink)] transition-colors hover:border-[var(--paper-ink)]"
              >
                <MessageSquare className="h-4 w-4" />
                <span>{t.footer.joinCommunity}</span>
              </a>
            </div>
          </div>
        </div>
      </SoftGeoCard>

      <DraftingRule />

      <section className="space-y-5">
        <h2 className="text-xl font-bold text-[var(--paper-ink)]">{t.about.principlesTitle}</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {t.about.principles.map((p, idx) => (
            <SoftGeoCard key={p.code} delay={idx * 0.06} className="p-6">
              <div className="space-y-2.5">
                <span className="font-mono-tech text-xs text-[var(--paper-subtle)]">{p.code}</span>
                <h3 className="text-base font-bold text-[var(--paper-ink)]">{p.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--paper-muted)]">{p.desc}</p>
              </div>
            </SoftGeoCard>
          ))}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <SoftGeoCard interactive={false} className="p-7">
          <div className="space-y-5">
            <h2 className="text-lg font-bold text-[var(--paper-ink)]">{t.about.stackTitle}</h2>
            <div className="space-y-4">
              {CORE_STACKS.map((group) => (
                <div key={group.group} className="space-y-2">
                  <div className="font-mono-tech text-[11px] tracking-wider text-[var(--paper-subtle)]">
                    {group.group}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <motion.span
                        key={item}
                        whileHover={{ y: -2 }}
                        className="rounded-full bg-[var(--paper-surface-alt)] px-3 py-1 font-mono-tech text-xs text-[var(--paper-ink)]"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SoftGeoCard>

        <SoftGeoCard interactive={false} className="p-7">
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-[var(--paper-ink)]">{t.about.pulseTitle}</h2>
            <div className="divide-y divide-dashed divide-[var(--paper-line)]">
              {pulseItems.map((proj) => {
                const stats = getRepoStats(proj.repo);
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => navigate('projects', proj.id)}
                    className="flex w-full items-center justify-between py-3 text-left transition-opacity hover:opacity-75"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[var(--paper-ink)]">
                        {proj.copy[locale].name}
                      </div>
                      <div className="font-mono-tech text-[11px] text-[var(--paper-subtle)]">
                        {stats.release} · {stats.stars}★
                      </div>
                    </div>
                    <div className="flex items-center gap-2 font-mono-tech text-xs text-[var(--paper-muted)]">
                      <span>{stats.updatedAt}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </SoftGeoCard>
      </div>
    </div>
  );
};
