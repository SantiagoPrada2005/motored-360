import type { JSX } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface AssetProps {
  className?: string | undefined;
}

/**
 * Ilustración isométrica principal de portada:
 * Capas apiladas del Edge + globo de red + nodos flotantes REST/SOAP.
 */
export function IsometricEdgeHub({ className }: AssetProps): JSX.Element {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 560 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Líneas de conexión isométricas en el plano base */}
      <path
        d="M280 280 L130 220 M280 280 L430 215 M280 280 L205 345"
        className="stroke-deck-ice-strong"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="8 8"
      />
      {/* Paquetes de datos animados viajando por las conexiones */}
      {!reduce && (
        <>
          <motion.circle
            r="5"
            className="fill-deck-cobalt"
            animate={{ cx: [130, 280], cy: [220, 280], opacity: [0, 1, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            r="5"
            className="fill-deck-pop"
            animate={{ cx: [280, 205], cy: [280, 345], opacity: [0, 1, 0] }}
            transition={{ duration: 2.6, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            r="4.5"
            className="fill-deck-sky"
            animate={{ cx: [280, 430], cy: [280, 215], opacity: [0, 1, 0] }}
            transition={{ duration: 2.2, delay: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      )}

      {/* Sombra base de la torre principal */}
      <path d="M350 250 L470 308 L350 366 L230 308 Z" className="fill-deck-ice-strong/80" />

      {/* Placa inferior D1 / KV / R2 */}
      <motion.g
        initial={reduce ? false : { y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <path d="M350 222 L465 278 L350 334 L235 278 Z" className="fill-deck-cobalt-deep" />
        <path d="M235 278 L350 334 L350 352 L235 296 Z" className="fill-deck-ink/85" />
        <path d="M465 278 L350 334 L350 352 L465 296 Z" className="fill-deck-cobalt" />
      </motion.g>

      {/* Placa intermedia Servicios REST + SOAP */}
      <motion.g
        initial={reduce ? false : { y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
      >
        <path d="M350 182 L465 238 L350 294 L235 238 Z" className="fill-deck-cobalt" />
        <path d="M235 238 L350 294 L350 310 L235 254 Z" className="fill-deck-cobalt-deep" />
        <path d="M465 238 L350 294 L350 310 L465 254 Z" className="fill-deck-sky/90" />
      </motion.g>

      {/* Placa superior Astro 7 + Cloudflare Workers */}
      <motion.g
        initial={reduce ? false : { y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.18, ease: 'easeOut' }}
      >
        <path d="M350 142 L465 198 L350 254 L235 198 Z" className="fill-deck-sky" />
        <path d="M235 198 L350 254 L350 268 L235 212 Z" className="fill-deck-cobalt" />
        <path d="M465 198 L350 254 L350 268 L465 212 Z" className="fill-deck-cobalt-deep" />
        <path d="M350 158 L434 198 L350 238 L266 198 Z" className="fill-deck-white/85" />
      </motion.g>

      {/* Globo Edge flotando sobre la torre */}
      <motion.g
        animate={reduce ? { y: 0 } : { y: [0, -6, 0] }}
        transition={reduce ? { duration: 0 } : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="350" cy="126" r="44" className="fill-deck-cobalt stroke-deck-white" strokeWidth="3" />
        <ellipse cx="350" cy="126" rx="22" ry="44" className="stroke-deck-sky/80" strokeWidth="2" />
        <path d="M308 126 H392 M316 106 H384 M316 146 H384" className="stroke-deck-sky/75" strokeWidth="2" />
        <ellipse
          cx="350"
          cy="126"
          rx="66"
          ry="22"
          transform="rotate(-24 350 126)"
          className="stroke-deck-cobalt/45"
          strokeWidth="2"
        />
        <ellipse
          cx="350"
          cy="126"
          rx="66"
          ry="22"
          transform="rotate(24 350 126)"
          className="stroke-deck-pop/65"
          strokeWidth="2"
        />
      </motion.g>

      {/* Nodo satélite izquierdo: Tarjeta flotante REST / UI */}
      <motion.g
        initial={reduce ? false : { opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.24 }}
      >
        <path d="M135 232 L215 270 L135 308 L55 270 Z" className="fill-deck-ice-strong" />
        <path d="M135 212 L215 250 L135 288 L55 250 Z" className="fill-deck-white stroke-deck-cobalt/30" strokeWidth="2" />
        <rect x="78" y="138" width="96" height="62" rx="12" className="fill-deck-cobalt shadow-md" />
        <rect x="92" y="154" width="44" height="8" rx="4" className="fill-deck-white/90" />
        <rect x="92" y="170" width="66" height="6" rx="3" className="fill-deck-sky/80" />
        <rect x="92" y="182" width="52" height="6" rx="3" className="fill-deck-white/60" />
      </motion.g>

      {/* Nodo satélite inferior: Gráfica SOAP / D1 */}
      <motion.g
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <path d="M225 316 L295 350 L225 384 L155 350 Z" className="fill-deck-ice" />
        <rect x="184" y="256" width="84" height="58" rx="10" className="fill-deck-white stroke-deck-ice-strong" strokeWidth="2" />
        <rect x="198" y="286" width="10" height="16" rx="2" className="fill-deck-sky" />
        <rect x="214" y="276" width="10" height="26" rx="2" className="fill-deck-cobalt" />
        <rect x="230" y="268" width="10" height="34" rx="2" className="fill-deck-pop" />
        <rect x="246" y="280" width="10" height="22" rx="2" className="fill-deck-cobalt-deep" />
      </motion.g>
    </svg>
  );
}

/**
 * Capas isométricas apiladas para ilustrar Astro 7 + React 19 + Cloudflare.
 */
export function IsometricStackLayers({ className }: AssetProps): JSX.Element {
  return (
    <svg
      viewBox="0 0 260 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M130 132 L215 168 L130 196 L45 168 Z" className="fill-deck-ice-strong" />
      <path d="M130 112 L205 144 L130 176 L55 144 Z" className="fill-deck-cobalt-deep" />
      <path d="M130 84 L205 116 L130 148 L55 116 Z" className="fill-deck-cobalt" />
      <path d="M130 56 L205 88 L130 120 L55 88 Z" className="fill-deck-sky" />
      <path d="M130 66 L184 89 L130 112 L76 89 Z" className="fill-deck-white/85" />
      <circle cx="130" cy="40" r="16" className="fill-deck-pop" />
      <path d="M123 40 L128 45 L138 35" className="stroke-deck-white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Escudo de seguridad RA3 isométrico para Better Auth + JWT + RBAC.
 */
export function IsometricSecurityShield({ className }: AssetProps): JSX.Element {
  return (
    <svg
      viewBox="0 0 220 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="110" cy="100" r="78" className="fill-deck-ice stroke-deck-ice-strong" strokeWidth="2" />
      <circle cx="110" cy="100" r="56" className="stroke-deck-cobalt/30" strokeWidth="2" strokeDasharray="6 6" />
      <path
        d="M110 38 L160 58 V102 C160 134 138 156 110 166 C82 156 60 134 60 102 V58 L110 38 Z"
        className="fill-deck-cobalt"
      />
      <path
        d="M110 50 L148 65 V101 C148 126 131 144 110 152 C89 144 72 126 72 101 V65 L110 50 Z"
        className="fill-deck-cobalt-deep"
      />
      <rect x="94" y="92" width="32" height="26" rx="5" className="fill-deck-white" />
      <path
        d="M100 92 V84 C100 78.5 104.5 74 110 74 C115.5 74 120 78.5 120 84 V92"
        className="stroke-deck-white"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="110" cy="105" r="3.5" className="fill-deck-pop" />
    </svg>
  );
}

/**
 * Puente isométrico de interoperabilidad entre Python (requests+zeep) y Cloudflare Edge.
 */
export function IsometricPolyglotBridge({ className }: AssetProps): JSX.Element {
  return (
    <svg
      viewBox="0 0 320 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Bloque izquierdo: Python */}
      <path d="M64 96 L116 120 L64 144 L12 120 Z" className="fill-deck-ice-strong" />
      <rect x="28" y="42" width="72" height="58" rx="12" className="fill-deck-ink" />
      <text x="64" y="68" textAnchor="middle" className="fill-deck-sky font-mono text-[11px] font-bold">
        PYTHON
      </text>
      <text x="64" y="84" textAnchor="middle" className="fill-deck-white/80 font-mono text-[9px]">
        requests+zeep
      </text>

      {/* Arco de comunicación REST / SOAP */}
      <path
        d="M104 62 Q160 20 216 62"
        className="stroke-deck-cobalt"
        strokeWidth="3"
        strokeDasharray="5 5"
        fill="none"
      />
      <path
        d="M104 82 Q160 122 216 82"
        className="stroke-deck-pop"
        strokeWidth="3"
        fill="none"
      />
      <rect x="132" y="24" width="56" height="20" rx="10" className="fill-deck-cobalt" />
      <text x="160" y="38" textAnchor="middle" className="fill-deck-white font-mono text-[9px] font-bold">
        JWT+JSON
      </text>
      <rect x="132" y="96" width="56" height="20" rx="10" className="fill-deck-pop" />
      <text x="160" y="110" textAnchor="middle" className="fill-deck-white font-mono text-[9px] font-bold">
        SOAP/WSDL
      </text>

      {/* Bloque derecho: Edge Worker */}
      <path d="M256 96 L308 120 L256 144 L204 120 Z" className="fill-deck-ice-strong" />
      <rect x="220" y="42" width="72" height="58" rx="12" className="fill-deck-cobalt" />
      <text x="256" y="68" textAnchor="middle" className="fill-deck-white font-mono text-[11px] font-bold">
        WORKER
      </text>
      <text x="256" y="84" textAnchor="middle" className="fill-deck-ice font-mono text-[9px]">
        REST + SOAP
      </text>
    </svg>
  );
}

/**
 * Representación animada de los bindings reales de Cloudflare en wrangler.jsonc:
 * Worker central (src/worker.ts) conectado a DB (D1), SESSION (KV) y BUCKET_MULTIMEDIA (R2).
 */
export function EdgeBindingsVisual({ className }: AssetProps): JSX.Element {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 380 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Conectores desde Worker central */}
      <path
        d="M110 105 L215 44 M110 105 L220 105 M110 105 L215 166"
        className="stroke-deck-cobalt/35"
        strokeWidth="3"
        strokeDasharray="6 5"
      />

      {!reduce && (
        <>
          <motion.circle
            r="4.5"
            className="fill-deck-cobalt"
            animate={{ cx: [110, 215], cy: [105, 44], opacity: [0, 1, 0] }}
            transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            r="4.5"
            className="fill-deck-sky"
            animate={{ cx: [110, 220], cy: [105, 105], opacity: [0, 1, 0] }}
            transition={{ duration: 1.8, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            r="4.5"
            className="fill-deck-pop"
            animate={{ cx: [110, 215], cy: [105, 166], opacity: [0, 1, 0] }}
            transition={{ duration: 2.2, delay: 1.0, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      )}

      {/* Nodo izquierdo: Cloudflare Worker */}
      <path d="M68 134 L126 160 L68 186 L10 160 Z" className="fill-deck-ice-strong" />
      <rect x="20" y="64" width="96" height="74" rx="14" className="fill-deck-cobalt" />
      <text x="68" y="92" textAnchor="middle" className="fill-deck-white font-deck-display text-[15px] font-black uppercase">
        WORKER
      </text>
      <text x="68" y="109" textAnchor="middle" className="fill-deck-ice font-mono text-[9px]">
        src/worker.ts
      </text>
      <rect x="34" y="118" width="68" height="12" rx="6" className="fill-deck-cobalt-deep" />
      <text x="68" y="127" textAnchor="middle" className="fill-deck-sky font-mono text-[8px] font-bold">
        cloudflare:workers
      </text>

      {/* Binding 1: DB (D1) */}
      <rect x="215" y="18" width="150" height="50" rx="12" className="fill-deck-white stroke-deck-cobalt/30" strokeWidth="2" />
      <rect x="225" y="29" width="28" height="28" rx="8" className="fill-deck-cobalt" />
      <text x="239" y="47" textAnchor="middle" className="fill-deck-white font-mono text-[10px] font-bold">
        D1
      </text>
      <text x="262" y="39" className="fill-deck-ink font-mono text-[10px] font-bold">
        env.DB
      </text>
      <text x="262" y="54" className="fill-deck-ink-muted font-sans text-[10px]">
        motored360-db (10 tablas)
      </text>

      {/* Binding 2: SESSION (KV) */}
      <rect x="215" y="80" width="150" height="50" rx="12" className="fill-deck-white stroke-deck-sky/50" strokeWidth="2" />
      <rect x="225" y="91" width="28" height="28" rx="8" className="fill-deck-sky" />
      <text x="239" y="109" textAnchor="middle" className="fill-deck-ink font-mono text-[10px] font-bold">
        KV
      </text>
      <text x="262" y="101" className="fill-deck-ink font-mono text-[10px] font-bold">
        env.SESSION
      </text>
      <text x="262" y="116" className="fill-deck-ink-muted font-sans text-[10px]">
        Sesiones distribuidas Edge
      </text>

      {/* Binding 3: BUCKET_MULTIMEDIA (R2) */}
      <rect x="215" y="142" width="150" height="50" rx="12" className="fill-deck-white stroke-deck-pop/40" strokeWidth="2" />
      <rect x="225" y="153" width="28" height="28" rx="8" className="fill-deck-pop" />
      <text x="239" y="171" textAnchor="middle" className="fill-deck-white font-mono text-[10px] font-bold">
        R2
      </text>
      <text x="262" y="163" className="fill-deck-ink font-mono text-[10px] font-bold">
        BUCKET_MULTIMEDIA
      </text>
      <text x="262" y="178" className="fill-deck-ink-muted font-sans text-[10px]">
        motored360-multimedia
      </text>
    </svg>
  );
}
