import { useState, type JSX } from 'react';
import clsx from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import {
  CheckCircle2,
  Database,
  Layers,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';
import { TechBrandIcon } from '../assets/TechBrandIcons';

function RenderClientServerSvg({ reduce }: { reduce: boolean }): JSX.Element {
  return (
    <div className="overflow-hidden rounded-2xl border border-deck-ice-strong bg-deck-white p-3">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="font-mono text-[11px] font-bold tracking-wider text-deck-cobalt uppercase">
          Interacción Cliente ↔ Servidor · Renderizado
        </span>
        <span className="font-mono text-[10px] text-deck-ink-muted">
          Comparación visual de viajes de red y carga útil
        </span>
      </div>
      <svg
        viewBox="0 0 920 265"
        className="h-auto w-full"
        role="img"
        aria-label="Comparación animada de interacciones Cliente y Servidor en renderizado SPA frente a Astro 7 SSR"
      >
        {/* Panel Izquierdo: SPA / CSR (3 viajes secuenciales) */}
        <rect x="10" y="10" width="438" height="245" rx="18" className="fill-deck-ice/80 stroke-deck-pop/35" strokeWidth="2" />
        <text x="229" y="34" textAnchor="middle" className="fill-deck-pop font-mono text-[10px] font-bold">
          CONVENCIONAL · SPA / CSR (3 VIAJES WATERFALL)
        </text>

        {/* Líneas de vida izquierda */}
        <line x1="86" y1="74" x2="86" y2="222" className="stroke-deck-ink/20" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="372" y1="74" x2="372" y2="222" className="stroke-deck-ink/20" strokeWidth="2" strokeDasharray="4 4" />

        <rect x="34" y="48" width="104" height="26" rx="8" className="fill-deck-white stroke-deck-pop/45" strokeWidth="1.5" />
        <text x="86" y="65" textAnchor="middle" className="fill-deck-ink font-mono text-[10px] font-bold">
          CLIENTE
        </text>

        <rect x="320" y="48" width="104" height="26" rx="8" className="fill-deck-ink" />
        <text x="372" y="65" textAnchor="middle" className="fill-deck-white font-mono text-[10px] font-bold">
          SERVIDOR
        </text>

        {[
          { y: 102, texto: '1. GET /  →  HTML vacío (<div id="root">)', delay: 0 },
          { y: 150, texto: '2. GET app.js  →  Bundle JS pesado (100%)', delay: 0.55 },
          { y: 198, texto: '3. GET /api/motos  →  JSON → Recién pinta UI', delay: 1.1 },
        ].map((viaje) => (
          <g key={viaje.texto}>
            <line x1="94" y1={viaje.y} x2="364" y2={viaje.y} className="stroke-deck-pop/45" strokeWidth="2.5" />
            <text x="229" y={viaje.y - 9} textAnchor="middle" className="fill-deck-ink font-mono text-[9px] font-semibold">
              {viaje.texto}
            </text>
            {!reduce && (
              <motion.circle
                r="5.5"
                className="fill-deck-pop"
                animate={{ cx: [94, 364, 94], cy: [viaje.y, viaje.y, viaje.y] }}
                transition={{ duration: 1.9, delay: viaje.delay, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
          </g>
        ))}

        <text x="229" y="241" textAnchor="middle" className="fill-deck-pop font-mono text-[9px] font-bold">
          3 idas y vueltas · El navegador espera en blanco
        </text>

        {/* Panel Derecho: MOTORED 360 Astro 7 SSR + Islas (1 solo viaje) */}
        <rect x="472" y="10" width="438" height="245" rx="18" className="fill-deck-cobalt-deep stroke-deck-sky/45" strokeWidth="2" />
        <text x="691" y="34" textAnchor="middle" className="fill-deck-sky font-mono text-[10px] font-bold">
          MOTORED 360 · ASTRO 7 SSR + ISLAS (1 VIAJE)
        </text>

        {/* Líneas de vida derecha */}
        <line x1="548" y1="74" x2="548" y2="222" className="stroke-deck-white/25" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="834" y1="74" x2="834" y2="222" className="stroke-deck-white/25" strokeWidth="2" strokeDasharray="4 4" />

        <rect x="496" y="48" width="104" height="26" rx="8" className="fill-deck-white" />
        <text x="548" y="65" textAnchor="middle" className="fill-deck-cobalt font-mono text-[10px] font-bold">
          CLIENTE
        </text>

        <rect x="782" y="48" width="104" height="26" rx="8" className="fill-deck-cobalt stroke-deck-sky" strokeWidth="1.5" />
        <text x="834" y="65" textAnchor="middle" className="fill-deck-white font-mono text-[10px] font-bold">
          EDGE + D1
        </text>

        {/* Petición única */}
        <line x1="556" y1="102" x2="826" y2="102" className="stroke-deck-sky" strokeWidth="2.5" />
        <text x="691" y="93" textAnchor="middle" className="fill-deck-ice font-mono text-[9px] font-semibold">
          1. GET /inventario (petición única al Edge)
        </text>
        {!reduce && (
          <motion.circle
            r="5.5"
            className="fill-deck-sky"
            animate={{ cx: [556, 826], cy: [102, 102] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
          />
        )}

        {/* Proceso interno en Edge + D1 */}
        <rect x="688" y="128" width="204" height="36" rx="10" className="fill-deck-cobalt stroke-deck-sky" strokeWidth="1.5" />
        <text x="790" y="150" textAnchor="middle" className="fill-deck-white font-mono text-[9px] font-bold">
          Edge SSR + D1 local (~14 ms)
        </text>

        {/* Respuesta directa lista */}
        <line x1="826" y1="198" x2="556" y2="198" className="stroke-deck-white" strokeWidth="2.5" />
        <text x="691" y="189" textAnchor="middle" className="fill-deck-sky font-mono text-[9px] font-bold">
          2. HTML completo (0 KB JS) + micro-isla React 19
        </text>
        {!reduce && (
          <motion.circle
            r="5.5"
            className="fill-deck-white"
            animate={{ cx: [826, 556], cy: [198, 198] }}
            transition={{ duration: 1.2, delay: 0.55, repeat: Infinity, ease: 'easeOut' }}
          />
        )}

        <text x="691" y="241" textAnchor="middle" className="fill-deck-sky font-mono text-[9px] font-bold">
          1 solo viaje al servidor · Contenido visible al instante
        </text>
      </svg>
    </div>
  );
}

function RpcClientServerSvg({ reduce }: { reduce: boolean }): JSX.Element {
  return (
    <div className="overflow-hidden rounded-2xl border border-deck-ice-strong bg-deck-white p-3">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="font-mono text-[11px] font-bold tracking-wider text-deck-cobalt uppercase">
          Interacción Cliente ↔ Servidor · fetch() Manual vs Astro Actions (RPC)
        </span>
        <span className="font-mono text-[10px] text-deck-ink-muted">
          Diferencia en contrato, validación y seguridad en la frontera
        </span>
      </div>
      <svg
        viewBox="0 0 920 265"
        className="h-auto w-full"
        role="img"
        aria-label="Comparación animada de interacciones Cliente y Servidor entre fetch manual y Astro Actions RPC"
      >
        {/* Panel Izquierdo: fetch() manual */}
        <rect x="10" y="10" width="438" height="245" rx="18" className="fill-deck-ice/80 stroke-deck-pop/35" strokeWidth="2" />
        <text x="229" y="34" textAnchor="middle" className="fill-deck-pop font-mono text-[10px] font-bold">
          CONVENCIONAL · FETCH() MANUAL SIN CONTRATO
        </text>

        <line x1="86" y1="74" x2="86" y2="222" className="stroke-deck-ink/20" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="372" y1="74" x2="372" y2="222" className="stroke-deck-ink/20" strokeWidth="2" strokeDasharray="4 4" />

        <rect x="34" y="48" width="104" height="26" rx="8" className="fill-deck-white stroke-deck-pop/45" strokeWidth="1.5" />
        <text x="86" y="65" textAnchor="middle" className="fill-deck-ink font-mono text-[10px] font-bold">
          CLIENTE
        </text>

        <rect x="320" y="48" width="104" height="26" rx="8" className="fill-deck-ink" />
        <text x="372" y="65" textAnchor="middle" className="fill-deck-white font-mono text-[10px] font-bold">
          SERVIDOR
        </text>

        <line x1="94" y1="102" x2="364" y2="102" className="stroke-deck-pop/55" strokeWidth="2.5" />
        <text x="229" y="93" textAnchor="middle" className="fill-deck-ink font-mono text-[9px] font-semibold">
          POST /api/inventario (JSON.stringify sin tipos)
        </text>
        {!reduce && (
          <motion.circle
            r="5.5"
            className="fill-deck-pop"
            animate={{ cx: [94, 364], cy: [102, 102] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        <rect x="228" y="128" width="204" height="36" rx="10" className="fill-deck-white stroke-deck-pop" strokeWidth="1.5" />
        <text x="330" y="150" textAnchor="middle" className="fill-deck-pop font-mono text-[9px] font-bold">
          Validación dispersa · Sin tipos compartidos
        </text>

        <line x1="364" y1="198" x2="94" y2="198" className="stroke-deck-pop/55" strokeWidth="2.5" />
        <text x="229" y="189" textAnchor="middle" className="fill-deck-pop font-mono text-[9px] font-bold">
          JSON crudo → res.json() as any (riesgo runtime)
        </text>
        {!reduce && (
          <motion.circle
            r="5.5"
            className="fill-deck-ink"
            animate={{ cx: [364, 94], cy: [198, 198] }}
            transition={{ duration: 1.5, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        <text x="229" y="241" textAnchor="middle" className="fill-deck-pop font-mono text-[9px] font-bold">
          URLs hardcoded · Errores descubiertos en producción
        </text>

        {/* Panel Derecho: Astro Actions RPC */}
        <rect x="472" y="10" width="438" height="245" rx="18" className="fill-deck-cobalt-deep stroke-deck-sky/45" strokeWidth="2" />
        <text x="691" y="34" textAnchor="middle" className="fill-deck-sky font-mono text-[10px] font-bold">
          MOTORED 360 · ASTRO ACTIONS (RPC TIPADO)
        </text>

        <line x1="548" y1="74" x2="548" y2="222" className="stroke-deck-white/25" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="834" y1="74" x2="834" y2="222" className="stroke-deck-white/25" strokeWidth="2" strokeDasharray="4 4" />

        <rect x="492" y="48" width="112" height="26" rx="8" className="fill-deck-white" />
        <text x="548" y="65" textAnchor="middle" className="fill-deck-cobalt font-mono text-[10px] font-bold">
          ISLA REACT 19
        </text>

        <rect x="768" y="48" width="128" height="26" rx="8" className="fill-deck-cobalt stroke-deck-sky" strokeWidth="1.5" />
        <text x="832" y="65" textAnchor="middle" className="fill-deck-white font-mono text-[10px] font-bold">
          ACTION + ZOD + D1
        </text>

        <line x1="556" y1="102" x2="826" y2="102" className="stroke-deck-sky" strokeWidth="2.5" />
        <text x="691" y="93" textAnchor="middle" className="fill-deck-ice font-mono text-[9px] font-semibold">
          actions.inventario.crear(datos) · Llamada RPC
        </text>
        {!reduce && (
          <motion.circle
            r="5.5"
            className="fill-deck-sky"
            animate={{ cx: [556, 826], cy: [102, 102] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        <rect x="664" y="128" width="230" height="36" rx="10" className="fill-deck-cobalt stroke-deck-sky" strokeWidth="1.5" />
        <text x="779" y="150" textAnchor="middle" className="fill-deck-white font-mono text-[9px] font-bold">
          Zod v4 + requerirRol() + Servicio + D1
        </text>

        <line x1="826" y1="198" x2="556" y2="198" className="stroke-deck-white" strokeWidth="2.5" />
        <text x="691" y="189" textAnchor="middle" className="fill-deck-sky font-mono text-[9px] font-bold">
          {'{ data, error } 100% tipado en IDE'}
        </text>
        {!reduce && (
          <motion.circle
            r="5.5"
            className="fill-deck-white"
            animate={{ cx: [826, 556], cy: [198, 198] }}
            transition={{ duration: 1.4, delay: 0.65, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        <text x="691" y="241" textAnchor="middle" className="fill-deck-sky font-mono text-[9px] font-bold">
          Cero URLs manuales · Contrato validado cliente ↔ servidor
        </text>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. AstroActionsBlueprint — Lámina 06: Astro 7 SSR + React 19 + Actions     */
/* -------------------------------------------------------------------------- */
export function AstroActionsBlueprint(): JSX.Element {
  const reduce = useReducedMotion();
  const [vista, setVista] = useState<'islas' | 'actions'>('islas');
  const [ciclo, setCiclo] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Vistas de Astro 7 y React 19" className="flex flex-wrap gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={vista === 'islas'}
            onClick={() => setVista('islas')}
            className={clsx(
              'inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold transition-colors',
              vista === 'islas'
                ? 'bg-deck-cobalt text-deck-white shadow-sm'
                : 'bg-deck-ice text-deck-ink hover:bg-deck-ice-strong',
            )}
          >
            <TechBrandIcon id="astro" className="size-3.5" />
            SPA Tradicional vs Islas Astro 7
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={vista === 'actions'}
            onClick={() => setVista('actions')}
            className={clsx(
              'inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold transition-colors',
              vista === 'actions'
                ? 'bg-deck-cobalt text-deck-white shadow-sm'
                : 'bg-deck-ice text-deck-ink hover:bg-deck-ice-strong',
            )}
          >
            <TechBrandIcon id="react" className="size-3.5" />
            Flujo RPC · Astro Actions
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCiclo((prev) => prev + 1)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-deck-cobalt/25 bg-deck-white px-3.5 text-xs font-bold text-deck-cobalt shadow-xs transition-colors hover:bg-deck-ice"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            {vista === 'islas' ? 'Reproducir Carrera de Renderizado' : 'Reproducir Flujo RPC'}
          </button>
          <span className="rounded-full bg-deck-ice px-3 py-1 font-mono text-[10px] font-bold text-deck-cobalt">
            output: &quot;server&quot; · Páginas &lt; 150 LOC
          </span>
        </div>
      </div>

      {vista === 'islas' ? (
        <div key={ciclo} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Renderizado Convencional (SPA / CSR) */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-deck-pop/30 bg-deck-ice/70 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-deck-display text-xl font-black text-deck-ink uppercase">
                  Renderizado Convencional · SPA / CSR
                </span>
                <span className="rounded-full bg-deck-pop/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-deck-pop">
                  4 pasos bloqueantes
                </span>
              </div>

              {/* Mini navegador SVG animado: pantalla en blanco -> JS -> fetch -> hidratación tardía */}
              <div className="overflow-hidden rounded-xl border border-deck-pop/20 bg-deck-white p-3">
                <div className="mb-2 flex items-center justify-between border-b border-deck-ice pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-deck-pop" />
                    <span className="size-2 rounded-full bg-deck-ice-strong" />
                    <span className="size-2 rounded-full bg-deck-ice-strong" />
                    <span className="ml-1 font-mono text-[10px] text-deck-ink-muted">
                      navegador · cliente.js
                    </span>
                  </div>
                  <span className="font-mono text-[10px] font-bold text-deck-pop">
                    Pantalla útil ~ 1.8 s+
                  </span>
                </div>

                <div className="relative h-28 overflow-hidden rounded-lg bg-deck-canvas p-2.5">
                  {/* Estado inicial vacío / spinner */}
                  <motion.div
                    initial={reduce ? false : { opacity: 1 }}
                    animate={{ opacity: reduce ? 0.15 : [1, 1, 0] }}
                    transition={{
                      duration: reduce ? 0 : 1.7,
                      times: [0, 0.72, 1],
                      ease: 'easeOut',
                    }}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-deck-canvas"
                  >
                    <div className="size-5 rounded-full border-2 border-deck-pop border-t-transparent animate-spin" />
                    <span className="font-mono text-[10px] font-bold text-deck-pop">
                      &lt;div id=&quot;root&quot;&gt;&lt;/div&gt; vacío · bajando bundle JS...
                    </span>
                  </motion.div>

                  {/* Contenido tardío tras descargar JS + fetch */}
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: reduce ? 0 : 0.35,
                      delay: reduce ? 0 : 1.55,
                      ease: 'easeOut',
                    }}
                    className="flex h-full flex-col justify-between gap-1.5"
                  >
                    <div className="flex items-center justify-between rounded bg-deck-pop/15 px-2.5 py-1">
                      <span className="font-mono text-[10px] font-bold text-deck-pop">
                        Navbar (re-hidratado con JS)
                      </span>
                      <span className="font-mono text-[9px] text-deck-pop">JS pesado</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="rounded bg-deck-pop/10 p-1.5 font-mono text-[9px] text-deck-ink-muted">
                        Tarjeta estática · hidratada
                      </div>
                      <div className="rounded bg-deck-pop p-1.5 font-mono text-[9px] font-bold text-deck-white">
                        Panel vivo + API fetch()
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* 4 fases secuenciales bloqueantes */}
              <div className="flex flex-col gap-1.5">
                {[
                  {
                    paso: '1. HTML vacío',
                    detalle: 'Solo llega <div id="root"></div> sin contenido visible',
                    ms: '0.3 s',
                    delay: 0.08,
                  },
                  {
                    paso: '2. Descarga bundle JS',
                    detalle: 'El usuario espera mientras baja y parsea todo el framework',
                    ms: '0.9 s',
                    delay: 0.5,
                  },
                  {
                    paso: '3. Client fetch() API',
                    detalle: 'Recién pide los datos al backend remoto desde el navegador',
                    ms: '1.4 s',
                    delay: 0.95,
                  },
                  {
                    paso: '4. Hidratación 100%',
                    detalle: 'Re-hidrata Navbar, Footer y textos aunque no tengan estado',
                    ms: '1.8 s',
                    delay: 1.45,
                  },
                ].map((fase) => (
                  <motion.div
                    key={fase.paso}
                    initial={reduce ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: reduce ? 0 : 0.28, delay: reduce ? 0 : fase.delay }}
                    className="flex items-center justify-between gap-2 rounded-lg bg-deck-white px-3 py-1.5 text-[11px]"
                  >
                    <div className="min-w-0">
                      <span className="font-bold text-deck-pop">{fase.paso}: </span>
                      <span className="text-deck-ink-muted">{fase.detalle}</span>
                    </div>
                    <span className="shrink-0 rounded bg-deck-pop/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-deck-pop">
                      {fase.ms}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Stack MOTORED 360 (Astro 7 SSR + React 19 Islands) */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl bg-deck-cobalt p-4 text-deck-white">
              <div className="flex items-center justify-between gap-2">
                <span className="font-deck-display text-xl font-black uppercase">
                  MOTORED 360 · Astro 7 SSR + Islas
                </span>
                <span className="rounded-full bg-deck-sky px-2.5 py-0.5 font-mono text-[10px] font-bold text-deck-ink">
                  Hidratación Selectiva
                </span>
              </div>

              {/* Mini navegador SVG animado: HTML listo en Edge al instante + isla quirúrgica */}
              <div className="overflow-hidden rounded-xl border border-deck-white/20 bg-deck-cobalt-deep p-3">
                <div className="mb-2 flex items-center justify-between border-b border-deck-white/15 pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-deck-sky" />
                    <span className="size-2 rounded-full bg-deck-white/40" />
                    <span className="size-2 rounded-full bg-deck-white/40" />
                    <span className="ml-1 font-mono text-[10px] text-deck-ice">
                      Edge Worker · HTML streaming
                    </span>
                  </div>
                  <span className="rounded bg-deck-sky px-2 py-0.5 font-mono text-[10px] font-bold text-deck-ink">
                    Primer pintado ~ 0.15 s
                  </span>
                </div>

                <div className="flex h-28 flex-col justify-between gap-1.5 rounded-lg bg-deck-cobalt/70 p-2.5">
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduce ? 0 : 0.22, delay: reduce ? 0 : 0.05 }}
                    className="flex items-center justify-between rounded bg-deck-white/15 px-2.5 py-1"
                  >
                    <span className="font-mono text-[10px] font-semibold">
                      LayoutBase + Navbar.astro
                    </span>
                    <span className="rounded bg-deck-white px-1.5 py-0.5 font-mono text-[9px] font-bold text-deck-cobalt">
                      SSR · 0 KB JS
                    </span>
                  </motion.div>

                  <div className="grid grid-cols-2 gap-1.5">
                    <motion.div
                      initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: reduce ? 0 : 0.24, delay: reduce ? 0 : 0.12 }}
                      className="flex flex-col justify-between rounded bg-deck-white/12 p-1.5"
                    >
                      <span className="font-mono text-[9px] text-deck-ice">Hero + Catálogo</span>
                      <span className="font-mono text-[9px] font-bold text-deck-sky">
                        HTML puro · 0 KB JS
                      </span>
                    </motion.div>

                    <motion.div
                      initial={reduce ? false : { opacity: 0.65, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: reduce ? 0 : 0.28, delay: reduce ? 0 : 0.38 }}
                      className="flex flex-col justify-between rounded border border-deck-sky bg-deck-white p-1.5 text-deck-cobalt"
                    >
                      <span className="inline-flex items-center gap-1 font-mono text-[9px] font-bold">
                        <Zap className="size-3 text-deck-pop" aria-hidden="true" />
                        Isla React 19
                      </span>
                      <span className="font-mono text-[9px] font-bold text-deck-pop">
                        client:load · solo aquí
                      </span>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* 3 fases rápidas */}
              <div className="flex flex-col gap-1.5">
                {[
                  {
                    paso: '1. Edge SSR + D1',
                    detalle: 'Astro consulta D1 local y arma HTML completo antes de responder',
                    ms: '0.08 s',
                    delay: 0.06,
                  },
                  {
                    paso: '2. Pintado instantáneo',
                    detalle: 'Navbar, tarjetas y layout son visibles de inmediato con 0 KB JS',
                    ms: '0.15 s',
                    delay: 0.2,
                  },
                  {
                    paso: '3. Isla React 19',
                    detalle: 'Solo hidrata el componente interactivo sin tocar el DOM estático',
                    ms: '0.42 s',
                    delay: 0.38,
                  },
                ].map((fase) => (
                  <motion.div
                    key={fase.paso}
                    initial={reduce ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: reduce ? 0 : 0.25, delay: reduce ? 0 : fase.delay }}
                    className="flex items-center justify-between gap-2 rounded-lg bg-deck-cobalt-deep px-3 py-1.5 text-[11px]"
                  >
                    <div className="min-w-0">
                      <span className="font-bold text-deck-sky">{fase.paso}: </span>
                      <span className="text-deck-ice">{fase.detalle}</span>
                    </div>
                    <span className="shrink-0 rounded bg-deck-sky px-1.5 py-0.5 font-mono text-[10px] font-bold text-deck-ink">
                      {fase.ms}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <RenderClientServerSvg reduce={Boolean(reduce)} />

          {/* Carrera comparativa de tiempo hasta contenido visible */}
          <div className="rounded-2xl border border-deck-ice-strong bg-deck-white p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold tracking-wider text-deck-cobalt uppercase">
                Carrera de Tiempo hasta Contenido Visible (FCP + Interactivo)
              </span>
              <span className="font-mono text-[10px] text-deck-ink-muted">
                Cero manipulación imperativa del DOM · React 19 aislado
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[170px_1fr_92px]">
                <span className="text-xs font-bold text-deck-cobalt">
                  MOTORED 360 (Edge SSR)
                </span>
                <div className="h-3 overflow-hidden rounded-full bg-deck-ice">
                  <motion.div
                    initial={reduce ? false : { scaleX: 0 }}
                    animate={{ scaleX: 0.24 }}
                    transition={{ duration: reduce ? 0 : 0.45, ease: 'easeOut' }}
                    className="h-full w-full origin-left rounded-full bg-deck-cobalt"
                  />
                </div>
                <span className="text-right font-mono text-[11px] font-bold text-deck-cobalt">
                  ~0.15s – 0.42s
                </span>
              </div>

              <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[170px_1fr_92px]">
                <span className="text-xs font-semibold text-deck-pop">
                  SPA Convencional (CSR)
                </span>
                <div className="h-3 overflow-hidden rounded-full bg-deck-ice">
                  <motion.div
                    initial={reduce ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: reduce ? 0 : 1.75, ease: 'easeOut' }}
                    className="h-full w-full origin-left rounded-full bg-deck-pop"
                  />
                </div>
                <span className="text-right font-mono text-[11px] font-bold text-deck-pop">
                  ~1.80s+ (4 pasos)
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div key={ciclo} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Enfoque Convencional: fetch() Manual sin Contrato */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-deck-pop/30 bg-deck-ice/70 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-deck-display text-xl font-black text-deck-ink uppercase">
                  Enfoque Convencional · fetch() Manual sin Contrato
                </span>
                <span className="rounded-full bg-deck-pop/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-deck-pop">
                  Riesgo de desfase
                </span>
              </div>

              {/* Mini tarjeta de código/red manual con alerta animada */}
              <div className="overflow-hidden rounded-xl border border-deck-pop/20 bg-deck-ink p-3 text-deck-white">
                <div className="mb-2 flex items-center justify-between border-b border-deck-white/15 pb-2">
                  <span className="font-mono text-[10px] text-deck-ice">
                    cliente/panel.tsx · petición manual
                  </span>
                  <motion.span
                    initial={reduce ? false : { opacity: 0.45, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: reduce ? 0 : 0.35, delay: reduce ? 0 : 0.95 }}
                    className="rounded-full bg-deck-pop px-2 py-0.5 font-mono text-[9px] font-bold text-deck-white"
                  >
                    Error silencioso en runtime
                  </motion.span>
                </div>

                <pre className="overflow-x-auto font-mono text-[10px] leading-relaxed text-deck-ice">
                  <code>{`const res = await fetch('/api/inventario', {\n  method: 'POST',\n  body: JSON.stringify(payload),\n});\nconst data = (await res.json()) as any;`}</code>
                </pre>
              </div>

              {/* 4 pasos secuenciales del enfoque manual */}
              <div className="flex flex-col gap-1.5">
                {[
                  {
                    paso: '1. URL manual',
                    detalle: 'Rutas hardcoded que se rompen si cambia el endpoint',
                    estado: 'Frágil',
                    delay: 0.08,
                  },
                  {
                    paso: '2. JSON sin validar',
                    detalle: 'Body enviado sin garantía de tipos entre cliente y servidor',
                    estado: 'Ciego',
                    delay: 0.36,
                  },
                  {
                    paso: '3. Casting inseguro',
                    detalle: 'as any oculta errores de contrato hasta producción',
                    estado: 'Falla tarde',
                    delay: 0.64,
                  },
                  {
                    paso: '4. Boilerplate repetido',
                    detalle: 'Headers, serialización y manejo de errores en cada llamada',
                    estado: '+Código',
                    delay: 0.92,
                  },
                ].map((item) => (
                  <motion.div
                    key={item.paso}
                    initial={reduce ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: reduce ? 0 : 0.28, delay: reduce ? 0 : item.delay }}
                    className="flex items-center justify-between gap-2 rounded-lg bg-deck-white px-3 py-1.5 text-[11px]"
                  >
                    <div className="min-w-0">
                      <span className="font-bold text-deck-pop">{item.paso}: </span>
                      <span className="text-deck-ink-muted">{item.detalle}</span>
                    </div>
                    <span className="shrink-0 rounded bg-deck-pop/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-deck-pop">
                      {item.estado}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* MOTORED 360: Flujo RPC con Astro Actions */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl bg-deck-cobalt p-4 text-deck-white">
              <div className="flex items-center justify-between gap-2">
                <span className="font-deck-display text-xl font-black uppercase">
                  MOTORED 360 · Flujo RPC con Astro Actions
                </span>
                <span className="rounded-full bg-deck-sky px-2.5 py-0.5 font-mono text-[10px] font-bold text-deck-ink">
                  Tipado End-to-End
                </span>
              </div>

              {/* Mini tarjeta de flujo RPC animado */}
              <div className="overflow-hidden rounded-xl border border-deck-white/20 bg-deck-cobalt-deep p-3">
                <div className="mb-2 flex items-center justify-between border-b border-deck-white/15 pb-2">
                  <code className="font-mono text-[10px] font-bold text-deck-sky">
                    await actions.inventario.crear(datos)
                  </code>
                  <span className="rounded-full bg-deck-white px-2 py-0.5 font-mono text-[9px] font-bold text-deck-cobalt">
                    RPC + Zod v4
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                  {[
                    { etapa: 'Isla React 19', sub: 'Invoca función', delay: 0.06 },
                    { etapa: 'defineAction()', sub: 'Contrato RPC', delay: 0.24 },
                    { etapa: 'Zod v4 + RBAC', sub: 'requerirRol()', delay: 0.42 },
                    { etapa: 'Servicio + D1', sub: 'Retorno tipado', delay: 0.6 },
                  ].map((etapa) => (
                    <motion.div
                      key={etapa.etapa}
                      initial={reduce ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: reduce ? 0 : 0.26, delay: reduce ? 0 : etapa.delay }}
                      className="rounded-lg border border-deck-white/15 bg-deck-white/10 p-2"
                    >
                      <p className="font-mono text-[9px] font-bold text-deck-sky">{etapa.etapa}</p>
                      <p className="mt-0.5 font-mono text-[9px] text-deck-ice">{etapa.sub}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* 4 pasos secuenciales del flujo RPC tipado */}
              <div className="flex flex-col gap-1.5">
                {[
                  {
                    paso: '1. Llamada RPC tipada',
                    detalle: 'Se invoca como función normal; cero URLs escritas a mano',
                    estado: '0 URLs',
                    delay: 0.08,
                  },
                  {
                    paso: '2. Contrato vivo',
                    detalle: 'Autocompletado exacto de entrada y salida cliente ↔ servidor',
                    estado: 'TS estricto',
                    delay: 0.28,
                  },
                  {
                    paso: '3. Frontera Zod v4 + RBAC',
                    detalle: 'Valida esquema y requerirRol() antes de tocar negocio',
                    estado: 'RA3',
                    delay: 0.48,
                  },
                  {
                    paso: '4. Retorno D1 tipado',
                    detalle: 'Respuesta estructurada y segura lista para la isla React 19',
                    estado: 'Seguro',
                    delay: 0.68,
                  },
                ].map((item) => (
                  <motion.div
                    key={item.paso}
                    initial={reduce ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: reduce ? 0 : 0.26, delay: reduce ? 0 : item.delay }}
                    className="flex items-center justify-between gap-2 rounded-lg bg-deck-cobalt-deep px-3 py-1.5 text-[11px]"
                  >
                    <div className="min-w-0">
                      <span className="font-bold text-deck-sky">{item.paso}: </span>
                      <span className="text-deck-ice">{item.detalle}</span>
                    </div>
                    <span className="shrink-0 rounded bg-deck-sky px-1.5 py-0.5 font-mono text-[10px] font-bold text-deck-ink">
                      {item.estado}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <RpcClientServerSvg reduce={Boolean(reduce)} />

          {/* Barra comparativa: Seguridad de Contrato & Esfuerzo de Integración */}
          <div className="rounded-2xl border border-deck-ice-strong bg-deck-white p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold tracking-wider text-deck-cobalt uppercase">
                Seguridad de Contrato &amp; Esfuerzo de Integración
              </span>
              <span className="font-mono text-[10px] text-deck-ink-muted">
                Cero URLs manuales · Validación automática en la frontera
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[200px_1fr_140px]">
                <span className="text-xs font-bold text-deck-cobalt">
                  Astro Actions (RPC tipado)
                </span>
                <div className="h-3 overflow-hidden rounded-full bg-deck-ice">
                  <motion.div
                    initial={reduce ? false : { scaleX: 0 }}
                    animate={{ scaleX: 0.96 }}
                    transition={{ duration: reduce ? 0 : 0.65, ease: 'easeOut' }}
                    className="h-full w-full origin-left rounded-full bg-deck-cobalt"
                  />
                </div>
                <span className="text-right font-mono text-[11px] font-bold text-deck-cobalt">
                  100% tipado · 0 fetch manual
                </span>
              </div>

              <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[200px_1fr_140px]">
                <span className="text-xs font-semibold text-deck-pop">
                  fetch() Manual + as any
                </span>
                <div className="h-3 overflow-hidden rounded-full bg-deck-ice">
                  <motion.div
                    initial={reduce ? false : { scaleX: 0 }}
                    animate={{ scaleX: 0.28 }}
                    transition={{ duration: reduce ? 0 : 1.05, ease: 'easeOut' }}
                    className="h-full w-full origin-left rounded-full bg-deck-pop"
                  />
                </div>
                <span className="text-right font-mono text-[11px] font-bold text-deck-pop">
                  Contrato frágil · runtime
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. TailwindTiersBlueprint — Lámina 07: Tailwind CSS v4 por 3 Tiers         */
/* -------------------------------------------------------------------------- */
export function TailwindTiersBlueprint(): JSX.Element {
  const [modoSuperficie, setModoSuperficie] = useState<'oscuro' | 'claro'>('oscuro');

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
      {/* Diagrama de 3 Tiers */}
      <div className="flex flex-col gap-3">
        {[
          {
            tier: 'TIER 0 · Tokens & Escudo Móvil',
            archivo: 'src/styles/global.css (@theme)',
            detalle: 'Fuente única de verdad vía @tailwindcss/vite. Cero tailwind.config.js, piso 16px anti-zoom iOS y foco accesible WCAG AA.',
            tono: 'bg-deck-ink text-deck-white',
            badge: 'bg-deck-sky text-deck-ink',
          },
          {
            tier: 'TIER 1 · Primitivas Agnósticas',
            archivo: 'src/components/ui/*.astro',
            detalle: 'Button, Card, Badge, Navbar y AccesoDenegado con áreas táctiles mínimas de 44×44 px y cero hexadecimales fijos.',
            tono: 'bg-deck-cobalt text-deck-white',
            badge: 'bg-deck-white text-deck-cobalt',
          },
          {
            tier: 'TIER 2 · Islas React 19 & Exposición',
            archivo: 'src/components/motored/ · exponer/',
            detalle: 'Consumen exactamente las mismas utilidades Tailwind v4 usando clsx(). Prohibido CSS Modules o CSS-in-JS.',
            tono: 'bg-deck-ice text-deck-ink border border-deck-ice-strong',
            badge: 'bg-deck-cobalt text-deck-white',
          },
        ].map((item) => (
          <div key={item.tier} className={clsx('rounded-2xl p-4', item.tono)}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-deck-display text-lg font-black uppercase">{item.tier}</span>
              <code className={clsx('rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold', item.badge)}>
                {item.archivo}
              </code>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed opacity-90">{item.detalle}</p>
          </div>
        ))}
      </div>

      {/* Selector en vivo de tema gobernado por el mismo @theme */}
      <div className="flex flex-col gap-3 rounded-2xl border border-deck-ice-strong bg-deck-ice/75 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-deck-cobalt uppercase">
            <TechBrandIcon id="tailwind" className="size-4" />
            Mismo @theme en 2 superficies
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setModoSuperficie('oscuro')}
              className={clsx(
                'min-h-8 cursor-pointer rounded-full px-3 text-[10px] font-bold transition-colors',
                modoSuperficie === 'oscuro'
                  ? 'bg-deck-ink text-deck-white'
                  : 'bg-deck-white text-deck-ink-muted',
              )}
            >
              Panel Operativo
            </button>
            <button
              type="button"
              onClick={() => setModoSuperficie('claro')}
              className={clsx(
                'min-h-8 cursor-pointer rounded-full px-3 text-[10px] font-bold transition-colors',
                modoSuperficie === 'claro'
                  ? 'bg-deck-cobalt text-deck-white'
                  : 'bg-deck-white text-deck-ink-muted',
              )}
            >
              Deck Editorial
            </button>
          </div>
        </div>

        {/* Vista previa con tokens reales de global.css */}
        <div
          className={clsx(
            'rounded-xl border p-4 transition-colors duration-200',
            modoSuperficie === 'oscuro'
              ? 'border-border-accent bg-surface-card text-text-primary'
              : 'border-deck-ice-strong bg-deck-white text-deck-ink',
          )}
        >
          <div className="flex items-center justify-between">
            <span
              className={clsx(
                'rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold',
                modoSuperficie === 'oscuro'
                  ? 'bg-surface-elevated text-brand-accent'
                  : 'bg-deck-ice text-deck-cobalt',
              )}
            >
              {modoSuperficie === 'oscuro' ? '--color-surface-card' : '--color-deck-white'}
            </span>
            <Sparkles
              className={clsx('size-4', modoSuperficie === 'oscuro' ? 'text-brand-accent' : 'text-deck-pop')}
              aria-hidden="true"
            />
          </div>
          <p className="mt-3 font-deck-display text-2xl font-black uppercase">
            {modoSuperficie === 'oscuro' ? 'Telemetría Oscura' : 'Exposición Clara'}
          </p>
          <p
            className={clsx(
              'mt-1 text-xs',
              modoSuperficie === 'oscuro' ? 'text-text-secondary' : 'text-deck-ink-muted',
            )}
          >
            {modoSuperficie === 'oscuro'
              ? 'Usada en /, /inventario, /clientes, /ventas y /mantenimiento.'
              : 'Usada en /exponer con tarjetas de alto contraste para proyector.'}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px]">
            <span className="rounded bg-deck-cobalt px-2 py-0.5 text-deck-white">min-h-11 (44px)</span>
            <span className="rounded bg-deck-pop px-2 py-0.5 text-deck-white">16px iOS safe</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. DrizzleD1Blueprint — Lámina 09: Drizzle ORM + Cloudflare D1             */
/* -------------------------------------------------------------------------- */
export function DrizzleD1Blueprint(): JSX.Element {
  const reduce = useReducedMotion();
  const [modo, setModo] = useState<'batch' | 'sqli'>('batch');

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Modos de Drizzle ORM y D1" className="flex flex-wrap gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={modo === 'batch'}
            onClick={() => setModo('batch')}
            className={clsx(
              'inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold transition-colors',
              modo === 'batch'
                ? 'bg-deck-cobalt text-deck-white'
                : 'bg-deck-ice text-deck-ink hover:bg-deck-ice-strong',
            )}
          >
            <Database className="size-3.5" aria-hidden="true" />
            Schema-First + db.batch() Atómico
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={modo === 'sqli'}
            onClick={() => setModo('sqli')}
            className={clsx(
              'inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold transition-colors',
              modo === 'sqli'
                ? 'bg-deck-pop text-deck-white'
                : 'bg-deck-ice text-deck-ink hover:bg-deck-ice-strong',
            )}
          >
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Blindaje Anti-SQLi Parametrizado
          </button>
        </div>

        <code className="rounded-full bg-deck-ice px-3 py-1 font-mono text-[10px] font-bold text-deck-cobalt">
          src/db/client.ts → drizzle(env.DB)
        </code>
      </div>

      {modo === 'batch' ? (
        <div className="overflow-hidden rounded-2xl border border-deck-ice-strong bg-deck-ice/70 p-4">
          <svg viewBox="0 0 920 230" className="h-auto w-full" role="img" aria-label="Flujo Schema-First de Drizzle ORM y db.batch en D1">
            <path d="M185 115 H735" className="stroke-deck-cobalt/35" strokeWidth="4" strokeDasharray="6 5" />
            {!reduce && (
              <motion.circle
                r="6"
                className="fill-deck-cobalt"
                animate={{ cx: [185, 735], cy: [115, 115] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}

            {[
              { x: 20, tag: 'FUENTE ÚNICA', title: 'src/db/schema/', sub: '10 tablas SQLite', bg: 'fill-deck-white', accent: 'fill-deck-cobalt' },
              { x: 245, tag: 'TIPADO ZERO-ANY', title: '$inferSelect', sub: 'Tipos TS en tiempo real', bg: 'fill-deck-cobalt', accent: 'fill-deck-sky' },
              { x: 470, tag: 'TRANSACCIÓN D1', title: 'db.batch([...])', sub: 'Stock + Venta atómicos', bg: 'fill-deck-ink', accent: 'fill-deck-pop' },
              { x: 695, tag: 'SQLITE EDGE', title: 'motored360-db', sub: 'Commit o Rollback total', bg: 'fill-deck-cobalt-deep', accent: 'fill-deck-sky' },
            ].map((card) => (
              <g key={card.tag}>
                <rect x={card.x} y="42" width="205" height="146" rx="16" className={`${card.bg} stroke-deck-ice-strong`} strokeWidth="2" />
                <text x={card.x + 102} y="76" textAnchor="middle" className={`${card.accent} font-mono text-[10px] font-bold`}>
                  {card.tag}
                </text>
                <text x={card.x + 102} y="114" textAnchor="middle" className={`${card.bg === 'fill-deck-white' ? 'fill-deck-ink' : 'fill-deck-white'} font-deck-display text-[22px] font-black`}>
                  {card.title}
                </text>
                <text x={card.x + 102} y="146" textAnchor="middle" className={`${card.bg === 'fill-deck-white' ? 'fill-deck-ink-muted' : 'fill-deck-ice'} font-mono text-[10px]`}>
                  {card.sub}
                </text>
              </g>
            ))}
          </svg>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-deck-pop/40 bg-deck-white p-4">
            <span className="rounded-full bg-deck-pop px-2.5 py-0.5 font-mono text-[10px] font-bold text-deck-white">
              Ataque SQL Injection bloqueado
            </span>
            <p className="mt-2.5 font-mono text-xs text-deck-ink">
              Entrada hostil: <span className="text-deck-pop">marca = &quot;&apos; OR 1=1 --&quot;</span>
            </p>
            <p className="mt-2 text-xs text-deck-ink-muted">
              Drizzle prohíbe concatenar strings en SQL; todo filtro usa operadores tipados{' '}
              <code className="font-mono text-deck-cobalt">eq()</code>,{' '}
              <code className="font-mono text-deck-cobalt">and()</code> y comodines escapados.
            </p>
          </div>

          <div className="rounded-2xl bg-deck-ink p-4 text-deck-white">
            <span className="rounded-full bg-deck-sky px-2.5 py-0.5 font-mono text-[10px] font-bold text-deck-ink">
              Consulta parametrizada real
            </span>
            <pre className="mt-2.5 overflow-x-auto font-mono text-[11px] leading-relaxed text-deck-ice">
              <code>{`SELECT * FROM motocicletas\nWHERE marca = ?  -- params: ["' OR 1=1 --"]`}</code>
            </pre>
            <p className="mt-2 text-xs text-deck-sky">
              Verificado en pruebas automatizadas de filtros e inventario en D1.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. ZodBoundaryBlueprint — Lámina 10: Validación Estricta con Zod v4        */
/* -------------------------------------------------------------------------- */
export function ZodBoundaryBlueprint(): JSX.Element {
  const [valido, setValido] = useState(true);

  const checks = [
    { campo: 'marca', regla: 'string().trim().min(1).max(80)', ok: true, valorOk: '"Yamaha"', valorErr: '"Yamaha"' },
    { campo: 'cilindraje', regla: 'number().int().positive()', ok: valido, valorOk: '321', valorErr: '0 (inválido)' },
    { campo: 'precio', regla: 'number().positive()', ok: valido, valorOk: '28500000', valorErr: '-500 (inválido)' },
    { campo: 'correo', regla: 'z.email()', ok: valido, valorOk: '"ana@motored.co"', valorErr: '"ana-sin-arroba"' },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setValido(true)}
            className={clsx(
              'inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold transition-colors',
              valido ? 'bg-deck-cobalt text-deck-white' : 'bg-deck-ice text-deck-ink',
            )}
          >
            <CheckCircle2 className="size-3.5" aria-hidden="true" />
            Probar Payload Válido
          </button>
          <button
            type="button"
            onClick={() => setValido(false)}
            className={clsx(
              'inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold transition-colors',
              !valido ? 'bg-deck-pop text-deck-white' : 'bg-deck-ice text-deck-ink',
            )}
          >
            <XCircle className="size-3.5" aria-hidden="true" />
            Probar Payload Inválido
          </button>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-deck-ice px-3 py-1 font-mono text-[10px] font-bold text-deck-cobalt">
          <TechBrandIcon id="zod" className="size-3.5" />
          Zod v4 · Cero APIs obsoletas
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Compuerta campo por campo */}
        <div className="grid grid-cols-1 gap-2 rounded-2xl bg-deck-ice p-4 sm:grid-cols-2">
          {checks.map((c) => (
            <div
              key={c.campo}
              className={clsx(
                'rounded-xl border p-3 transition-colors',
                c.ok ? 'border-deck-ice-strong bg-deck-white' : 'border-deck-pop bg-deck-white',
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-deck-ink">{c.campo}</span>
                {c.ok ? (
                  <CheckCircle2 className="size-4 text-deck-cobalt" aria-hidden="true" />
                ) : (
                  <XCircle className="size-4 text-deck-pop" aria-hidden="true" />
                )}
              </div>
              <p className="mt-1 truncate font-mono text-[10px] text-deck-ink-muted">{c.regla}</p>
              <p className={clsx('mt-1.5 font-mono text-[11px] font-bold', c.ok ? 'text-deck-cobalt' : 'text-deck-pop')}>
                {c.ok ? c.valorOk : c.valorErr}
              </p>
            </div>
          ))}
        </div>

        {/* Salida estructurada */}
        <div
          className={clsx(
            'flex flex-col justify-between gap-3 rounded-2xl p-4 text-deck-white transition-colors',
            valido ? 'bg-deck-cobalt' : 'bg-deck-ink',
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold tracking-wider uppercase text-deck-sky">
              {valido ? 'Frontera superada' : 'Bloqueado en frontera'}
            </span>
            <span
              className={clsx(
                'rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold',
                valido ? 'bg-deck-white text-deck-cobalt' : 'bg-deck-pop text-deck-white',
              )}
            >
              {valido ? '201 Created' : '400 Bad Request'}
            </span>
          </div>

          <pre className="overflow-x-auto rounded-xl bg-deck-cobalt-deep/75 p-3 font-mono text-[10px] leading-relaxed text-deck-ice">
            <code>
              {valido
                ? `parsed.success === true\n→ Llama a crearMotocicleta(parsed.data)\n→ Persiste en Cloudflare D1`
                : `{ ok: false, error: "Datos inválidos.",\n  detalles: z.treeifyError(parsed.error) }`}
            </code>
          </pre>

          <p className="text-[11px] text-deck-ice">
            {valido
              ? 'Los servicios de negocio siempre reciben modelos validados y tipados.'
              : 'Nunca filtra trazas internas ni llega a tocar la base de datos.'}
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. AuthDualFlowBlueprint — Lámina 11: Better Auth + JWT + Middleware       */
/* -------------------------------------------------------------------------- */
export function AuthDualFlowBlueprint(): JSX.Element {
  const reduce = useReducedMotion();

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-2xl border border-deck-ice-strong bg-deck-ice/70 p-4">
        <svg viewBox="0 0 920 270" className="h-auto w-full" role="img" aria-label="Doble carril de autenticación Better Auth y JWT hacia middleware.ts">
          {/* Carril Superior (Cookies Better Auth) */}
          <path d="M195 72 H595 L650 120" fill="none" className="stroke-deck-cobalt" strokeWidth="3.5" />
          {/* Carril Inferior (JWT Bearer) */}
          <path d="M195 198 H595 L650 150" fill="none" className="stroke-deck-pop" strokeWidth="3.5" />

          {!reduce && (
            <>
              <motion.circle
                r="6"
                className="fill-deck-cobalt"
                animate={{ cx: [195, 595, 650], cy: [72, 72, 120] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.circle
                r="6"
                className="fill-deck-pop"
                animate={{ cx: [195, 595, 650], cy: [198, 198, 150] }}
                transition={{ duration: 2.5, delay: 0.9, repeat: Infinity, ease: 'easeInOut' }}
              />
            </>
          )}

          {/* Bloque Superior Izquierdo */}
          <rect x="20" y="34" width="175" height="76" rx="14" className="fill-deck-white stroke-deck-cobalt" strokeWidth="2" />
          <text x="108" y="60" textAnchor="middle" className="fill-deck-cobalt font-mono text-[10px] font-bold">
            NAVEGADOR WEB
          </text>
          <text x="108" y="80" textAnchor="middle" className="fill-deck-ink font-deck-display text-[17px] font-black">
            /api/auth/[...all]
          </text>
          <text x="108" y="96" textAnchor="middle" className="fill-deck-ink-muted font-mono text-[9px]">
            Cookie de sesión (7d)
          </text>

          {/* Bloque Superior Centro */}
          <rect x="330" y="34" width="230" height="76" rx="14" className="fill-deck-cobalt" />
          <text x="445" y="60" textAnchor="middle" className="fill-deck-sky font-mono text-[10px] font-bold">
            BETTER AUTH + DRIZZLE
          </text>
          <text x="445" y="80" textAnchor="middle" className="fill-deck-white font-deck-display text-[17px] font-black">
            getAuth().api.getSession()
          </text>
          <text x="445" y="96" textAnchor="middle" className="fill-deck-ice font-mono text-[9px]">
            Tablas user · session · account
          </text>

          {/* Bloque Inferior Izquierdo */}
          <rect x="20" y="160" width="175" height="76" rx="14" className="fill-deck-white stroke-deck-pop" strokeWidth="2" />
          <text x="108" y="186" textAnchor="middle" className="fill-deck-pop font-mono text-[10px] font-bold">
            API REST / SOAP
          </text>
          <text x="108" y="206" textAnchor="middle" className="fill-deck-ink font-deck-display text-[17px] font-black">
            POST /api/rest/auth
          </text>
          <text x="108" y="222" textAnchor="middle" className="fill-deck-ink-muted font-mono text-[9px]">
            Emite Bearer JWT (1h)
          </text>

          {/* Bloque Inferior Centro */}
          <rect x="330" y="160" width="230" height="76" rx="14" className="fill-deck-ink" />
          <text x="445" y="186" textAnchor="middle" className="fill-deck-pop font-mono text-[10px] font-bold">
            VERIFICACIÓN CRIPTOGRÁFICA
          </text>
          <text x="445" y="206" textAnchor="middle" className="fill-deck-white font-deck-display text-[17px] font-black">
            verifyJWT(token) + Zod
          </text>
          <text x="445" y="222" textAnchor="middle" className="fill-deck-ice font-mono text-[9px]">
            Authorization: Bearer &lt;jwt&gt;
          </text>

          {/* Bloque Convergencia Derecha */}
          <rect x="650" y="54" width="250" height="162" rx="16" className="fill-deck-cobalt-deep" />
          <text x="775" y="84" textAnchor="middle" className="fill-deck-sky font-mono text-[10px] font-bold">
            SRC/MIDDLEWARE.TS
          </text>
          <text x="775" y="112" textAnchor="middle" className="fill-deck-white font-deck-display text-[22px] font-black">
            locals.usuario
          </text>
          <rect x="670" y="128" width="210" height="32" rx="8" className="fill-deck-white/15" />
          <text x="775" y="148" textAnchor="middle" className="fill-deck-white font-mono text-[10px]">
            id · name · email · rol
          </text>
          <rect x="670" y="168" width="210" height="32" rx="8" className="fill-deck-pop" />
          <text x="775" y="188" textAnchor="middle" className="fill-deck-white font-mono text-[10px] font-bold">
            validarOrigen() anti-CSRF
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { icon: Lock, titulo: 'Sin sesiones en memoria', texto: 'Estado persistido en D1 y KV; compatible con múltiples nodos Edge.' },
          { icon: ShieldAlert, titulo: 'Protección Origin', texto: 'Mutaciones REST validan que Origin coincida con url.origin.' },
          { icon: Layers, titulo: 'Identidad unificada', texto: 'REST, SOAP y Astro Actions leen exactamente el mismo locals.usuario.' },
        ].map((card) => {
          const Icono = card.icon;
          return (
            <div key={card.titulo} className="rounded-xl bg-deck-ice p-3.5">
              <div className="flex items-center gap-2 text-xs font-bold text-deck-cobalt">
                <Icono className="size-4" aria-hidden="true" />
                {card.titulo}
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-deck-ink-muted">{card.texto}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
