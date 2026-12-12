import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Check, Copy } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

/** Razor-thin architectural scroll progress line pinned below navbar. */
export const DraftingProgressLine: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed left-0 right-0 top-[61px] z-40 h-[1.5px] bg-[var(--paper-ink)]/70 pointer-events-none"
    />
  );
};

/** 1px architectural hairline divider that draws horizontally into view. */
export const DraftingRule: React.FC<{ className?: string; delay?: number }> = ({
  className = '',
  delay = 0,
}) => (
  <motion.div
    aria-hidden="true"
    initial={{ scaleX: 0, opacity: 0 }}
    whileInView={{ scaleX: 1, opacity: 1 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    style={{ transformOrigin: 'left' }}
    className={`h-px w-full bg-[var(--paper-line-strong)] ${className}`}
  />
);

/** Clean Soft-Geo Bento Card with silky cursor spotlight & spring elevation (zero visual clutter). */
export const SoftGeoCard: React.FC<{
  variant?: 'surface' | 'monolith';
  className?: string;
  children: React.ReactNode;
  interactive?: boolean;
  delay?: number;
  onClick?: () => void;
}> = ({
  variant = 'surface',
  className = '',
  children,
  interactive = true,
  delay = 0,
  onClick,
}) => {
  const { motionPreset } = usePortal();
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const springConfig =
    motionPreset === 'playful'
      ? { type: 'spring' as const, stiffness: 360, damping: 18 }
      : motionPreset === 'calm'
        ? { type: 'spring' as const, stiffness: 210, damping: 28 }
        : { type: 'spring' as const, stiffness: 300, damping: 23 };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  };

  const baseStyle =
    variant === 'monolith'
      ? 'bg-[var(--paper-inverse-bg)] text-[var(--paper-inverse-ink)] border-[var(--paper-inverse-bg)]'
      : 'bg-[var(--paper-surface)] text-[var(--paper-ink)] border-[var(--paper-line)] hover:border-[var(--paper-line-strong)]';

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ ...springConfig, delay }}
      whileHover={interactive ? { y: -4 } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-[26px] border shadow-[var(--paper-shadow)] transition-[border-color,box-shadow] duration-300 hover:shadow-[var(--paper-shadow-hover)] ${baseStyle} ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {/* Subtle cursor spotlight sheen */}
      {interactive && variant === 'surface' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, var(--paper-spotlight), transparent 65%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};

/** Clean SVG orbital drafting ring for the Hero monolith card. */
export const OrbitalDraftingRings: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 320 320"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
  >
    <motion.circle
      cx="160"
      cy="160"
      r="134"
      stroke="currentColor"
      strokeOpacity="0.14"
      strokeWidth="1"
      strokeDasharray="4 6"
      animate={{ rotate: 360 }}
      transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
      style={{ transformOrigin: '160px 160px' }}
    />
    <motion.circle
      cx="160"
      cy="160"
      r="92"
      stroke="currentColor"
      strokeOpacity="0.2"
      strokeWidth="1"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
    />
    <motion.path
      d="M160 14 V306 M14 160 H306"
      stroke="currentColor"
      strokeOpacity="0.1"
      strokeWidth="1"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
    />
  </svg>
);

/** Pill button with animated checkmark feedback on copy. */
export const CopyStampButton: React.FC<{
  text: string;
  label: string;
  copiedLabel: string;
  className?: string;
}> = ({ text, label, copiedLabel, className = '' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore in restricted environments
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <motion.button
      type="button"
      onClick={handleCopy}
      whileTap={{ scale: 0.93 }}
      whileHover={{ y: -1 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      className={`inline-flex items-center gap-1.5 rounded-full border border-[var(--paper-line-strong)] px-3 py-1.5 font-mono-tech text-xs transition-colors ${
        copied
          ? 'border-[var(--paper-inverse-bg)] bg-[var(--paper-inverse-bg)] text-[var(--paper-inverse-ink)]'
          : 'bg-[var(--paper-surface-alt)] text-[var(--paper-ink)] hover:border-[var(--paper-ink)]'
      } ${className}`}
    >
      {copied ? (
        <motion.span
          initial={{ scale: 0.5, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 18 }}
          className="inline-flex items-center"
        >
          <Check className="h-3.5 w-3.5" />
        </motion.span>
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </motion.button>
  );
};
