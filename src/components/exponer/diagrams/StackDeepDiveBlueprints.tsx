import { useState, type JSX } from 'react';
import clsx from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import {
  CheckCircle2,
  Database,
  Layers,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';
import { TechBrandIcon } from '../assets/TechBrandIcons';

/* -------------------------------------------------------------------------- */
/* 1. AstroActionsBlueprint — Lámina 06: Astro 7 SSR + React 19 + Actions     */
/* -------------------------------------------------------------------------- */
export function AstroActionsBlueprint(): JSX.Element {
  const reduce = useReducedMotion();
  const [vista, setVista] = useState<'islas' | 'actions'>('islas');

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
              'inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold transition-colors',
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
              'inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold transition-colors',
              vista === 'actions'
                ? 'bg-deck-cobalt text-deck-white shadow-sm'
                : 'bg-deck-ice text-deck-ink hover:bg-deck-ice-strong',
            )}
          >
            <TechBrandIcon id="react" className="size-3.5" />
            Flujo RPC · Astro Actions
          </button>
        </div>

        <span className="rounded-full bg-deck-ice px-3 py-1 font-mono text-[10px] font-bold text-deck-cobalt">
          output: &quot;server&quot; · Páginas &lt; 150 LOC
        </span>
      </div>

      {vista === 'islas' ? (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* SPA Tradicional */}
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-deck-ice-strong bg-deck-ice/70 p-4">
            <div className="flex items-center justify-between">
              <span className="font-deck-display text-xl font-black text-deck-ink uppercase">
                SPA Tradicional
              </span>
              <span className="rounded-full bg-deck-pop/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-deck-pop">
                100% JS hidratado
              </span>
            </div>

            <div className="flex flex-col gap-2 rounded-xl bg-deck-white p-3">
              <div className="flex items-center justify-between rounded-lg bg-deck-pop/15 px-3 py-2 text-xs font-semibold text-deck-pop">
                <span>Navbar + Footer + Textos</span>
                <span className="font-mono text-[10px]">JS innecesario</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-deck-pop/15 px-3 py-2 text-xs font-semibold text-deck-pop">
                <span>Tarjetas informativas</span>
                <span className="font-mono text-[10px]">Re-hidratadas</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-deck-pop px-3 py-2 text-xs font-semibold text-deck-white">
                <span>Panel interactivo</span>
                <span className="font-mono text-[10px]">Bundle pesado</span>
              </div>
            </div>

            <p className="text-xs text-deck-ink-muted">
              Todo el árbol de la página descarga y ejecuta JavaScript aunque sea contenido estático.
            </p>
          </div>

          {/* Astro 7 SSR + React 19 Islands */}
          <div className="flex flex-col justify-between gap-3 rounded-2xl bg-deck-cobalt p-4 text-deck-white">
            <div className="flex items-center justify-between">
              <span className="font-deck-display text-xl font-black uppercase">
                MOTORED 360 · Astro 7 + React 19
              </span>
              <span className="rounded-full bg-deck-sky px-2.5 py-0.5 font-mono text-[10px] font-bold text-deck-ink">
                Hidratación Selectiva
              </span>
            </div>

            <div className="flex flex-col gap-2 rounded-xl bg-deck-cobalt-deep p-3">
              <div className="flex items-center justify-between rounded-lg bg-deck-white/12 px-3 py-2 text-xs font-semibold">
                <span>LayoutBase + Navbar.astro</span>
                <span className="rounded bg-deck-white px-2 py-0.5 font-mono text-[10px] font-bold text-deck-cobalt">
                  SSR · 0 KB JS
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-deck-white/12 px-3 py-2 text-xs font-semibold">
                <span>HeroResumen + ModulosGrid</span>
                <span className="rounded bg-deck-white px-2 py-0.5 font-mono text-[10px] font-bold text-deck-cobalt">
                  HTML Puro Edge
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-deck-sky bg-deck-white px-3 py-2 text-xs font-bold text-deck-cobalt">
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="size-3.5 text-deck-pop" aria-hidden="true" />
                  InventarioPanelIsland.tsx
                </span>
                <span className="rounded bg-deck-pop px-2 py-0.5 font-mono text-[10px] text-deck-white">
                  client:load
                </span>
              </div>
            </div>

            <p className="text-xs text-deck-ice">
              Cero manipulación imperativa del DOM; React 19 solo se hidrata donde hay estado vivo.
            </p>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-deck-ice-strong bg-deck-ice/70 p-4">
          <svg viewBox="0 0 920 220" className="h-auto w-full" role="img" aria-label="Flujo RPC tipado de Astro Actions">
            <path d="M180 110 H740" className="stroke-deck-cobalt/35" strokeWidth="4" strokeDasharray="6 5" />
            {!reduce && (
              <motion.circle
                r="6"
                className="fill-deck-pop"
                animate={{ cx: [180, 740], cy: [110, 110] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}

            {[
              { x: 20, titulo: '1. Isla React 19', sub: 'actions.inventario', detalle: 'Llamada tipada RPC', bg: 'fill-deck-white', txt: 'fill-deck-cobalt' },
              { x: 205, titulo: '2. Astro Action', sub: 'defineAction()', detalle: 'src/actions/*.ts', bg: 'fill-deck-cobalt', txt: 'fill-deck-white' },
              { x: 390, titulo: '3. Zod v4 + RBAC', sub: 'requerirRol()', detalle: 'Valida input y sesión', bg: 'fill-deck-ink', txt: 'fill-deck-sky' },
              { x: 575, titulo: '4. Servicio Puro', sub: 'lib/services/', detalle: 'Lógica sin HTTP', bg: 'fill-deck-cobalt-deep', txt: 'fill-deck-white' },
              { x: 755, titulo: '5. D1 SQLite', sub: 'Drizzle ORM', detalle: 'Retorno tipado', bg: 'fill-deck-white', txt: 'fill-deck-cobalt' },
            ].map((nodo) => (
              <g key={nodo.titulo}>
                <rect x={nodo.x} y="44" width="145" height="132" rx="14" className={`${nodo.bg} stroke-deck-ice-strong`} strokeWidth="2" />
                <text x={nodo.x + 72} y="82" textAnchor="middle" className={`${nodo.txt} font-mono text-[10px] font-bold`}>
                  {nodo.titulo}
                </text>
                <text x={nodo.x + 72} y="114" textAnchor="middle" className={`${nodo.bg === 'fill-deck-white' ? 'fill-deck-ink' : 'fill-deck-white'} font-deck-display text-[17px] font-black`}>
                  {nodo.sub}
                </text>
                <text x={nodo.x + 72} y="142" textAnchor="middle" className={`${nodo.bg === 'fill-deck-white' ? 'fill-deck-ink-muted' : 'fill-deck-ice'} font-mono text-[9px]`}>
                  {nodo.detalle}
                </text>
              </g>
            ))}
          </svg>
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
