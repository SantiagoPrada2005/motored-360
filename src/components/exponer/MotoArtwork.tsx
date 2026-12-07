import type { JSX } from 'react';

interface Props {
  variant?: 'hero' | 'emblem' | undefined;
  className?: string | undefined;
}

/**
 * Ilustración vectorial geométrica de motocicleta deportiva y telemetría.
 * Diseñada como pieza editorial de alto contraste en paleta Cobalt + Cream + Pop.
 */
export function MotoArtwork({ variant = 'hero', className }: Props): JSX.Element {
  if (variant === 'emblem') {
    return (
      <svg
        viewBox="0 0 360 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* Anillos de telemetría */}
        <circle
          cx="180"
          cy="110"
          r="92"
          className="stroke-deck-cream/25"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <circle cx="180" cy="110" r="68" className="stroke-deck-cream/40" strokeWidth="1.5" />

        {/* Ruedas */}
        <circle cx="96" cy="144" r="34" className="fill-deck-ink stroke-deck-cream" strokeWidth="6" />
        <circle cx="96" cy="144" r="14" className="fill-deck-cobalt stroke-deck-pop" strokeWidth="3" />
        <circle cx="264" cy="144" r="34" className="fill-deck-ink stroke-deck-cream" strokeWidth="6" />
        <circle cx="264" cy="144" r="14" className="fill-deck-cobalt stroke-deck-pop" strokeWidth="3" />

        {/* Basculante y chasis */}
        <path
          d="M96 144 L154 134 L196 86 L236 86 L264 144"
          className="stroke-deck-cream"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Tanque y carenado principal en magenta pop */}
        <path
          d="M120 102 L176 74 L224 78 L244 108 L188 122 L134 114 Z"
          className="fill-deck-pop"
        />
        {/* Colín y asiento */}
        <path
          d="M84 94 L144 96 L154 110 L96 106 Z"
          className="fill-deck-ink"
        />
        {/* Cúpula y faro */}
        <path d="M214 78 L236 58 L248 80 Z" className="fill-deck-cream" />
        {/* Horquilla delantera */}
        <path
          d="M222 68 L264 144"
          className="stroke-deck-cream"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Bloque motor */}
        <rect x="156" y="106" width="44" height="30" rx="6" className="fill-deck-ink stroke-deck-cream/70" strokeWidth="2" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Sombra proyectada sobre el concreto */}
      <ellipse cx="320" cy="298" rx="220" ry="16" className="fill-deck-ink/40" />

      {/* Rueda trasera */}
      <circle cx="168" cy="228" r="64" className="fill-deck-ink stroke-deck-cream" strokeWidth="10" />
      <circle cx="168" cy="228" r="44" className="stroke-deck-concrete/60" strokeWidth="3" strokeDasharray="10 8" />
      <circle cx="168" cy="228" r="22" className="fill-deck-cobalt stroke-deck-pop" strokeWidth="5" />

      {/* Rueda delantera */}
      <circle cx="478" cy="228" r="64" className="fill-deck-ink stroke-deck-cream" strokeWidth="10" />
      <circle cx="478" cy="228" r="44" className="stroke-deck-concrete/60" strokeWidth="3" strokeDasharray="10 8" />
      <circle cx="478" cy="228" r="22" className="fill-deck-cobalt stroke-deck-pop" strokeWidth="5" />

      {/* Escape deportivo inferior */}
      <path
        d="M142 238 L256 246 L296 226 L278 214 L144 226 Z"
        className="fill-deck-cream/90"
      />

      {/* Basculante trasero y chasis multitubular */}
      <path
        d="M168 228 L272 210 L346 132 L420 132 L478 228"
        className="stroke-deck-cream"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bloque motor */}
      <rect
        x="276"
        y="168"
        width="84"
        height="58"
        rx="10"
        className="fill-deck-ink stroke-deck-cream/80"
        strokeWidth="3"
      />
      <circle cx="304" cy="198" r="12" className="fill-deck-cobalt" />
      <circle cx="336" cy="198" r="8" className="fill-deck-pop" />

      {/* Carenado y tanque aerodinámico en magenta pop */}
      <path
        d="M214 146 L310 100 L402 108 L442 162 L344 186 L248 172 Z"
        className="fill-deck-pop"
      />
      {/* Línea de acento en crema sobre el tanque */}
      <path
        d="M286 116 L388 122"
        className="stroke-deck-cream"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Asiento y colín deportivo */}
      <path
        d="M140 124 L244 134 L256 158 L164 146 Z"
        className="fill-deck-ink stroke-deck-cream/40"
        strokeWidth="2"
      />

      {/* Cúpula frontal y óptica LED */}
      <path d="M388 108 L428 74 L452 114 Z" className="fill-deck-cream" />
      <path d="M440 122 L464 136 L444 148 Z" className="fill-deck-ink" />

      {/* Horquilla invertida */}
      <path
        d="M402 92 L478 228"
        className="stroke-deck-cream"
        strokeWidth="11"
        strokeLinecap="round"
      />
      {/* Manillar */}
      <path
        d="M378 88 L412 88"
        className="stroke-deck-ink"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </svg>
  );
}
