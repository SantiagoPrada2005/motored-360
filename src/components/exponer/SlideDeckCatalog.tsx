import type { JSX } from 'react';
import clsx from 'clsx';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Layers,
  Maximize2,
  ServerOff,
  Terminal,
} from 'lucide-react';
import {
  ENTREGABLES_PROYECTO,
  INDICE_DIAPOSITIVAS,
  MODULOS_SISTEMA,
} from './datosExposicion';
import {
  EdgeBindingsVisual,
  IsometricEdgeHub,
  IsometricPolyglotBridge,
  IsometricSecurityShield,
} from './assets/IsometricAssets';
import { TechBadgePill, TechBrandIcon, type TechIconId } from './assets/TechBrandIcons';
import {
  DonutRbacChart,
  ProtocolQuadrantMatrix,
  PyramidCoverageChart,
  StaircaseArchitectureChart,
  VerificationCharts,
} from './charts/DeckVisualDiagrams';
import {
  AdapterZodPipelineVisual,
  InteractiveErGraph,
  InteractiveRbacGate,
  InteractiveSagaFlow,
  IslandsArchitectureVisual,
  LiveTopologyCanvas,
  StackConstellationMap,
} from './charts/InteractiveStackVisuals';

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
  python: 'Python',
  vitest: 'Vitest',
};

function SlideHeader({
  numero,
  categoria,
  titulo,
  mode,
  onOpen,
}: {
  numero: string;
  categoria: string;
  titulo: string;
  mode: 'card' | 'stage';
  onOpen?: (() => void) | undefined;
}): JSX.Element {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-deck-border pb-2.5">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="rounded bg-deck-ice px-1.5 py-0.5 font-mono text-[10px] font-bold text-deck-cobalt">
            {numero}
          </span>
          <span className="font-mono text-[10px] font-semibold tracking-wider text-deck-ink-muted uppercase">
            {categoria}
          </span>
        </div>
        <h3
          className={clsx(
            'mt-1 font-deck-display font-black tracking-tight text-deck-ink uppercase',
            mode === 'stage' ? 'text-2xl sm:text-4xl' : 'text-xl sm:text-2xl',
          )}
        >
          {titulo}
        </h3>
      </div>

      {mode === 'card' && onOpen && (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Ampliar diapositiva ${numero}: ${titulo}`}
          className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-deck-ice text-deck-cobalt transition-colors hover:bg-deck-cobalt hover:text-deck-white"
        >
          <Maximize2 className="size-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

function SlideStageTags({ tags }: { tags: readonly TechIconId[] }): JSX.Element {
  return (
    <div className="flex flex-wrap items-center gap-1.5 border-t border-deck-border pt-2.5">
      <span className="mr-1 font-mono text-[10px] font-semibold text-deck-ink-muted uppercase">
        Stack:
      </span>
      {tags.map((id) => (
        <TechBadgePill key={id} id={id} label={LABELS_STACK[id]} />
      ))}
    </div>
  );
}

/**
 * Renderiza cualquiera de las 18 diapositivas visuales tanto en la cuadrícula como en el escenario.
 */
export function VisualSlide({ index, mode, onOpenSlide }: SlideCardProps): JSX.Element {
  const meta = INDICE_DIAPOSITIVAS[index] ?? INDICE_DIAPOSITIVAS[0];
  const isStage = mode === 'stage';
  const abrir = onOpenSlide ? () => onOpenSlide(index) : undefined;

  if (!meta) {
    return <></>;
  }

  switch (index) {
    /* 01 · PORTADA HERO */
    case 0:
      return (
        <article
          id={meta.id}
          className="relative overflow-hidden rounded-[var(--radius-deck)] border border-deck-ice-strong bg-gradient-to-br from-deck-white via-deck-white to-deck-ice p-6 shadow-lg shadow-deck-ink/8 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-deck-ink-muted">
            <span className="font-mono font-medium">INTEP · Semestre 6 · Proyecto Integrador</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-deck-ice px-3 py-1 font-mono text-[11px] font-bold text-deck-cobalt">
              <span className="size-2 rounded-full bg-deck-pop" aria-hidden="true" />
              18 Diapositivas · Stack Visual Interactivo
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="flex flex-col gap-4">
              <div>
                <p className="font-mono text-xs font-bold tracking-widest text-deck-cobalt uppercase">
                  Arquitectura Orientada a Servicios
                </p>
                <h1
                  className={clsx(
                    'mt-1 font-deck-display leading-[0.88] font-black tracking-tight text-deck-cobalt uppercase',
                    isStage ? 'text-5xl sm:text-7xl' : 'text-5xl sm:text-6xl lg:text-7xl',
                  )}
                >
                  MOTORED 360
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-deck-ink-muted sm:text-base">
                  Plataforma interoperable para la gestión comercial y posventa de motocicletas:
                  servicios REST (JSON), SOAP (XML + WSDL), seguridad RBAC y ejecución en Cloudflare Edge.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <TechBadgePill id="cloudflare" label="Workers + D1 + R2" />
                <TechBadgePill id="astro" label="Astro 7 SSR" />
                <TechBadgePill id="react" label="React 19" />
                <TechBadgePill id="soap" label="REST + SOAP" />
              </div>

              {mode === 'card' && abrir && (
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={abrir}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-deck-cobalt px-5 text-xs font-bold text-deck-white shadow-sm transition-transform duration-150 hover:bg-deck-cobalt-deep active:scale-[0.98]"
                  >
                    <Maximize2 className="size-4" aria-hidden="true" />
                    Iniciar Presentación (18 Slides)
                  </button>
                  <a
                    href="#stack"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-deck-ice-strong bg-deck-white px-5 text-xs font-bold text-deck-cobalt transition-colors hover:bg-deck-ice"
                  >
                    Explorar Stack Técnico
                  </a>
                </div>
              )}
            </div>

            <div className="mx-auto w-full max-w-[460px]">
              <IsometricEdgeHub className="h-auto w-full" />
            </div>
          </div>
        </article>
      );

    /* 02 · CONTENIDO / ÍNDICE 01–18 */
    case 1:
      return (
        <article
          id={meta.id}
          className="flex h-full flex-col justify-between gap-3 rounded-[var(--radius-card)] border border-deck-ice-strong bg-deck-white p-5 shadow-sm"
        >
          <SlideHeader
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            mode={mode}
            onOpen={abrir}
          />
          <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {INDICE_DIAPOSITIVAS.map((item, idx) => (
              <button
                key={item.numero}
                type="button"
                onClick={() => onOpenSlide?.(idx)}
                className="flex cursor-pointer items-center gap-1.5 rounded-md bg-deck-ice/60 px-2 py-1 text-left transition-colors hover:bg-deck-cobalt hover:text-deck-white"
              >
                <span className="font-mono text-[9px] font-bold opacity-80">{item.numero}</span>
                <span className="truncate text-[10px] font-semibold">{item.titulo}</span>
              </button>
            ))}
          </div>
          {isStage && <SlideStageTags tags={meta.tagsStack} />}
        </article>
      );

    /* 03 · MAPA VISUAL DEL STACK COMPLETO (NUEVA) */
    case 2:
      return (
        <article
          id={meta.id}
          className="flex h-full flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-deck-ice-strong bg-deck-white p-5 shadow-sm"
        >
          <SlideHeader
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            mode={mode}
            onOpen={abrir}
          />
          <StackConstellationMap compact={!isStage} />
          <p className="font-mono text-[10px] text-deck-ink-muted">
            12 tecnologías integradas en 4 carriles con separación estricta de responsabilidades
          </p>
        </article>
      );

    /* 04 · VISIÓN GENERAL Y TOPOLOGÍA EN VIVO */
    case 3:
      return (
        <article
          id={meta.id}
          className="flex h-full flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-deck-ice-strong bg-deck-white p-5 shadow-sm"
        >
          <SlideHeader
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            mode={mode}
            onOpen={abrir}
          />
          <LiveTopologyCanvas compact={!isStage} />
          <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
            <div className="rounded-lg bg-deck-ice px-2 py-1.5">
              <p className="font-mono font-bold text-deck-cobalt">14 ms</p>
              <p className="text-deck-ink-muted">Startup Edge</p>
            </div>
            <div className="rounded-lg bg-deck-ice px-2 py-1.5">
              <p className="font-mono font-bold text-deck-cobalt">REST + SOAP</p>
              <p className="text-deck-ink-muted">Doble protocolo</p>
            </div>
            <div className="rounded-lg bg-deck-ice px-2 py-1.5">
              <p className="font-mono font-bold text-deck-cobalt">Producción</p>
              <p className="text-deck-ink-muted">innovaweb.pro</p>
            </div>
          </div>
          {isStage && <SlideStageTags tags={meta.tagsStack} />}
        </article>
      );

    /* 05 · PROBLEMA Y SOLUCIÓN */
    case 4:
      return (
        <article
          id={meta.id}
          className="flex h-full flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-deck-ice-strong bg-deck-white p-5 shadow-sm"
        >
          <SlideHeader
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            mode={mode}
            onOpen={abrir}
          />
          <div className="grid grid-cols-3 gap-2.5 text-center">
            {[
              { icono: Layers, titulo: 'Silos aislados', desc: 'Inventario y taller desconectados' },
              { icono: AlertTriangle, titulo: 'Sin contratos', desc: 'Riesgo de stock inconsistente' },
              { icono: ServerOff, titulo: 'Cero trazabilidad', desc: 'Sin historial único ni auditoría' },
            ].map((p) => {
              const Icono = p.icono;
              return (
                <div key={p.titulo} className="flex flex-col items-center gap-1.5 rounded-xl bg-deck-ice p-2.5">
                  <span className="grid size-10 place-items-center rounded-full bg-deck-white text-deck-cobalt shadow-2xs">
                    <Icono className="size-4" aria-hidden="true" />
                  </span>
                  <p className="text-[11px] font-bold text-deck-ink">{p.titulo}</p>
                  <p className="text-[10px] leading-tight text-deck-ink-muted">{p.desc}</p>
                </div>
              );
            })}
          </div>
          <div className="rounded-xl bg-deck-cobalt px-4 py-3 text-deck-white">
            <p className="font-mono text-[10px] font-bold text-deck-sky uppercase">
              Solución MOTORED 360
            </p>
            <p className="mt-0.5 text-xs leading-snug">
              Orquestación SOA transaccional que descuenta stock en D1 y agenda alistamiento en una
              sola operación atómica.
            </p>
          </div>
          {isStage && <SlideStageTags tags={meta.tagsStack} />}
        </article>
      );

    /* 06 · INFRAESTRUCTURA CLOUDFLARE EDGE (NUEVA) */
    case 5:
      return (
        <article
          id={meta.id}
          className="flex h-full flex-col justify-between gap-3 rounded-[var(--radius-card)] border border-deck-ice-strong bg-deck-white p-5 shadow-sm"
        >
          <SlideHeader
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            mode={mode}
            onOpen={abrir}
          />
          <div className="rounded-xl bg-deck-ice/65 p-2">
            <EdgeBindingsVisual className="mx-auto h-auto w-full max-w-[380px]" />
          </div>
          <p className="font-mono text-[10px] text-deck-cobalt">
            import &#123; env &#125; from &apos;cloudflare:workers&apos; · Bindings en wrangler.jsonc
          </p>
          {isStage && <SlideStageTags tags={meta.tagsStack} />}
        </article>
      );

    /* 07 · COBERTURA DEL SISTEMA (PIRÁMIDE) */
    case 6:
      return (
        <article
          id={meta.id}
          className="flex h-full flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-deck-ice-strong bg-deck-white p-5 shadow-sm"
        >
          <SlideHeader
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            mode={mode}
            onOpen={abrir}
          />
          <PyramidCoverageChart compact={!isStage} />
          <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
            <div className="rounded-lg bg-deck-ice px-2 py-1.5">
              <p className="font-bold text-deck-cobalt">5 Módulos</p>
              <p className="text-[10px] text-deck-ink-muted">REST + SOAP</p>
            </div>
            <div className="rounded-lg bg-deck-ice px-2 py-1.5">
              <p className="font-bold text-deck-cobalt">10 Tablas</p>
              <p className="text-[10px] text-deck-ink-muted">SQLite D1</p>
            </div>
            <div className="rounded-lg bg-deck-ice px-2 py-1.5">
              <p className="font-bold text-deck-cobalt">164 Casos</p>
              <p className="text-[10px] text-deck-ink-muted">Matriz QA</p>
            </div>
          </div>
          {isStage && <SlideStageTags tags={meta.tagsStack} />}
        </article>
      );

    /* 08 · ARQUITECTURA ESCALONADA EN EL EDGE */
    case 7:
      return (
        <article
          id={meta.id}
          className="flex h-full flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-deck-ice-strong bg-deck-white p-5 shadow-sm"
        >
          <SlideHeader
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            mode={mode}
            onOpen={abrir}
          />
          <StaircaseArchitectureChart />
          <p className="text-xs leading-relaxed text-deck-ink-muted">
            Desacoplamiento estricto: cada capa consume contratos tipados sin filtrar detalles
            internos ni dependencias entre infraestructura y dominio.
          </p>
          {isStage && <SlideStageTags tags={meta.tagsStack} />}
        </article>
      );

    /* 09 · ARQUITECTURA DE ISLAS (ASTRO 7 + REACT 19 + TAILWIND V4) */
    case 8:
      return (
        <article
          id={meta.id}
          className="flex h-full flex-col justify-between gap-3 rounded-[var(--radius-card)] border border-deck-ice-strong bg-deck-white p-5 shadow-sm"
        >
          <SlideHeader
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            mode={mode}
            onOpen={abrir}
          />
          <IslandsArchitectureVisual compact={!isStage} />
          <div className="flex flex-wrap gap-1.5">
            <TechBadgePill id="astro" label="Páginas <150 LOC" />
            <TechBadgePill id="tailwind" label="Tokens CSS v4" />
          </div>
          {isStage && <SlideStageTags tags={meta.tagsStack} />}
        </article>
      );

    /* 10 · PIPELINE XML <-> ZOD V4 <-> ADAPTADOR */
    case 9:
      return (
        <article
          id={meta.id}
          className="flex h-full flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-deck-ice-strong bg-deck-white p-5 shadow-sm"
        >
          <SlideHeader
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            mode={mode}
            onOpen={abrir}
          />
          <AdapterZodPipelineVisual compact={!isStage} />
          <div className="rounded-lg bg-deck-ink px-3 py-2 font-mono text-[10px] text-deck-ice">
            z.email() · z.treeifyError() · xmlADatosVenta() · db.batch()
          </div>
          {isStage && <SlideStageTags tags={meta.tagsStack} />}
        </article>
      );

    /* 11 · SIMULADOR DE SECUENCIA Y SAGA */
    case 10:
      return (
        <article
          id={meta.id}
          className="flex h-full flex-col justify-between gap-3 rounded-[var(--radius-card)] border border-deck-ice-strong bg-deck-white p-5 shadow-sm"
        >
          <SlideHeader
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            mode={mode}
            onOpen={abrir}
          />
          <InteractiveSagaFlow compact={!isStage} />
          <p className="font-mono text-[10px] text-deck-ink-muted">
            src/lib/integration/orquestador-venta.ts · Compensación inversa ante error
          </p>
        </article>
      );

    /* 12 · MODELO ENTIDAD-RELACIÓN INTERACTIVO */
    case 11:
      return (
        <article
          id={meta.id}
          className="flex h-full flex-col justify-between gap-3 rounded-[var(--radius-card)] border border-deck-ice-strong bg-deck-white p-5 shadow-sm"
        >
          <SlideHeader
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            mode={mode}
            onOpen={abrir}
          />
          <InteractiveErGraph compact={!isStage} />
          <p className="font-mono text-[10px] text-deck-cobalt">
            src/db/schema/ · $inferSelect / $inferInsert · 10 tablas en D1
          </p>
        </article>
      );

    /* 13 · CUADRANTE REST VS SOAP VS RPC */
    case 12:
      return (
        <article
          id={meta.id}
          className="flex h-full flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-deck-ice-strong bg-deck-white p-5 shadow-sm"
        >
          <SlideHeader
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            mode={mode}
            onOpen={abrir}
          />
          <ProtocolQuadrantMatrix />
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            {MODULOS_SISTEMA.slice(0, 4).map((m) => (
              <div key={m.numero} className="truncate rounded bg-deck-ice px-2 py-1 font-mono">
                <strong className="text-deck-cobalt">{m.protocolo}</strong> {m.nombre}
              </div>
            ))}
          </div>
          {isStage && <SlideStageTags tags={meta.tagsStack} />}
        </article>
      );

    /* 14 · SEGURIDAD RA3 Y SIMULADOR RBAC EN VIVO */
    case 13:
      return (
        <article
          id={meta.id}
          className="flex h-full flex-col justify-between gap-3 rounded-[var(--radius-card)] border border-deck-ice-strong bg-deck-white p-5 shadow-sm"
        >
          <SlideHeader
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            mode={mode}
            onOpen={abrir}
          />
          <InteractiveRbacGate compact={!isStage} />
          {isStage ? (
            <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1.2fr_0.8fr]">
              <DonutRbacChart />
              <IsometricSecurityShield className="mx-auto h-auto w-28" />
            </div>
          ) : (
            <DonutRbacChart />
          )}
        </article>
      );

    /* 15 · CLIENTE POLÍGLOTA EN PYTHON */
    case 14:
      return (
        <article
          id={meta.id}
          className="flex h-full flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-deck-ice-strong bg-deck-white p-5 shadow-sm"
        >
          <SlideHeader
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            mode={mode}
            onOpen={abrir}
          />
          <IsometricPolyglotBridge className="mx-auto h-auto w-full max-w-[300px]" />
          <div className="rounded-xl bg-deck-ink p-3 text-deck-white">
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-deck-sky">
              <Terminal className="size-3.5" aria-hidden="true" />
              <span>docs/entregables/06_APLICACION_CLIENTE/codigo_fuente/main.py</span>
            </div>
            <p className="mt-1 text-[11px] leading-snug text-deck-ice">
              Obtiene token Bearer en <code className="text-deck-sky">/api/rest/auth</code>, consulta
              motos con <code className="text-deck-sky">requests</code> y ejecuta ventas/citas vía WSDL
              con <code className="text-deck-sky">zeep</code>.
            </p>
          </div>
          {isStage && <SlideStageTags tags={meta.tagsStack} />}
        </article>
      );

    /* 16 · CALIDAD Y PRUEBAS */
    case 15:
      return (
        <article
          id={meta.id}
          className="flex h-full flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-deck-ice-strong bg-deck-white p-5 shadow-sm"
        >
          <SlideHeader
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            mode={mode}
            onOpen={abrir}
          />
          <VerificationCharts />
          <div className="flex items-center justify-between rounded-lg bg-deck-cobalt px-3 py-2 text-xs font-semibold text-deck-white">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-deck-sky" aria-hidden="true" />
              astro check: 0 errors, 0 warnings
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px]">
              <TechBrandIcon id="vitest" className="size-3.5 text-deck-sky" />
              93 tests
            </span>
          </div>
          {isStage && <SlideStageTags tags={meta.tagsStack} />}
        </article>
      );

    /* 17 · LOS 10 ENTREGABLES */
    case 16:
      return (
        <article
          id={meta.id}
          className="flex h-full flex-col justify-between gap-3 rounded-[var(--radius-card)] border border-deck-ice-strong bg-deck-white p-5 shadow-sm"
        >
          <SlideHeader
            numero={meta.numero}
            categoria={meta.categoria}
            titulo={meta.titulo}
            mode={mode}
            onOpen={abrir}
          />
          <div className="grid grid-cols-2 gap-1.5">
            {ENTREGABLES_PROYECTO.map((ent) => (
              <div key={ent.codigo} className="rounded-lg bg-deck-ice px-2.5 py-1.5">
                <div className="flex items-center gap-1.5">
                  <Clock className="size-3 shrink-0 text-deck-cobalt" aria-hidden="true" />
                  <span className="truncate font-mono text-[10px] font-bold text-deck-cobalt">
                    {ent.carpeta}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-[10px] text-deck-ink-muted">{ent.contenido}</p>
              </div>
            ))}
          </div>
          {isStage && <SlideStageTags tags={meta.tagsStack} />}
        </article>
      );

    /* 18 · CIERRE Y DEMO EN VIVO */
    default:
      return (
        <article
          id={meta.id}
          className="flex h-full flex-col justify-between gap-4 rounded-[var(--radius-card)] bg-deck-cobalt p-5 text-deck-white shadow-md"
        >
          <div className="flex items-start justify-between gap-2 border-b border-deck-border-light pb-2.5">
            <div>
              <span className="rounded bg-deck-pop px-2 py-0.5 font-mono text-[10px] font-bold uppercase">
                18 · Demo en Vivo
              </span>
              <h3 className="mt-1.5 font-deck-display text-2xl font-black uppercase sm:text-3xl">
                {meta.titulo}
              </h3>
            </div>
            {mode === 'card' && abrir && (
              <button
                type="button"
                onClick={abrir}
                aria-label="Ampliar diapositiva 18"
                className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-deck-cobalt-deep text-deck-white hover:bg-deck-pop"
              >
                <Maximize2 className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="text-xs leading-relaxed text-deck-ice sm:text-sm">
            Sistema activo en Cloudflare Workers listo para demostrar consumo REST, contratos WSDL
            SOAP, RBAC y arquitectura limpia.
          </p>

          <div className="flex flex-wrap gap-1.5">
            <TechBadgePill id="cloudflare" label="Edge Worker" inverted />
            <TechBadgePill id="astro" label="Astro 7" inverted />
            <TechBadgePill id="react" label="React 19" inverted />
            <TechBadgePill id="drizzle" label="D1 SQLite" inverted />
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <a
              href="/#explorador"
              className="inline-flex min-h-11 items-center justify-between rounded-xl bg-deck-white px-3.5 text-xs font-bold text-deck-cobalt transition-transform hover:-translate-y-0.5"
            >
              <span>Explorador SOA en Vivo</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="/api/rest/health"
              className="inline-flex min-h-11 items-center justify-between rounded-xl bg-deck-cobalt-deep px-3.5 font-mono text-[11px] font-bold text-deck-white transition-transform hover:-translate-y-0.5"
            >
              <span>/api/rest/health</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="/api/soap/ventas?wsdl"
              className="inline-flex min-h-11 items-center justify-between rounded-xl bg-deck-cobalt-deep px-3.5 font-mono text-[11px] font-bold text-deck-white transition-transform hover:-translate-y-0.5"
            >
              <span>/api/soap/ventas?wsdl</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="/api/soap/mantenimiento?wsdl"
              className="inline-flex min-h-11 items-center justify-between rounded-xl bg-deck-cobalt-deep px-3.5 font-mono text-[11px] font-bold text-deck-white transition-transform hover:-translate-y-0.5"
            >
              <span>/api/soap/mantenimiento?wsdl</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <p className="border-t border-deck-border-light pt-2 font-mono text-[10px] text-deck-ice">
            Producción: https://motored360.innovaweb.pro/
          </p>
        </article>
      );
  }
}
