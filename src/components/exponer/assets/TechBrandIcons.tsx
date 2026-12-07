import type { JSX } from 'react';
import clsx from 'clsx';
import { motion, useReducedMotion } from 'motion/react';

export type TechIconId =
  | 'cloudflare'
  | 'astro'
  | 'react'
  | 'tailwind'
  | 'typescript'
  | 'drizzle'
  | 'zod'
  | 'betterauth'
  | 'rest'
  | 'soap'
  | 'python'
  | 'vitest';

interface IconProps {
  id: TechIconId;
  className?: string | undefined;
}

/**
 * Emblemas vectoriales livianos (<4 KB) para representar el stack tecnológico de MOTORED 360.
 */
export function TechBrandIcon({ id, className = 'size-5' }: IconProps): JSX.Element {
  switch (id) {
    case 'cloudflare':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M17.5 18H6.8C4.7 18 3 16.4 3 14.4c0-1.7 1.2-3.1 2.8-3.5C6.4 8.1 8.9 6 11.9 6c3.1 0 5.7 2.2 6.2 5.2 1.7.3 2.9 1.7 2.9 3.4 0 1.9-1.6 3.4-3.5 3.4Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M10 13h6m-4-2.5 2 2.5-2 2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'astro':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3 6.5 17.5h3.2l2.3-6.2 2.3 6.2h3.2L12 3Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M9.2 19.5c1.8 1.5 3.8 1.5 5.6 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6c-2.5 0-4 1.2-4.6 3.5.9-1.2 2-1.6 3.2-1.3.7.2 1.2.7 1.8 1.3.9.9 2 2 4.1 2 2.5 0 4-1.2 4.6-3.5-.9 1.2-2 1.6-3.2 1.3-.7-.2-1.2-.7-1.8-1.3C15.2 7.1 14.1 6 12 6ZM7.5 12.5c-2.5 0-4 1.2-4.6 3.5.9-1.2 2-1.6 3.2-1.3.7.2 1.2.7 1.8 1.3.9.9 2 2 4.1 2 2.5 0 4-1.2 4.6-3.5-.9 1.2-2 1.6-3.2 1.3-.7-.2-1.2-.7-1.8-1.3-.9-.9-2-2-4.1-2Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7.5 10.5h5M10 10.5v6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M17.2 11.4c-.5-.5-1.2-.8-2-.8-1.1 0-1.9.6-1.9 1.5 0 1 .9 1.3 2 1.7 1.2.4 2 .8 2 1.8 0 1-.9 1.7-2.2 1.7-1 0-1.8-.3-2.4-.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'drizzle':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.7" />
          <path d="M5 6.5v5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M5 11.5v5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-5" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case 'zod':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3.5 19 7v5c0 4.2-2.9 7.5-7 8.8-4.1-1.3-7-4.6-7-8.8V7l7-3.5Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="m8.8 12.2 2.2 2.2 4.4-4.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'betterauth':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="10.5" width="14" height="9.5" rx="2.5" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8.5 10.5V8a3.5 3.5 0 1 1 7 0v2.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="12" cy="15.2" r="1.3" fill="currentColor" />
        </svg>
      );
    case 'rest':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M8.5 5.5C6.8 5.5 6 6.5 6 8v2.2c0 1-.5 1.6-1.5 1.8 1 .2 1.5.8 1.5 1.8V16c0 1.5.8 2.5 2.5 2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M15.5 5.5c1.7 0 2.5 1 2.5 2.5v2.2c0 1 .5 1.6 1.5 1.8-1 .2-1.5.8-1.5 1.8V16c0 1.5-.8 2.5-2.5 2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="10" cy="12" r="1" fill="currentColor" />
          <circle cx="14" cy="12" r="1" fill="currentColor" />
        </svg>
      );
    case 'soap':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="m7.5 8-4 4 4 4M16.5 8l4 4-4 4M13.5 5.5l-3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 4c-2.8 0-3.5 1.2-3.5 2.8V9h5.2v1H7.2C5.4 10 4 11.2 4 13.4c0 2.1 1.2 3.3 2.9 3.3h1.6v-2.1c0-1.6 1.3-2.9 3-2.9h4c1.4 0 2.5-1.1 2.5-2.5V6.8C18 5.2 16.2 4 12 4Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="10.2" cy="6.6" r="0.9" fill="currentColor" />
          <path
            d="M12 20c2.8 0 3.5-1.2 3.5-2.8V15h-5.2v-1h6.5c1.8 0 3.2-1.2 3.2-3.4 0-2.1-1.2-3.3-2.9-3.3h-1.6v2.1c0 1.6-1.3 2.9-3 2.9h-4C7.1 12.3 6 13.4 6 14.8v2.4C6 18.8 7.8 20 12 20Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="13.8" cy="17.4" r="0.9" fill="currentColor" />
        </svg>
      );
    case 'vitest':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="m5 6 7 14L19 6h-3.6L12 13.4 8.6 6H5Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="m14 5.5 2.5-1.5-1 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

interface PillProps {
  id: TechIconId;
  label: string;
  version?: string | undefined;
  inverted?: boolean | undefined;
}

/**
 * Insignia compacta con emblema del stack y micro-animación al pasar el cursor.
 */
export function TechBadgePill({
  id,
  label,
  version,
  inverted = false,
}: PillProps): JSX.Element {
  const reduce = useReducedMotion();

  return (
    <motion.span
      whileHover={reduce ? { y: 0 } : { y: -2 }}
      transition={{ duration: reduce ? 0 : 0.16 }}
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold',
        inverted
          ? 'border-deck-border-light bg-deck-cobalt-deep text-deck-white'
          : 'border-deck-ice-strong bg-deck-ice text-deck-ink',
      )}
    >
      <TechBrandIcon
        id={id}
        className={clsx('size-3.5 shrink-0', inverted ? 'text-deck-sky' : 'text-deck-cobalt')}
      />
      <span>{label}</span>
      {version && (
        <span
          className={clsx(
            'font-mono text-[9px] font-bold',
            inverted ? 'text-deck-ice' : 'text-deck-cobalt',
          )}
        >
          {version}
        </span>
      )}
    </motion.span>
  );
}
