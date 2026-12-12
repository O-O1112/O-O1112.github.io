import React, { useState } from 'react';
import { motion } from 'motion/react';
import { usePortal } from '../../context/PortalContext';

export type MonoGeoKind = 'circle' | 'squircle' | 'hex' | 'diamond' | 'star' | 'leaf';
export type MonoFinish = 'ink' | 'wire';

/** Monochrome adaptation of soft-geo MascotCloud with click squish & blinking eyes. */
export const MonoMascotCloud: React.FC<{
  size?: number;
  inverted?: boolean;
  className?: string;
  onSquish?: () => void;
}> = ({ size = 84, inverted = false, className = '', onSquish }) => {
  const { motionPreset } = usePortal();
  const [squishCount, setSquishCount] = useState(0);

  const floatAmp = motionPreset === 'playful' ? -8 : motionPreset === 'calm' ? -3 : -5;
  const floatDur = motionPreset === 'playful' ? 2.2 : motionPreset === 'calm' ? 4.6 : 3.2;

  const cloudFill = inverted ? 'var(--paper-inverse-ink)' : 'var(--paper-surface)';
  const strokeColor = inverted ? 'var(--paper-inverse-ink)' : 'var(--paper-ink)';
  const eyeColor = inverted ? 'var(--paper-inverse-bg)' : 'var(--paper-ink)';

  return (
    <motion.button
      type="button"
      aria-label="Interactive O-O Cloud Mascot"
      onClick={() => {
        setSquishCount((c) => c + 1);
        onSquish?.();
      }}
      animate={{ y: [0, floatAmp, 0] }}
      transition={{ duration: floatDur, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={{ scale: 1.07, rotate: -3 }}
      whileTap={{ scaleX: 1.2, scaleY: 0.8 }}
      className={`relative inline-flex cursor-pointer select-none items-center justify-center rounded-2xl border-0 bg-transparent p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-current/40 ${className}`}
    >
      <motion.svg
        key={squishCount}
        initial={squishCount > 0 ? { scaleX: 1.22, scaleY: 0.78 } : false}
        animate={{ scaleX: 1, scaleY: 1 }}
        transition={{ type: 'spring', stiffness: 460, damping: 14 }}
        width={size}
        height={size}
        viewBox="0 0 112 96"
        fill="none"
      >
        <path
          d="M28 74H84C93.941 74 102 65.941 102 56C102 47.093 95.534 39.698 87.039 38.248C84.426 24.442 72.297 14 57.75 14C42.851 14 30.486 24.94 28.347 39.247C18.081 40.371 10 49.064 10 59.6C10 67.553 16.447 74 24.4 74H28Z"
          fill={cloudFill}
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <motion.ellipse
          cx="45"
          cy="50"
          rx="4.2"
          ry="5.2"
          fill={eyeColor}
          animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
          transition={{ duration: 4.8, repeat: Infinity, times: [0, 0.45, 0.48, 0.51, 1] }}
        />
        <motion.ellipse
          cx="67"
          cy="50"
          rx="4.2"
          ry="5.2"
          fill={eyeColor}
          animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
          transition={{ duration: 4.8, repeat: Infinity, times: [0, 0.45, 0.48, 0.51, 1] }}
        />
        <path
          d="M52 58.5C54 60.5 58 60.5 60 58.5"
          stroke={eyeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </motion.svg>
    </motion.button>
  );
};

/** Clean monochrome geometric silhouette primitive. */
export const MonoGeoShape: React.FC<{
  shape?: MonoGeoKind;
  finish?: MonoFinish;
  size?: number;
  spin?: boolean;
  onClick?: () => void;
  className?: string;
}> = ({
  shape = 'squircle',
  finish = 'wire',
  size = 44,
  spin = false,
  onClick,
  className = '',
}) => {
  const { motionPreset } = usePortal();
  const spinDur = motionPreset === 'playful' ? 9 : motionPreset === 'calm' ? 30 : 18;

  const fillVal = finish === 'ink' ? 'var(--paper-ink)' : 'transparent';
  const strokeVal = 'var(--paper-ink)';
  const innerStroke = finish === 'ink' ? 'var(--paper-bg)' : 'var(--paper-muted)';

  return (
    <motion.div
      whileHover={{ scale: 1.08, rotate: shape === 'star' ? 18 : -5 }}
      whileTap={{ scale: 0.9 }}
      animate={spin ? { rotate: 360 } : undefined}
      transition={
        spin
          ? { rotate: { duration: spinDur, repeat: Infinity, ease: 'linear' } }
          : { type: 'spring', stiffness: 360, damping: 20 }
      }
      onClick={onClick}
      className={`inline-flex shrink-0 select-none items-center justify-center ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox="0 0 84 84" fill="none" aria-hidden="true">
        {shape === 'circle' && (
          <>
            <circle cx="42" cy="42" r="34" fill={fillVal} stroke={strokeVal} strokeWidth="1.8" />
            <circle cx="42" cy="42" r="12" stroke={innerStroke} strokeWidth="1.6" />
          </>
        )}
        {shape === 'squircle' && (
          <>
            <rect x="8" y="8" width="68" height="68" rx="20" fill={fillVal} stroke={strokeVal} strokeWidth="1.8" />
            <rect x="28" y="28" width="28" height="28" rx="8" stroke={innerStroke} strokeWidth="1.6" />
          </>
        )}
        {shape === 'hex' && (
          <>
            <path
              d="M36 7.5C39.7 5.4 44.3 5.4 48 7.5L71.5 21.2C75.2 23.3 77.5 27.3 77.5 31.6V52.4C77.5 56.7 75.2 60.7 71.5 62.8L48 76.5C44.3 78.6 39.7 78.6 36 76.5L12.5 62.8C8.8 60.7 6.5 56.7 6.5 52.4V31.6C6.5 27.3 8.8 23.3 12.5 21.2L36 7.5Z"
              fill={fillVal}
              stroke={strokeVal}
              strokeWidth="1.8"
            />
            <polygon
              points="42,27 55,34.5 55,49.5 42,57 29,49.5 29,34.5"
              stroke={innerStroke}
              strokeWidth="1.6"
            />
          </>
        )}
        {shape === 'diamond' && (
          <>
            <rect
              x="18"
              y="18"
              width="48"
              height="48"
              rx="12"
              transform="rotate(45 42 42)"
              fill={fillVal}
              stroke={strokeVal}
              strokeWidth="1.8"
            />
            <circle cx="42" cy="42" r="9" stroke={innerStroke} strokeWidth="1.6" />
          </>
        )}
        {shape === 'star' && (
          <>
            <path
              d="M42 8C45.8 24 60 38.2 76 42C60 45.8 45.8 60 42 76C38.2 60 24 45.8 8 42C24 38.2 38.2 24 42 8Z"
              fill={fillVal}
              stroke={strokeVal}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <circle cx="42" cy="42" r="7.5" stroke={innerStroke} strokeWidth="1.6" />
          </>
        )}
        {shape === 'leaf' && (
          <>
            <path
              d="M42 8H64C70.6 8 76 13.4 76 20V42C76 60.8 60.8 76 42 76H20C13.4 76 8 70.6 8 64V42C8 23.2 23.2 8 42 8Z"
              fill={fillVal}
              stroke={strokeVal}
              strokeWidth="1.8"
            />
            <circle cx="42" cy="42" r="10" stroke={innerStroke} strokeWidth="1.6" />
          </>
        )}
      </svg>
    </motion.div>
  );
};

/** Equalizer wave bars with clean oscillation and click excitation. */
export const MonoWaveBars: React.FC<{
  bars?: number[];
  excited?: boolean;
  inverted?: boolean;
}> = ({ bars = [14, 24, 34, 20, 30, 16], excited = false, inverted = false }) => {
  const { motionPreset } = usePortal();
  const baseDur = motionPreset === 'playful' ? 0.9 : motionPreset === 'calm' ? 2.1 : 1.35;

  return (
    <div className="inline-flex h-10 items-end gap-1.5" aria-hidden="true">
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className={`w-1.5 rounded-full ${
            inverted ? 'bg-[var(--paper-inverse-ink)]' : 'bg-[var(--paper-ink)]'
          }`}
          style={{ height: h }}
          animate={{
            scaleY: excited ? [0.45, 1.32, 0.55, 1] : [0.55, 1.1, 0.55],
          }}
          transition={{
            duration: excited ? 0.45 : baseDur,
            repeat: excited ? 2 : Infinity,
            delay: i * 0.08,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

/** Clean Inverse Monochrome Ticket Container inspired by soft-geo Ticket surface. */
export const MonoTicketCard: React.FC<{
  badge: string;
  children: React.ReactNode;
  className?: string;
}> = ({ badge, children, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`relative overflow-hidden rounded-[26px] bg-[var(--paper-inverse-bg)] p-7 text-[var(--paper-inverse-ink)] shadow-[var(--paper-shadow)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="drafting-shimmer pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />
      <span
        aria-hidden="true"
        className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-[var(--paper-bg)]"
      />
      <span
        aria-hidden="true"
        className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-[var(--paper-bg)]"
      />
      <div className="mb-5 flex items-center justify-between border-b border-dashed border-current/20 pb-3">
        <span className="font-mono-tech text-[11px] font-semibold tracking-widest opacity-70">
          {badge}
        </span>
      </div>
      {children}
    </motion.div>
  );
};

/** Tactile Soft-Geo Pill Button in monochrome style. */
export const ButtonPill: React.FC<{
  variant?: 'primary' | 'outline';
  onClick?: () => void;
  href?: string;
  children: React.ReactNode;
  className?: string;
}> = ({ variant = 'primary', onClick, href, children, className = '' }) => {
  const baseClass =
    variant === 'primary'
      ? 'bg-[var(--paper-inverse-bg)] text-[var(--paper-inverse-ink)] border border-[var(--paper-inverse-bg)] hover:opacity-90'
      : 'bg-[var(--paper-surface)] text-[var(--paper-ink)] border border-[var(--paper-line-strong)] hover:border-[var(--paper-ink)]';

  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${baseClass} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noreferrer"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: 'spring', stiffness: 420, damping: 22 }}
        className={classes}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      className={classes}
    >
      {children}
    </motion.button>
  );
};
