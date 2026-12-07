import type { JSX } from 'react';
import clsx from 'clsx';
import {
  ArrowUpRight,
  CheckCircle2,
  Maximize2,
  ShieldCheck,
} from 'lucide-react';
import {
  INDICE_DIAPOSITIVAS,
  PILARES_TECNICOS,
} from './datosExposicion';
import {
  EdgeBindingsVisual,
  IsometricEdgeHub,
  IsometricSecurityShield,
} from './assets/IsometricAssets';
import { TechBadgePill, TechBrandIcon, type TechIconId } from './assets/TechBrandIcons';
import {
  DonutRbacChart,
  ProtocolQuadrantMatrix,
  StaircaseArchitectureChart,
  VerificationCharts,
} from './charts/DeckVisualDiagrams';
import {
  InteractiveRbacGate,
  StackConstellationMap,
} from './charts/InteractiveStackVisuals';
import {
  ErSvgBlueprint,
  RestVsSoapAnatomy,
  SoaArchitectureBlueprint,
  SoaPatternsCanvas,
} from './diagrams/SoaVisualBlueprints';
import {
  AstroActionsBlueprint,
  AuthDualFlowBlueprint,
  TailwindTiersBlueprint,
  ZodBoundaryBlueprint,
} from './diagrams/StackDeepDiveBlueprints';
import {
  DrizzleD1SecurityDeepDive,
  DrizzleWorkflowDeepDive,
  EdgeConceptDeepDive,
} from './diagrams/EdgeDrizzleDeepDive';
import {
  AuthPassesGraphic,
  DrizzleMoldGraphic,
  EdgeProximityGraphic,
  ErLegendStrip,
  IslandsMetaphorGraphic,
  PatternsMetaphorStrip,
  RbacKeyringsGraphic,
  RestVsSoapMetaphor,
  SoaAnalogyBanner,
  TailwindLegoGraphic,
  ZodScannerGraphic,
} from './diagrams/ConceptVisualCards';

interface SlideCardProps {
  index: number;
  mode: 'card' | 'stage';
  onOpenSlide?: ((index: number) => void) | undefined;
}

const LABELS_STACK: Record<TechIconId, string> = {
  cloudflare: 'Cloudflare',
  astro: 'Astro 7',
  react: 'React 19',
  tailwind: 'Tailwind v4',
  typescript: 'TypeScript',
  drizzle: 'Drizzle D1',
  zod: 'Zod v4',
  betterauth: 'Better Auth',
  rest: 'REST JSON',
  soap: 'SOAP WSDL',
  vitest: 'Vitest',
};

function SlideTopBar({
  numero,
  categoria,
  titulo,
  resumen,
  dark = false,
  mode,
  onOpen,
}: {
  numero: string;
  categoria: string;
  titulo: string;
  resumen: string;
  dark?: boolean | undefined;
  mode: 'card' | 'stage';
  onOpen?: (() => void) | undefined;
}): JSX.Element {
  return (
    <header
      className={clsx(
        'flex flex-col gap-3 border-b pb-4 sm:flex-row sm:items-end sm:justify-between',
        dark ? 'border-deck-border-light' : 'border-deck-border',
      )}
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span
            className={clsx(
              'rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold',
              dark ? 'bg-deck-pop text-deck-white' : 'bg-deck-cobalt text-deck-white',
            )}
          >
            LÁMINA {numero}
          </span>
          <span
            className={clsx(
              'font-mono text-[11px] font-semibold tracking-wider uppercase',
              dark ? 'text-deck-sky' : 'text-deck-ink-muted',
            )}
          >
            {categoria}
          </span>
        </div>
        <h2
          className={clsx(
            'mt-1.5 font-deck-display leading-[0.95] font-black tracking-tight uppercase',
            mode === 'stage' ? 'text-3xl sm:text-5xl' : 'text-3xl sm:text-4xl',
            dark ? 'text-deck-white' : 'text-deck-ink',
          )}
        >
          {titulo}
        </h2>
        <p
          className={clsx(
            'mt-1 max-w-3xl text-xs sm:text-sm',
            dark ? 'text-deck-ice' : 'text-deck-ink-muted',
          )}
        >
          {resumen}
        </p>
      </div>

      {mode === 'card' && onOpen && (
        <button
          type="button"
          onClick={onOpen}
          className={clsx(
            'inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-bold transition-colors',
            dark
              ? 'bg-deck-white text-deck-cobalt hover:bg-deck-ice'
              : 'bg-deck-ice text-deck-cobalt hover:bg-deck-cobalt hover:text-deck-white',
          )}
        >
          <Maximize2 className="size-3.5" aria-hidden="true" />
          Proyectar lámina
        </button>
      )}
    </header>
  );
}

function SlideStackFooter({
  tags,
  dark = false,
}: {
  tags: readonly TechIconId[];
  dark?: boolean | undefined;
}): JSX.Element {
  return (
    <footer
      className={clsx(
        'flex flex-wrap items-center gap-2 border-t pt-3',
        dark ? 'border-deck-border-light' : 'border-deck-border',
      )}
    >
      <span
        className={clsx(
          'font-mono text-[10px] font-bold tracking-wider uppercase',
          dark ? 'text-deck-ice' : 'text-deck-ink-muted',
        )}
      >
        Tecnologías:
      </span>
      {tags.map((id) => (
        <TechBadgePill key={id} id={id} label={LABELS_STACK[id]} inverted={dark} />
      ))}
    </footer>
  );
}

/**
 * Renderiza cada una de las 15 láminas magistrales inmersivas en gran formato.
 */
export function VisualSlide({ index, mode, onOpenSlide }: SlideCardProps): JSX.Element {
  const meta = INDICE_DIAPOSITIVAS[index] ?? INDICE_DIAPOSITIVAS[0];
  const isStage = mode === 'stage';
  const abrir = onOpenSlide ? () => onOpenSlide(index) : undefined;

  if (!meta) {
    return <></>;
  }

  switch (index) {
    /* 01 · PORTADA CINEMATOGRÁFICA */
    case 0:
      return (
        <article
          id={meta.id}
          className="relative overflow-hidden rounded-[var(--radius-deck)] border border-deck-ice-strong bg-gradient-to-br from-deck-white via-deck-white to-deck-ice p-6 shadow-xl shadow-deck-ink/8 sm:p-10 lg:p-12"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-deck-ink-muted">
            <span className="font-mono font-semibold">INTEP · Semestre 6 · Exposición Técnica</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-deck-ice px-3.5 py-1 font-mono text-[11px] font-bold text-deck-cobalt">
              <span className="size-2 rounded-full bg-deck-pop" aria-hidden="true" />
              17 Láminas Gráficas · SOA + Edge + Drizzle
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="flex flex-col gap-5">
              <div>
                <p className="font-mono text-xs font-bold tracking-widest text-deck-cobalt uppercase">
                  Arquitectura Orientada a Servicios
                </p>
                <h1 className="mt-1 font-deck-display text-5xl leading-[0.86] font-black tracking-tight text-deck-cobalt uppercase sm:text-7xl lg:text-8xl">
                  MOTORED 360
                </h1>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-deck-ink-muted sm:text-base">
                  Plataforma interoperable para la gestión comercial y posventa de motocicletas:
                  endpoints <strong>REST (JSON)</strong>, contratos <strong>SOAP (XML + WSDL)</strong>,
                  seguridad <strong>RBAC</strong> y persistencia distribuida en{' '}
                  <strong>Cloudflare Edge</strong>.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <TechBadgePill id="cloudflare" label="Workers + D1 + R2" />
                <TechBadgePill id="astro" label="Astro 7 SSR" />
                <TechBadgePill id="react" label="React 19" />
                <TechBadgePill id="drizzle" label="Drizzle ORM" />
                <TechBadgePill id="zod" label="Zod v4" />
                <TechBadgePill id="betterauth" label="Better Auth" />
              </div>

              {mode === 'card' && abrir && (
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={abrir}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-deck-cobalt px-6 text-xs font-bold text-deck-white shadow-md transition-transform duration-150 hover:bg-deck-cobalt-deep active:scale-[0.98]"
                  >
                    <Maximize2 className="size-4" aria-hidden="true" />
                    Abrir Modo Proyector (17 Láminas)
                  </button>
                  <a
                    href="#slide-02"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-deck-ice-strong bg-deck-white px-5 text-xs font-bold text-deck-cobalt transition-colors hover:bg-deck-ice"
                  >
                    Ver Arquitectura SOA en Vivo
                  </a>
                </div>
              )}
            </div>

            <div className="mx-auto w-full max-w-[500px]">
              <IsometricEdgeHub className="h-auto w-full" />
            </div>
          </div>
        </article>
      );

    /* 02 · ARQUITECTURA SOA EN VIVO */
    case 1:
      return (
        <article
          id={meta.id}
          className="flex flex-col gap-5 rounded-[var(--radius-deck)] border border-deck-ice-strong bg-deck-white p-6 shadow-lg shadow-deck-ink/8 sm:p-9"
        >
          <SlideTopBar
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            resumen={meta.resumen}
            mode={mode}
            onOpen={abrir}
          />
          <SoaAnalogyBanner />
          <SoaArchitectureBlueprint />
          <SlideStackFooter tags={meta.tagsStack} />
        </article>
      );

    /* 03 · ANATOMÍA REST VS SOAP + WSDL */
    case 2:
      return (
        <article
          id={meta.id}
          className="flex flex-col gap-5 rounded-[var(--radius-deck)] border border-deck-ice-strong bg-deck-white p-6 shadow-lg shadow-deck-ink/8 sm:p-9"
        >
          <SlideTopBar
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            resumen={meta.resumen}
            mode={mode}
            onOpen={abrir}
          />
          <RestVsSoapMetaphor />
          <RestVsSoapAnatomy />
          <ProtocolQuadrantMatrix />
        </article>
      );

    /* 04 · PATRONES DE INTEGRACIÓN SOA + SAGA */
    case 3:
      return (
        <article
          id={meta.id}
          className="flex flex-col gap-5 rounded-[var(--radius-deck)] border border-deck-ice-strong bg-deck-white p-6 shadow-lg shadow-deck-ink/8 sm:p-9"
        >
          <SlideTopBar
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            resumen={meta.resumen}
            mode={mode}
            onOpen={abrir}
          />
          <PatternsMetaphorStrip />
          <SoaPatternsCanvas />
          <SlideStackFooter tags={meta.tagsStack} />
        </article>
      );

    /* 05 · STACK COMPLETO POR ESTRATOS */
    case 4:
      return (
        <article
          id={meta.id}
          className="flex flex-col gap-5 rounded-[var(--radius-deck)] bg-deck-ink p-6 text-deck-white shadow-xl shadow-deck-ink/15 sm:p-9"
        >
          <SlideTopBar
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            resumen={meta.resumen}
            dark
            mode={mode}
            onOpen={abrir}
          />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <StackConstellationMap compact={!isStage} />
            <div className="flex flex-col gap-3 rounded-2xl border border-deck-border-light bg-deck-cobalt-deep/40 p-5">
              <p className="font-mono text-[10px] font-bold tracking-wider text-deck-sky uppercase">
                Tres pilares de ingeniería
              </p>
              {PILARES_TECNICOS.map((pilar) => (
                <div key={pilar.numero} className="rounded-xl bg-deck-white/8 p-3">
                  <p className="text-xs font-bold text-deck-white">
                    <span className="mr-2 font-mono text-deck-sky">{pilar.numero}</span>
                    {pilar.titulo}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-deck-ice">
                    {pilar.descripcion}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <SlideStackFooter tags={meta.tagsStack} dark />
        </article>
      );

    /* 06 · ASTRO 7 SSR + REACT 19 ISLANDS + ASTRO ACTIONS (NUEVA PROFUNDA) */
    case 5:
      return (
        <article
          id={meta.id}
          className="flex flex-col gap-5 rounded-[var(--radius-deck)] border border-deck-ice-strong bg-deck-white p-6 shadow-lg shadow-deck-ink/8 sm:p-9"
        >
          <SlideTopBar
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            resumen={meta.resumen}
            mode={mode}
            onOpen={abrir}
          />
          <IslandsMetaphorGraphic />
          <AstroActionsBlueprint />
          <SlideStackFooter tags={meta.tagsStack} />
        </article>
      );

    /* 07 · TAILWIND CSS V4 Y ARQUITECTURA POR 3 TIERS (NUEVA) */
    case 6:
      return (
        <article
          id={meta.id}
          className="flex flex-col gap-5 rounded-[var(--radius-deck)] border border-deck-ice-strong bg-deck-white p-6 shadow-lg shadow-deck-ink/8 sm:p-9"
        >
          <SlideTopBar
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            resumen={meta.resumen}
            mode={mode}
            onOpen={abrir}
          />
          <TailwindLegoGraphic />
          <TailwindTiersBlueprint />
          <SlideStackFooter tags={meta.tagsStack} />
        </article>
      );

    /* 08 · ¿QUÉ ES EL EDGE COMPUTING? LA VENTAJA CLOUDFLARE (NUEVA) */
    case 7:
      return (
        <article
          id={meta.id}
          className="flex flex-col gap-5 rounded-[var(--radius-deck)] border border-deck-ice-strong bg-deck-white p-6 shadow-lg shadow-deck-ink/8 sm:p-9"
        >
          <SlideTopBar
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            resumen={meta.resumen}
            mode={mode}
            onOpen={abrir}
          />
          <EdgeConceptDeepDive />
          <SlideStackFooter tags={meta.tagsStack} />
        </article>
      );

    /* 09 · BINDINGS CLOUDFLARE EDGE */
    case 8:
      return (
        <article
          id={meta.id}
          className="flex flex-col gap-5 rounded-[var(--radius-deck)] bg-deck-cobalt p-6 text-deck-white shadow-xl shadow-deck-ink/12 sm:p-9"
        >
          <SlideTopBar
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            resumen={meta.resumen}
            dark
            mode={mode}
            onOpen={abrir}
          />
          <EdgeProximityGraphic />
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl bg-deck-white p-4 shadow-md">
              <EdgeBindingsVisual className="mx-auto h-auto w-full max-w-[520px]" />
            </div>
            <div className="flex flex-col gap-3">
              {[
                {
                  titulo: 'env.DB · Cloudflare D1',
                  desc: 'Base SQLite distribuida (motored360-db) con migraciones Drizzle en drizzle/migrations.',
                },
                {
                  titulo: 'env.SESSION · Cloudflare KV',
                  desc: 'Almacén clave-valor ultrarrápido para sesiones web sin latencia de disco.',
                },
                {
                  titulo: 'env.BUCKET_MULTIMEDIA · R2',
                  desc: 'Almacenamiento de objetos sin tarifas de egreso conectado al Worker.',
                },
              ].map((b) => (
                <div key={b.titulo} className="rounded-xl border border-deck-border-light bg-deck-cobalt-deep p-3.5">
                  <p className="font-mono text-xs font-bold text-deck-sky">{b.titulo}</p>
                  <p className="mt-1 text-xs leading-relaxed text-deck-ice">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <SlideStackFooter tags={meta.tagsStack} dark />
        </article>
      );

    /* 10 · DRIZZLE ORM PASO A PASO: SCHEMA, MIGRACIONES, TIPOS Y ZOD (NUEVA) */
    case 9:
      return (
        <article
          id={meta.id}
          className="flex flex-col gap-5 rounded-[var(--radius-deck)] border border-deck-ice-strong bg-deck-white p-6 shadow-lg shadow-deck-ink/8 sm:p-9"
        >
          <SlideTopBar
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            resumen={meta.resumen}
            mode={mode}
            onOpen={abrir}
          />
          <DrizzleWorkflowDeepDive />
          <SlideStackFooter tags={meta.tagsStack} />
        </article>
      );

    /* 11 · SEGURIDAD Y PODER DE DRIZZLE + CLOUDFLARE D1 (MEJORADA) */
    case 10:
      return (
        <article
          id={meta.id}
          className="flex flex-col gap-5 rounded-[var(--radius-deck)] border border-deck-ice-strong bg-deck-white p-6 shadow-lg shadow-deck-ink/8 sm:p-9"
        >
          <SlideTopBar
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            resumen={meta.resumen}
            mode={mode}
            onOpen={abrir}
          />
          <DrizzleMoldGraphic />
          <DrizzleD1SecurityDeepDive />
          <SlideStackFooter tags={meta.tagsStack} />
        </article>
      );

    /* 12 · ZOD V4: VALIDACIÓN ESTRICTA EN FRONTERA */
    case 11:
      return (
        <article
          id={meta.id}
          className="flex flex-col gap-5 rounded-[var(--radius-deck)] border border-deck-ice-strong bg-deck-white p-6 shadow-lg shadow-deck-ink/8 sm:p-9"
        >
          <SlideTopBar
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            resumen={meta.resumen}
            mode={mode}
            onOpen={abrir}
          />
          <ZodScannerGraphic />
          <ZodBoundaryBlueprint />
          <SlideStackFooter tags={meta.tagsStack} />
        </article>
      );

    /* 13 · BETTER AUTH + JWT HÍBRIDO Y MIDDLEWARE */
    case 12:
      return (
        <article
          id={meta.id}
          className="flex flex-col gap-5 rounded-[var(--radius-deck)] border border-deck-ice-strong bg-deck-white p-6 shadow-lg shadow-deck-ink/8 sm:p-9"
        >
          <SlideTopBar
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            resumen={meta.resumen}
            mode={mode}
            onOpen={abrir}
          />
          <AuthPassesGraphic />
          <AuthDualFlowBlueprint />
          <SlideStackFooter tags={meta.tagsStack} />
        </article>
      );

    /* 14 · MODELO ENTIDAD-RELACIÓN SVG REAL */
    case 13:
      return (
        <article
          id={meta.id}
          className="flex flex-col gap-5 rounded-[var(--radius-deck)] border border-deck-ice-strong bg-deck-white p-6 shadow-lg shadow-deck-ink/8 sm:p-9"
        >
          <SlideTopBar
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            resumen={meta.resumen}
            mode={mode}
            onOpen={abrir}
          />
          <ErLegendStrip />
          <ErSvgBlueprint />
          <SlideStackFooter tags={meta.tagsStack} />
        </article>
      );

    /* 15 · SEGURIDAD RA3 Y COMPUERTA RBAC EN VIVO */
    case 14:
      return (
        <article
          id={meta.id}
          className="flex flex-col gap-5 rounded-[var(--radius-deck)] border border-deck-ice-strong bg-deck-white p-6 shadow-lg shadow-deck-ink/8 sm:p-9"
        >
          <SlideTopBar
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            resumen={meta.resumen}
            mode={mode}
            onOpen={abrir}
          />
          <RbacKeyringsGraphic />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
            <InteractiveRbacGate compact={false} />
            <div className="flex flex-col gap-4">
              <IsometricSecurityShield className="mx-auto h-auto w-40" />
              <DonutRbacChart />
            </div>
          </div>
          <SlideStackFooter tags={meta.tagsStack} />
        </article>
      );

    /* 16 · CALIDAD VERIFICADA: VITEST 93/93 Y CERO DEUDA */
    case 15:
      return (
        <article
          id={meta.id}
          className="flex flex-col gap-5 rounded-[var(--radius-deck)] bg-deck-ink p-6 text-deck-white shadow-xl shadow-deck-ink/15 sm:p-9"
        >
          <SlideTopBar
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            resumen={meta.resumen}
            dark
            mode={mode}
            onOpen={abrir}
          />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:items-center">
            <div className="rounded-2xl bg-deck-white p-4 text-deck-ink">
              <VerificationCharts />
            </div>
            <div className="flex flex-col gap-4 rounded-2xl bg-deck-white p-4 text-deck-ink">
              <StaircaseArchitectureChart />
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-deck-cobalt px-4 py-2.5 text-xs font-bold text-deck-white">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-deck-sky" aria-hidden="true" />
                  astro check: 0 errors, 0 warnings, 0 hints
                </span>
                <span className="font-mono text-[10px]">pnpm check + build</span>
              </div>
            </div>
          </div>
          <SlideStackFooter tags={meta.tagsStack} dark />
        </article>
      );

    /* 17 · DEMO EN VIVO Y CIERRE */
    default:
      return (
        <article
          id={meta.id}
          className="flex flex-col gap-6 rounded-[var(--radius-deck)] bg-deck-cobalt p-6 text-deck-white shadow-xl shadow-deck-ink/15 sm:p-9"
        >
          <SlideTopBar
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            resumen={meta.resumen}
            dark
            mode={mode}
            onOpen={abrir}
          />

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-deck-border-light bg-deck-cobalt-deep p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-deck-sky">
                <CheckCircle2 className="size-4" aria-hidden="true" />
                Edge Operativo · Cloudflare Workers
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-deck-pop px-3 py-0.5 font-mono text-[10px] font-bold">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                93/93 Vitest PASS
              </span>
            </div>

            <p className="max-w-3xl text-xs leading-relaxed text-deck-ice sm:text-sm">
              Plataforma desplegada en Cloudflare Workers lista para demostrar consultas REST,
              contratos WSDL SOAP, seguridad por roles, Drizzle ORM en D1 y flujo transaccional en vivo.
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <a
                href="/#explorador"
                className="inline-flex min-h-11 items-center justify-between rounded-xl bg-deck-white px-4 text-xs font-bold text-deck-cobalt transition-transform hover:-translate-y-0.5"
              >
                <span>Explorador SOA</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="/api/rest/health"
                className="inline-flex min-h-11 items-center justify-between rounded-xl bg-deck-cobalt px-4 font-mono text-[11px] font-bold text-deck-white transition-transform hover:-translate-y-0.5"
              >
                <span>/api/rest/health</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="/api/soap/ventas?wsdl"
                className="inline-flex min-h-11 items-center justify-between rounded-xl bg-deck-cobalt px-4 font-mono text-[11px] font-bold text-deck-white transition-transform hover:-translate-y-0.5"
              >
                <span>/api/soap/ventas?wsdl</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="/api/soap/mantenimiento?wsdl"
                className="inline-flex min-h-11 items-center justify-between rounded-xl bg-deck-cobalt px-4 font-mono text-[11px] font-bold text-deck-white transition-transform hover:-translate-y-0.5"
              >
                <span>/api/soap/mantenimiento?wsdl</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>

            <p className="border-t border-deck-border-light pt-3 font-mono text-[11px] text-deck-ice">
              Producción: https://motored360.innovaweb.pro/
            </p>
          </div>

          <SlideStackFooter tags={meta.tagsStack} dark />
        </article>
      );
  }
}

export function IconoCheckBadge(): JSX.Element {
  return <TechBrandIcon id="vitest" className="size-4" />;
}
