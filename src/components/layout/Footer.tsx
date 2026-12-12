import React from 'react';
import { motion } from 'motion/react';
import { ArrowUp, MessageSquare } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { LAST_SYNCED_AT } from '../../data/ecosystem';

export const Footer: React.FC = () => {
  const { t } = usePortal();

  return (
    <footer className="mt-20 border-t border-[var(--paper-line)] bg-[var(--paper-bg)]/90">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
        <div className="space-y-1">
          <div className="font-mono-tech text-xs font-semibold text-[var(--paper-ink)]">
            O-O1112 // DRAFTING PORTAL
          </div>
          <p className="text-xs text-[var(--paper-muted)]">{t.footer.builtWith}</p>
          <p className="font-mono-tech text-[11px] text-[var(--paper-subtle)]">
            {t.footer.syncNote} · {LAST_SYNCED_AT.slice(0, 10)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <motion.a
            href="https://discord.gg/MmCZBAP9d8"
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.94 }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--paper-inverse-bg)] bg-[var(--paper-inverse-bg)] px-4 py-2 font-mono-tech text-xs font-medium text-[var(--paper-inverse-ink)] transition-opacity hover:opacity-90"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>{t.footer.joinCommunity}</span>
          </motion.a>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--paper-line-strong)] bg-[var(--paper-surface)] px-4 py-2 font-mono-tech text-xs text-[var(--paper-ink)] hover:border-[var(--paper-ink)]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>{t.footer.backToTop}</span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
};
