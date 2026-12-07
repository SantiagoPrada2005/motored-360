import { useCallback, useEffect, useState, type JSX } from 'react';
import clsx from 'clsx';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Presentation, X } from 'lucide-react';
import {
  CAPAS_ARQUITECTURA,
  METRICAS_PROYECTO,
  MODULOS_SISTEMA,
  PASOS_FLUJO_SOA,
  PILARES_TECNICOS,
  TECNOLOGIAS_STACK,
} from './datosExposicion';

interface Diapositiva {
  numero: string;
  tema: 'cobalt' | 'cream';
  titulo: string;
  subtitulo: string;
  puntos: readonly { etiqueta: string; detalle: string }[];
  notaPie: string;
}

const DIAPOSITIVAS: readonly Diapositiva[] = [
  {
    numero: '01',
    tema: 'cobalt',
    titulo: 'MOTORED 360',
    subtitulo: 'Plataforma interoperable comercial y posventa de motocicletas sobre arquitectura SOA.',
    puntos: [
      { etiqueta: 'Propósito', detalle: 'Integrar inventario, clientes, ventas y mantenimiento en un solo ecosistema.' },
      { etiqueta: 'Protocolos', detalle: 'REST (JSON) para agilidad web + SOAP (XML + WSDL) para transacciones formales.' },
      { etiqueta: 'Despliegue', detalle: 'Cloudflare Workers en https://motored360.innovaweb.pro/' },
    ],
    notaPie: 'INTEP · Semestre 6 · Proyecto Integrador de Servicios Web',
  },
  {
    numero: '02',
    tema: 'cream',
    titulo: 'PILARES DEL DISEÑO',
    subtitulo: 'Tres decisiones arquitectónicas que sostienen el proyecto completo.',
    puntos: PILARES_TECNICOS.map((p) => ({
      etiqueta: `${p.numero} · ${p.titulo}`,
      detalle: p.descripcion,
    })),
    notaPie: 'Separación estricta: Endpoints → Integración → Servicios → Drizzle D1',
  },
  {
    numero: '03',
    tema: 'cobalt',
    titulo: 'CAPAS DEL STACK',
    subtitulo: 'Distribución en tres capas desacopladas con tipado estricto TypeScript.',
    puntos: CAPAS_ARQUITECTURA.map((c) => ({
      etiqueta: `${c.codigo} · ${c.titulo}`,
      detalle: `${c.piezas.join(' · ')} — ${c.resumen}`,
    })),
    notaPie: 'src/pages/ · src/lib/services/ · src/db/schema/',
  },
  {
    numero: '04',
    tema: 'cream',
    titulo: 'MÓDULOS Y CONTRATOS',
    subtitulo: 'Cinco módulos funcionales con distribución híbrida REST + SOAP y seguridad RA3.',
    puntos: [
      ...MODULOS_SISTEMA.map((m) => ({
        etiqueta: `${m.numero} · ${m.nombre} (${m.protocolo})`,
        detalle: `${m.ruta} — ${m.operaciones}`,
      })),
      {
        etiqueta: '05 · Seguridad Transversal',
        detalle: 'Better Auth + JWT Bearer (1h) + RBAC (administrador, vendedor, tecnico).',
      },
    ],
    notaPie: 'Contratos WSDL descargables en /api/soap/ventas?wsdl y /api/soap/mantenimiento?wsdl',
  },
  {
    numero: '05',
    tema: 'cobalt',
    titulo: 'FLUJO DE ORQUESTACIÓN SOA',
    subtitulo: 'Cómo viaja una venta desde la petición SOAP hasta D1 con compensación automática.',
    puntos: PASOS_FLUJO_SOA.map((p) => ({
      etiqueta: `${p.numero} · ${p.titulo} (${p.subtitulo})`,
      detalle: p.detalle,
    })),
    notaPie: 'Patrones: Fachada + Adaptador XML↔JSON + Orquestador Saga',
  },
  {
    numero: '06',
    tema: 'cream',
    titulo: 'STACK EDGE Y DATOS',
    subtitulo: 'Tecnologías clave que ejecutan, validan y persisten la plataforma.',
    puntos: TECNOLOGIAS_STACK.slice(0, 5).map((t) => ({
      etiqueta: `${t.nombre} (${t.version})`,
      detalle: t.fraseExposicion,
    })),
    notaPie: 'Bindings en wrangler.jsonc: DB (D1), SESSION (KV), BUCKET_MULTIMEDIA (R2)',
  },
  {
    numero: '07',
    tema: 'cobalt',
    titulo: 'SEGURIDAD, INTEROPERABILIDAD Y QA',
    subtitulo: 'Blindaje en producción, cliente externo en Python y evidencia automatizada.',
    puntos: [
      ...TECNOLOGIAS_STACK.slice(5).map((t) => ({
        etiqueta: `${t.nombre} (${t.version})`,
        detalle: t.fraseExposicion,
      })),
      {
        etiqueta: 'Evidencia Verificada',
        detalle: METRICAS_PROYECTO.map((m) => `${m.valor} ${m.etiqueta}`).join(' · '),
      },
    ],
    notaPie: '93 tests en Vitest aprobados · 0 errores en astro check',
  },
];

export default function PresenterModeIsland(): JSX.Element {
  const reduce = useReducedMotion();
  const [abierto, setAbierto] = useState(false);
  const [indice, setIndice] = useState(0);

  const total = DIAPOSITIVAS.length;
  const actual = DIAPOSITIVAS[indice] ?? DIAPOSITIVAS[0];

  const siguiente = useCallback((): void => {
    setIndice((prev) => (prev + 1 < total ? prev + 1 : prev));
  }, [total]);

  const anterior = useCallback((): void => {
    setIndice((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  useEffect(() => {
    if (!abierto) {
      return;
    }

    function manejarTecla(evento: KeyboardEvent): void {
      if (evento.key === 'Escape') {
        setAbierto(false);
      } else if (evento.key === 'ArrowRight' || evento.key === ' ') {
        evento.preventDefault();
        siguiente();
      } else if (evento.key === 'ArrowLeft') {
        evento.preventDefault();
        anterior();
      }
    }

    window.addEventListener('keydown', manejarTecla);
    return () => window.removeEventListener('keydown', manejarTecla);
  }, [abierto, siguiente, anterior]);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setIndice(0);
          setAbierto(true);
        }}
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-deck-cobalt px-4 text-xs font-semibold whitespace-nowrap text-deck-cream transition-transform duration-150 hover:bg-deck-cobalt-deep active:scale-[0.98]"
      >
        <Presentation className="size-4" aria-hidden="true" />
        Modo Diapositivas
      </button>

      <AnimatePresence>
        {abierto && actual && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Modo presentación de MOTORED 360"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            className="fixed inset-0 z-50 flex min-h-dvh flex-col justify-between bg-deck-canvas p-4 sm:p-8"
          >
            {/* Barra superior de presentación */}
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
              <span className="font-mono text-xs font-bold text-deck-ink">
                DIAPOSITIVA {actual.numero} / 0{total}
              </span>

              <div className="flex items-center gap-1.5">
                {DIAPOSITIVAS.map((slide, idx) => (
                  <button
                    key={slide.numero}
                    type="button"
                    aria-label={`Ir a diapositiva ${slide.numero}`}
                    onClick={() => setIndice(idx)}
                    className={clsx(
                      'h-2.5 cursor-pointer rounded-full transition-all duration-200',
                      idx === indice ? 'w-8 bg-deck-cobalt' : 'w-2.5 bg-deck-ink/20 hover:bg-deck-ink/40',
                    )}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setAbierto(false)}
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-deck-border bg-deck-white px-4 text-xs font-semibold text-deck-ink hover:border-deck-cobalt hover:text-deck-cobalt"
              >
                <X className="size-4" aria-hidden="true" />
                Salir
              </button>
            </div>

            {/* Tarjeta de diapositiva central */}
            <div className="mx-auto my-4 flex w-full max-w-6xl flex-1 items-center">
              <AnimatePresence mode="wait">
                <motion.article
                  key={actual.numero}
                  initial={reduce ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
                  transition={{ duration: reduce ? 0 : 0.24, ease: 'easeOut' }}
                  className={clsx(
                    'flex w-full flex-col justify-between gap-6 rounded-[var(--radius-deck)] p-6 shadow-xl sm:p-10',
                    actual.tema === 'cobalt'
                      ? 'bg-deck-cobalt text-deck-cream'
                      : 'bg-deck-cream text-deck-ink',
                  )}
                >
                  <div>
                    <span
                      className={clsx(
                        'inline-block rounded-full px-3 py-1 font-mono text-[11px] font-bold tracking-wider uppercase',
                        actual.tema === 'cobalt'
                          ? 'bg-deck-pop text-deck-white'
                          : 'bg-deck-cobalt text-deck-cream',
                      )}
                    >
                      MOTORED 360 · {actual.numero}
                    </span>

                    <h2
                      className={clsx(
                        'mt-4 font-deck-display text-5xl leading-[0.9] font-black tracking-tight uppercase sm:text-6xl',
                        actual.tema === 'cobalt' ? 'text-deck-cream' : 'text-deck-cobalt',
                      )}
                    >
                      {actual.titulo}
                    </h2>
                    <p
                      className={clsx(
                        'mt-3 max-w-3xl text-sm sm:text-base',
                        actual.tema === 'cobalt' ? 'text-deck-cream/90' : 'text-deck-ink-muted',
                      )}
                    >
                      {actual.subtitulo}
                    </p>
                  </div>

                  <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {actual.puntos.map((punto) => (
                      <li
                        key={punto.etiqueta}
                        className={clsx(
                          'rounded-[var(--radius-control)] p-4',
                          actual.tema === 'cobalt'
                            ? 'border border-deck-border-light bg-deck-cobalt-deep/70'
                            : 'border border-deck-border bg-deck-white',
                        )}
                      >
                        <p
                          className={clsx(
                            'text-xs font-bold uppercase tracking-wide',
                            actual.tema === 'cobalt' ? 'text-deck-cream' : 'text-deck-cobalt',
                          )}
                        >
                          {punto.etiqueta}
                        </p>
                        <p
                          className={clsx(
                            'mt-1 text-xs leading-relaxed sm:text-sm',
                            actual.tema === 'cobalt' ? 'text-deck-cream/90' : 'text-deck-ink-muted',
                          )}
                        >
                          {punto.detalle}
                        </p>
                      </li>
                    ))}
                  </ul>

                  <p
                    className={clsx(
                      'border-t pt-3 font-mono text-xs',
                      actual.tema === 'cobalt'
                        ? 'border-deck-border-light text-deck-cream/80'
                        : 'border-deck-border text-deck-ink-muted',
                    )}
                  >
                    {actual.notaPie}
                  </p>
                </motion.article>
              </AnimatePresence>
            </div>

            {/* Controles inferiores de navegación */}
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
              <p className="hidden font-mono text-xs text-deck-ink-muted sm:block">
                Usa las flechas ← / → o Esc para navegar
              </p>
              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={anterior}
                  disabled={indice === 0}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-deck-border bg-deck-white px-5 text-xs font-semibold text-deck-ink transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={siguiente}
                  disabled={indice === total - 1}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full bg-deck-cobalt px-5 text-xs font-semibold text-deck-cream transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Siguiente
                  <ChevronRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
