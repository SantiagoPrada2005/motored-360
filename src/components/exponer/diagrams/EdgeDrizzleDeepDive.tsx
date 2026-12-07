import { useState, type JSX } from 'react';
import clsx from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Database,
  FileCode2,
  Globe,
  Lock,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { TechBrandIcon } from '../assets/TechBrandIcons';

/* -------------------------------------------------------------------------- */
/* 1. EdgeConceptDeepDive — Lámina 08: ¿Qué es Edge Computing?                */
/* -------------------------------------------------------------------------- */
export function EdgeConceptDeepDive(): JSX.Element {
  const reduce = useReducedMotion();
  const [enfoque, setEnfoque] = useState<'comparar' | 'ventajas'>('comparar');

  return (
    <div className="flex flex-col gap-4">
      {/* Metáfora visual intuitiva arriba */}
      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-deck-ice-strong bg-deck-ice/75 p-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-deck-cobalt text-deck-white">
            <Globe className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[10px] font-bold text-deck-cobalt uppercase">
              ¿Qué significa «Correr en el Edge»?
            </p>
            <p className="text-xs font-bold text-deck-ink sm:text-sm">
              En vez de viajar hasta 1 sola oficina central lejana, tu código atiende desde la sucursal más cercana al usuario
            </p>
          </div>
        </div>

        <div className="flex shrink-0 gap-1.5">
          <button
            type="button"
            onClick={() => setEnfoque('comparar')}
            className={clsx(
              'min-h-9 cursor-pointer rounded-full px-3.5 text-xs font-bold transition-colors',
              enfoque === 'comparar' ? 'bg-deck-cobalt text-deck-white' : 'bg-deck-white text-deck-ink',
            )}
          >
            Ver Viaje de Petición
          </button>
          <button
            type="button"
            onClick={() => setEnfoque('ventajas')}
            className={clsx(
              'min-h-9 cursor-pointer rounded-full px-3.5 text-xs font-bold transition-colors',
              enfoque === 'ventajas' ? 'bg-deck-cobalt text-deck-white' : 'bg-deck-white text-deck-ink',
            )}
          >
            4 Ventajas en M360
          </button>
        </div>
      </div>

      {enfoque === 'comparar' ? (
        <div className="flex flex-col gap-3">
          <div className="overflow-hidden rounded-2xl border border-deck-ice-strong bg-deck-ice/60 p-4">
            <svg
              viewBox="0 0 920 315"
              className="h-auto w-full"
              role="img"
              aria-label="Comparativa topológica: Topología centralizada en estrella única frente a topología de malla Edge en Cloudflare"
            >
              {/* PANEL IZQUIERDO: TOPOLOGÍA CENTRALIZADA (ESTRELLA ÚNICA) */}
              <rect x="14" y="12" width="430" height="290" rx="16" className="fill-deck-white stroke-deck-pop/35" strokeWidth="2" />
              <text x="229" y="38" textAnchor="middle" className="fill-deck-pop font-mono text-[11px] font-bold">
                TOPOLOGÍA CENTRALIZADA · 1 SERVIDOR LEJANO
              </text>

              {/* 4 enlaces largos convergiendo al centro (229, 172) */}
              <line x1="76" y1="86" x2="229" y2="172" className="stroke-deck-pop/55" strokeWidth="2.5" strokeDasharray="5 4" />
              <line x1="382" y1="86" x2="229" y2="172" className="stroke-deck-pop/55" strokeWidth="2.5" strokeDasharray="5 4" />
              <line x1="76" y1="258" x2="229" y2="172" className="stroke-deck-pop/55" strokeWidth="2.5" strokeDasharray="5 4" />
              <line x1="382" y1="258" x2="229" y2="172" className="stroke-deck-pop/55" strokeWidth="2.5" strokeDasharray="5 4" />

              {!reduce && (
                <>
                  <motion.circle
                    r="5"
                    className="fill-deck-pop"
                    animate={{ cx: [76, 229, 76], cy: [86, 172, 86] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <motion.circle
                    r="5"
                    className="fill-deck-pop"
                    animate={{ cx: [382, 229, 382], cy: [86, 172, 86] }}
                    transition={{ duration: 4.6, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <motion.circle
                    r="5"
                    className="fill-deck-pop"
                    animate={{ cx: [76, 229, 76], cy: [258, 172, 258] }}
                    transition={{ duration: 4.0, delay: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <motion.circle
                    r="5"
                    className="fill-deck-pop"
                    animate={{ cx: [382, 229, 382], cy: [258, 172, 258] }}
                    transition={{ duration: 4.4, delay: 2.0, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </>
              )}

              {/* 4 Nodos de Usuario periféricos */}
              {[
                { x: 76, y: 86, label: 'Bogotá' },
                { x: 382, y: 86, label: 'Europa' },
                { x: 76, y: 258, label: 'Cali' },
                { x: 382, y: 258, label: 'Medellín' },
              ].map((u) => (
                <g key={`trad-${u.label}`}>
                  <circle cx={u.x} cy={u.y} r="18" className="fill-deck-ice stroke-deck-ink-muted" strokeWidth="2" />
                  <circle cx={u.x} cy={u.y} r="6" className="fill-deck-ink" />
                  <text x={u.x} y={u.y + 30} textAnchor="middle" className="fill-deck-ink-muted font-mono text-[9px] font-bold">
                    {u.label}
                  </text>
                </g>
              ))}

              {/* Único Servidor Central (Cuello de botella) */}
              <circle cx="229" cy="172" r="44" className="fill-deck-pop/15 stroke-deck-pop" strokeWidth="2.5" />
              <circle cx="229" cy="172" r="32" className="fill-deck-pop" />
              <text x="229" y="169" textAnchor="middle" className="fill-deck-white font-deck-display text-[14px] font-black">
                1 SERVER
              </text>
              <text x="229" y="183" textAnchor="middle" className="fill-deck-white font-mono text-[8px]">
                ~300–600 ms
              </text>
              <text x="229" y="290" textAnchor="middle" className="fill-deck-pop font-mono text-[9px] font-bold">
                Todos viajan al mismo punto · Cuello de botella
              </text>

              {/* PANEL DERECHO: TOPOLOGÍA EDGE (MALLA DE NODOS PERIMETRALES) */}
              <rect x="476" y="12" width="430" height="290" rx="16" className="fill-deck-ink stroke-deck-cobalt" strokeWidth="2.5" />
              <text x="691" y="38" textAnchor="middle" className="fill-deck-sky font-mono text-[11px] font-bold">
                TOPOLOGÍA EDGE · MALLA DE NODOS CLOUDFLARE
              </text>

              {/* Malla perimetral entre los 4 Nodos Edge */}
              <polygon
                points="612,118 770,118 770,226 612,226"
                fill="none"
                className="stroke-deck-sky/55"
                strokeWidth="2.5"
              />
              <line x1="612" y1="118" x2="770" y2="226" className="stroke-deck-sky/35" strokeWidth="1.8" strokeDasharray="4 4" />
              <line x1="770" y1="118" x2="612" y2="226" className="stroke-deck-sky/35" strokeWidth="1.8" strokeDasharray="4 4" />

              {/* Enlaces cortos Usuario -> Nodo Edge más cercano */}
              <line x1="532" y1="84" x2="612" y2="118" className="stroke-deck-cobalt" strokeWidth="3.5" />
              <line x1="850" y1="84" x2="770" y2="118" className="stroke-deck-cobalt" strokeWidth="3.5" />
              <line x1="532" y1="258" x2="612" y2="226" className="stroke-deck-cobalt" strokeWidth="3.5" />
              <line x1="850" y1="258" x2="770" y2="226" className="stroke-deck-cobalt" strokeWidth="3.5" />

              {!reduce && (
                <>
                  <motion.circle
                    r="5"
                    className="fill-deck-sky"
                    animate={{ cx: [532, 612, 532], cy: [84, 118, 84] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <motion.circle
                    r="5"
                    className="fill-deck-sky"
                    animate={{ cx: [850, 770, 850], cy: [84, 118, 84] }}
                    transition={{ duration: 1.4, delay: 0.35, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <motion.circle
                    r="5"
                    className="fill-deck-sky"
                    animate={{ cx: [532, 612, 532], cy: [258, 226, 258] }}
                    transition={{ duration: 1.4, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <motion.circle
                    r="5"
                    className="fill-deck-sky"
                    animate={{ cx: [850, 770, 850], cy: [258, 226, 258] }}
                    transition={{ duration: 1.4, delay: 1.05, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </>
              )}

              {/* 4 Nodos de Usuario cercanos a su PoP */}
              {[
                { x: 532, y: 84, label: 'Bogotá' },
                { x: 850, y: 84, label: 'Europa' },
                { x: 532, y: 258, label: 'Cali' },
                { x: 850, y: 258, label: 'Medellín' },
              ].map((u) => (
                <g key={`edge-u-${u.label}`}>
                  <circle cx={u.x} cy={u.y} r="15" className="fill-deck-white" />
                  <circle cx={u.x} cy={u.y} r="5.5" className="fill-deck-cobalt" />
                  <text x={u.x} y={u.y + 27} textAnchor="middle" className="fill-deck-ice font-mono text-[9px] font-bold">
                    {u.label}
                  </text>
                </g>
              ))}

              {/* 4 Nodos Edge PoP (Worker + SSR + RBAC) */}
              {[
                { x: 612, y: 118 },
                { x: 770, y: 118 },
                { x: 612, y: 226 },
                { x: 770, y: 226 },
              ].map((pop, idx) => (
                <g key={`pop-${idx}`}>
                  <rect x={pop.x - 24} y={pop.y - 18} width="48" height="36" rx="9" className="fill-deck-cobalt stroke-deck-sky" strokeWidth="2" />
                  <text x={pop.x} y={pop.y - 1} textAnchor="middle" className="fill-deck-white font-mono text-[9px] font-bold">
                    EDGE
                  </text>
                  <text x={pop.x} y={pop.y + 10} textAnchor="middle" className="fill-deck-sky font-mono text-[8px]">
                    ~14 ms
                  </text>
                </g>
              ))}

              {/* Núcleo compartido D1 + KV + R2 */}
              <rect x="646" y="152" width="90" height="40" rx="10" className="fill-deck-cobalt-deep stroke-deck-white/40" strokeWidth="1.5" />
              <text x="691" y="170" textAnchor="middle" className="fill-deck-white font-mono text-[9px] font-bold">
                D1 · KV · R2
              </text>
              <text x="691" y="183" textAnchor="middle" className="fill-deck-sky font-mono text-[8px]">
                Datos Edge
              </text>

              <text x="691" y="290" textAnchor="middle" className="fill-deck-sky font-mono text-[9px] font-bold">
                Cada usuario conecta al nodo más cercano · Saltos cortos
              </text>
            </svg>
          </div>

          {/* Leyenda topológica clara */}
          <div className="flex flex-wrap items-center justify-center gap-4 rounded-xl bg-deck-ice px-4 py-2 text-[11px] font-semibold text-deck-ink">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded-full bg-deck-ink" /> Usuario final
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded bg-deck-cobalt" /> Nodo Edge (Worker + Astro SSR + RBAC)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded-full bg-deck-pop" /> Servidor único centralizado (alta latencia)
            </span>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Zap,
              titulo: 'V8 Isolates (~14 ms)',
              desc: 'Arranca al instante sin levantar máquinas virtuales ni contenedores pesados.',
              badge: 'Sin Cold Start',
            },
            {
              icon: Cpu,
              titulo: 'Cero Servidores',
              desc: 'Escala de 1 a miles de peticiones concurrentes sin administrar parches ni SO.',
              badge: 'Serverless',
            },
            {
              icon: Database,
              titulo: 'Código + Datos Juntos',
              desc: 'Worker, SQLite D1, sesiones KV y archivos R2 viven bajo el mismo entorno Edge.',
              badge: 'Bindings Nativos',
            },
            {
              icon: ShieldCheck,
              titulo: 'Defensa en Perímetro',
              desc: 'middleware.ts valida JWT, Origin y rol en el borde antes de consultar D1.',
              badge: 'Seguridad RA3',
            },
          ].map((card) => {
            const Icono = card.icon;
            return (
              <div key={card.titulo} className="flex flex-col justify-between gap-2 rounded-2xl border border-deck-ice-strong bg-deck-white p-4 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="grid size-9 place-items-center rounded-xl bg-deck-cobalt text-deck-white">
                    <Icono className="size-4" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-deck-ice px-2.5 py-0.5 font-mono text-[9px] font-bold text-deck-cobalt">
                    {card.badge}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold text-deck-ink">{card.titulo}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-deck-ink-muted">{card.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. DrizzleWorkflowDeepDive — Lámina 10: Schema -> Migraciones -> Tipos     */
/* -------------------------------------------------------------------------- */
export function DrizzleWorkflowDeepDive(): JSX.Element {
  const reduce = useReducedMotion();
  const [simularCambio, setSimularCambio] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      {/* Metáfora inicial clara */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-deck-ice-strong bg-deck-ice/75 p-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-deck-cobalt text-deck-white">
            <TechBrandIcon id="drizzle" className="size-5" />
          </span>
          <div>
            <p className="font-mono text-[10px] font-bold text-deck-cobalt uppercase">
              ¿Cómo funciona Drizzle ORM en MOTORED 360?
            </p>
            <p className="text-xs font-bold text-deck-ink sm:text-sm">
              Un único plano en TypeScript crea la base D1, los tipos del código y las reglas de validación al mismo tiempo
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSimularCambio((prev) => !prev)}
          className={clsx(
            'inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold transition-colors',
            simularCambio
              ? 'bg-deck-pop text-deck-white'
              : 'bg-deck-cobalt text-deck-white hover:bg-deck-cobalt-deep',
          )}
        >
          {simularCambio ? (
            <>
              <AlertTriangle className="size-3.5" aria-hidden="true" />
              Simulando cambio de columna
            </>
          ) : (
            <>
              <Sparkles className="size-3.5" aria-hidden="true" />
              Simular cambio en Schema
            </>
          )}
        </button>
      </div>

      {/* Flujo SVG de 4 estaciones */}
      <div className="overflow-hidden rounded-2xl border border-deck-ice-strong bg-deck-ice/60 p-4">
        <svg viewBox="0 0 920 225" className="h-auto w-full" role="img" aria-label="Flujo de trabajo Drizzle ORM desde schema hasta Zod v4">
          <path
            d="M190 112 H735"
            className={simularCambio ? 'stroke-deck-pop' : 'stroke-deck-cobalt/40'}
            strokeWidth="4"
            strokeDasharray="6 5"
          />
          {!reduce && (
            <motion.circle
              r="6"
              className={simularCambio ? 'fill-deck-pop' : 'fill-deck-cobalt'}
              animate={{ cx: [190, 735], cy: [112, 112] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}

          {[
            {
              x: 18,
              paso: '1. PLANO MAESTRO',
              titulo: 'src/db/schema/',
              sub: 'sqliteTable() en TS',
              pie: simularCambio ? 'Cambio en existencias!' : 'Fuente única de verdad',
              bg: 'fill-deck-cobalt',
              tag: 'fill-deck-sky',
            },
            {
              x: 245,
              paso: '2. MIGRACIÓN SQL',
              titulo: 'drizzle-kit',
              sub: '0000_modelo_inicial.sql',
              pie: 'pnpm db:migrate:remote',
              bg: 'fill-deck-white',
              tag: 'fill-deck-cobalt',
            },
            {
              x: 472,
              paso: '3. TIPADO VIVO',
              titulo: '$inferSelect',
              sub: 'Cero interfaces duplicadas',
              pie: simularCambio ? 'TS avisa en services/!' : 'Autocompletado total',
              bg: simularCambio ? 'fill-deck-pop' : 'fill-deck-ink',
              tag: 'fill-deck-sky',
            },
            {
              x: 700,
              paso: '4. PUENTE ZOD V4',
              titulo: 'z.enum(ROLES)',
              sub: 'ESTADOS_MOTOCICLETA',
              pie: simularCambio ? 'Frontera protegida!' : 'REST · SOAP · Actions',
              bg: 'fill-deck-cobalt-deep',
              tag: 'fill-deck-sky',
            },
          ].map((est) => (
            <g key={est.paso}>
              <rect
                x={est.x}
                y="34"
                width="202"
                height="156"
                rx="16"
                className={`${est.bg} stroke-deck-ice-strong`}
                strokeWidth="2"
              />
              <text x={est.x + 101} y="66" textAnchor="middle" className={`${est.tag} font-mono text-[10px] font-bold`}>
                {est.paso}
              </text>
              <text
                x={est.x + 101}
                y="104"
                textAnchor="middle"
                className={`${est.bg === 'fill-deck-white' ? 'fill-deck-ink' : 'fill-deck-white'} font-deck-display text-[21px] font-black`}
              >
                {est.titulo}
              </text>
              <text
                x={est.x + 101}
                y="132"
                textAnchor="middle"
                className={`${est.bg === 'fill-deck-white' ? 'fill-deck-ink-muted' : 'fill-deck-ice'} font-mono text-[10px]`}
              >
                {est.sub}
              </text>
              <rect
                x={est.x + 18}
                y="148"
                width="166"
                height="24"
                rx="7"
                className={est.bg === 'fill-deck-white' ? 'fill-deck-ice' : 'fill-deck-white/15'}
              />
              <text
                x={est.x + 101}
                y="164"
                textAnchor="middle"
                className={`${est.bg === 'fill-deck-white' ? 'fill-deck-cobalt' : 'fill-deck-white'} font-mono text-[9px] font-bold`}
              >
                {est.pie}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Resultado interactivo */}
      <div
        className={clsx(
          'flex flex-col justify-between gap-2 rounded-xl px-4 py-3 sm:flex-row sm:items-center',
          simularCambio ? 'bg-deck-pop text-deck-white' : 'bg-deck-ink text-deck-white',
        )}
      >
        <div className="flex items-center gap-2 text-xs font-semibold">
          <FileCode2 className="size-4 shrink-0 text-deck-sky" aria-hidden="true" />
          <span>
            {simularCambio
              ? 'Si renombras o cambias el tipo de una columna en schema/, pnpm check marca el punto exacto en servicios, API y UI antes de desplegar.'
              : 'drizzle.config.ts apunta a src/db/schema/index.ts y genera SQL puro compatible con D1 local (Miniflare) y remoto.'}
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-deck-white/15 px-3 py-1 font-mono text-[10px] font-bold">
          {simularCambio ? 'Zero-Regression TS' : '0 errors · astro check'}
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. DrizzleD1SecurityDeepDive — Lámina 11: Seguridad y Poder Drizzle + D1   */
/* -------------------------------------------------------------------------- */
export function DrizzleD1SecurityDeepDive(): JSX.Element {
  const [tab, setTab] = useState<'sqli' | 'batch' | 'integridad'>('sqli');

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Fortalezas de Drizzle ORM con D1" className="flex flex-wrap gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'sqli'}
            onClick={() => setTab('sqli')}
            className={clsx(
              'inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold transition-colors',
              tab === 'sqli' ? 'bg-deck-cobalt text-deck-white' : 'bg-deck-ice text-deck-ink',
            )}
          >
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            1. Anti-SQL Injection
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'batch'}
            onClick={() => setTab('batch')}
            className={clsx(
              'inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold transition-colors',
              tab === 'batch' ? 'bg-deck-cobalt text-deck-white' : 'bg-deck-ice text-deck-ink',
            )}
          >
            <Database className="size-3.5" aria-hidden="true" />
            2. db.batch() Atómico
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'integridad'}
            onClick={() => setTab('integridad')}
            className={clsx(
              'inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold transition-colors',
              tab === 'integridad' ? 'bg-deck-cobalt text-deck-white' : 'bg-deck-ice text-deck-ink',
            )}
          >
            <Lock className="size-3.5" aria-hidden="true" />
            3. Integridad &amp; Ligereza Edge
          </button>
        </div>

        <span className="rounded-full bg-deck-ice px-3 py-1 font-mono text-[10px] font-bold text-deck-cobalt">
          Cero binarios pesados · Nativo Workers
        </span>
      </div>

      {tab === 'sqli' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-deck-pop/40 bg-deck-white p-4">
            <span className="rounded-full bg-deck-pop px-2.5 py-0.5 font-mono text-[10px] font-bold text-deck-white">
              Entrada maliciosa neutralizada
            </span>
            <p className="mt-2.5 font-mono text-xs text-deck-ink">
              Filtro atacante: <span className="text-deck-pop">&quot;%&apos; OR 1=1 --&quot;</span>
            </p>
            <p className="mt-2 text-xs leading-relaxed text-deck-ink-muted">
              Nunca se concatenan textos en consultas SQL. Además, los filtros de inventario escapan
              comodines <code className="font-mono text-deck-cobalt">%</code> y{' '}
              <code className="font-mono text-deck-cobalt">_</code> para tratarlos como texto literal.
            </p>
          </div>

          <div className="rounded-2xl bg-deck-ink p-4 text-deck-white">
            <span className="rounded-full bg-deck-sky px-2.5 py-0.5 font-mono text-[10px] font-bold text-deck-ink">
              SQL Parametrizado en D1
            </span>
            <pre className="mt-2.5 overflow-x-auto font-mono text-[11px] leading-relaxed text-deck-ice">
              <code>{`db.select().from(motocicletas)\n  .where(eq(motocicletas.marca, filtroMarca))\n// → WHERE marca = ?  (parámetro seguro)`}</code>
            </pre>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-deck-sky">
              <CheckCircle2 className="size-3.5" aria-hidden="true" />
              Validado en tests/dominio/inventario.test.ts
            </p>
          </div>
        </div>
      )}

      {tab === 'batch' && (
        <div className="rounded-2xl bg-deck-ink p-5 text-deck-white">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <div>
              <p className="font-mono text-[10px] font-bold text-deck-sky uppercase">
                Regla «Todo o Nada» en Cloudflare D1
              </p>
              <p className="text-xs text-deck-ice">
                Al registrar una venta, 3 escrituras viajan juntas en un único lote atómico db.batch():
              </p>
            </div>
            <span className="rounded-full bg-deck-pop px-3 py-0.5 font-mono text-[10px] font-bold">
              Anti-sobreventa
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { n: '01', titulo: 'Descontar Stock', detalle: 'UPDATE motocicletas SET existencias = existencias - N WHERE existencias >= N' },
              { n: '02', titulo: 'Crear Venta', detalle: 'INSERT INTO ventas (clienteId, vendedorId, total, estado)' },
              { n: '03', titulo: 'Guardar Detalle', detalle: 'INSERT INTO detalle_venta (motocicletaId, cantidad, subtotal)' },
            ].map((op) => (
              <div key={op.n} className="rounded-xl border border-deck-border-light bg-deck-cobalt p-3.5">
                <span className="font-deck-display text-xl font-black text-deck-sky">{op.n}</span>
                <p className="mt-1 text-xs font-bold">{op.titulo}</p>
                <p className="mt-1 font-mono text-[10px] leading-snug text-deck-ice">{op.detalle}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'integridad' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-deck-ice-strong bg-deck-ice/70 p-4">
            <span className="rounded bg-deck-cobalt px-2 py-0.5 font-mono text-[10px] font-bold text-deck-white">
              onDelete: &apos;restrict&apos;
            </span>
            <p className="mt-2 text-xs font-bold text-deck-ink">Protege historial comercial</p>
            <p className="mt-1 text-[11px] text-deck-ink-muted">
              Impide borrar un cliente o motocicleta que ya tenga ventas o citas registradas.
            </p>
          </div>
          <div className="rounded-2xl border border-deck-ice-strong bg-deck-ice/70 p-4">
            <span className="rounded bg-deck-pop px-2 py-0.5 font-mono text-[10px] font-bold text-deck-white">
              onDelete: &apos;cascade&apos;
            </span>
            <p className="mt-2 text-xs font-bold text-deck-ink">Limpieza automática</p>
            <p className="mt-1 text-[11px] text-deck-ink-muted">
              Al eliminar una venta o usuario de sesión, limpia sus detalles o sesiones sin dejar basura.
            </p>
          </div>
          <div className="rounded-2xl bg-deck-cobalt p-4 text-deck-white">
            <span className="rounded bg-deck-sky px-2 py-0.5 font-mono text-[10px] font-bold text-deck-ink">
              Edge-Native Driver
            </span>
            <p className="mt-2 text-xs font-bold">Sin motores pesados</p>
            <p className="mt-1 text-[11px] text-deck-ice">
              A diferencia de ORMs con binarios C++/Rust incompatibles con Workers, Drizzle es JS puro ultracompacto.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
