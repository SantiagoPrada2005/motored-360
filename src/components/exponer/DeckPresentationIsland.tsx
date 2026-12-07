import { useCallback, useEffect, useState, type JSX } from 'react';
import clsx from 'clsx';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  MessageSquareText,
  Presentation,
  X,
} from 'lucide-react';
import {
  BLOQUES_FILTRO,
  INDICE_DIAPOSITIVAS,
  type BloqueSlide,
} from './datosExposicion';
import { VisualSlide } from './SlideDeckCatalog';

const SPRING_CARD = { type: 'spring' as const, stiffness: 90, damping: 20 };

/**
 * Orquestador unificado del deck visual de 18 diapositivas y su modo presentador en pantalla completa.
 */
export default function DeckPresentationIsland(): JSX.Element {
  const reduce = useReducedMotion();
  const [modoDiapositivas, setModoDiapositivas] = useState(false);
  const [indiceActual, setIndiceActual] = useState(0);
  const [mostrarNotas, setMostrarNotas] = useState(true);
  const [bloqueFiltro, setBloqueFiltro] = useState<'todas' | BloqueSlide>('todas');

  const total = INDICE_DIAPOSITIVAS.length;
  const metaActual = INDICE_DIAPOSITIVAS[indiceActual] ?? INDICE_DIAPOSITIVAS[0];
  const progresoRatio = (indiceActual + 1) / total;

  const slidesCuadricula = INDICE_DIAPOSITIVAS.map((slide, idx) => ({
    slide,
    idx,
  })).filter(({ idx, slide }) => {
    if (idx === 0) {
      return false;
    }
    return bloqueFiltro === 'todas' || slide.bloque === bloqueFiltro;
  });

  const abrirEnDiapositiva = useCallback((idx: number): void => {
    setIndiceActual(idx);
    setModoDiapositivas(true);
  }, []);

  const siguiente = useCallback((): void => {
    setIndiceActual((prev) => (prev + 1 < total ? prev + 1 : prev));
  }, [total]);

  const anterior = useCallback((): void => {
    setIndiceActual((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  useEffect(() => {
    function manejarEventoExterno(evento: Event): void {
      if (evento instanceof CustomEvent && typeof evento.detail === 'number') {
        abrirEnDiapositiva(evento.detail);
      } else {
        abrirEnDiapositiva(0);
      }
    }

    window.addEventListener('motored:abrir-diapositivas', manejarEventoExterno);
    return () => window.removeEventListener('motored:abrir-diapositivas', manejarEventoExterno);
  }, [abrirEnDiapositiva]);

  useEffect(() => {
    if (!modoDiapositivas) {
      return;
    }

    function manejarTecla(evento: KeyboardEvent): void {
      if (evento.key === 'Escape') {
        setModoDiapositivas(false);
      } else if (evento.key === 'ArrowRight' || evento.key === ' ') {
        evento.preventDefault();
        siguiente();
      } else if (evento.key === 'ArrowLeft') {
        evento.preventDefault();
        anterior();
      } else if (evento.key === 'n' || evento.key === 'N') {
        setMostrarNotas((prev) => !prev);
      }
    }

    window.addEventListener('keydown', manejarTecla);
    return () => window.removeEventListener('keydown', manejarTecla);
  }, [modoDiapositivas, siguiente, anterior]);

  return (
    <div className="flex flex-col gap-8">
      {/* 01 · PORTADA A ANCHO COMPLETO */}
      <motion.section
        id="portada"
        initial={reduce ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.45, ease: 'easeOut' }}
      >
        <VisualSlide index={0} mode="card" onOpenSlide={abrirEnDiapositiva} />
      </motion.section>

      {/* BARRA DE ACCIÓN RÁPIDA Y FILTROS DE DIAPOSITIVAS */}
      <div
        id="diapositivas"
        className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-deck-ice-strong bg-deck-white px-5 py-4 shadow-xs lg:flex-row lg:items-center lg:justify-between"
      >
        <div>
          <p className="font-deck-display text-xl font-black tracking-tight text-deck-cobalt uppercase sm:text-2xl">
            DECK VISUAL DE 18 DIAPOSITIVAS
          </p>
          <p className="text-xs text-deck-ink-muted">
            Interactúa con los simuladores o haz clic en ampliar para proyectar en Modo Diapositivas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div role="tablist" aria-label="Filtrar diapositivas por tema" className="flex flex-wrap gap-1.5">
            {BLOQUES_FILTRO.map((bloque) => (
              <button
                key={bloque.id}
                type="button"
                role="tab"
                aria-selected={bloqueFiltro === bloque.id}
                onClick={() => setBloqueFiltro(bloque.id)}
                className={clsx(
                  'min-h-10 cursor-pointer rounded-full px-3 text-xs font-semibold transition-colors',
                  bloqueFiltro === bloque.id
                    ? 'bg-deck-ink text-deck-white'
                    : 'bg-deck-ice text-deck-ink-muted hover:text-deck-cobalt',
                )}
              >
                {bloque.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => abrirEnDiapositiva(0)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-deck-cobalt px-5 text-xs font-bold text-deck-white transition-transform duration-150 hover:bg-deck-cobalt-deep active:scale-[0.98]"
          >
            <Presentation className="size-4" aria-hidden="true" />
            Modo Diapositivas (18)
          </button>
        </div>
      </div>

      {/* 02–18 · CUADRÍCULA DE DIAPOSITIVAS */}
      <section aria-label="Diapositivas del proyecto" className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {slidesCuadricula.map(({ slide, idx }, pos) => (
          <motion.div
            key={slide.numero}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ ...SPRING_CARD, delay: reduce ? 0 : Math.min((pos % 3) * 0.06, 0.18) }}
            className="h-full"
          >
            <VisualSlide index={idx} mode="card" onOpenSlide={abrirEnDiapositiva} />
          </motion.div>
        ))}
      </section>

      {/* ESCENARIO FULLSCREEN DEL MODO DIAPOSITIVAS */}
      <AnimatePresence>
        {modoDiapositivas && metaActual && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Modo presentación MOTORED 360"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            className="fixed inset-0 z-50 flex min-h-dvh flex-col justify-between overflow-y-auto bg-deck-canvas p-4 sm:p-6 lg:p-8"
          >
            {/* Barra de progreso visual superior */}
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-3">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-deck-white/80">
                <motion.div
                  animate={{ scaleX: progresoRatio }}
                  transition={{ duration: reduce ? 0 : 0.2, ease: 'easeOut' }}
                  className="h-full w-full origin-left rounded-full bg-deck-cobalt"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-deck-cobalt px-3 py-1 font-mono text-xs font-bold text-deck-white">
                    {metaActual.numero} / {total}
                  </span>
                  <span className="hidden font-mono text-xs font-semibold text-deck-ink sm:inline">
                    {metaActual.categoria} · {metaActual.titulo}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMostrarNotas((prev) => !prev)}
                    className={clsx(
                      'inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors',
                      mostrarNotas
                        ? 'border-deck-cobalt bg-deck-ice text-deck-cobalt'
                        : 'border-deck-border bg-deck-white text-deck-ink-muted',
                    )}
                  >
                    <MessageSquareText className="size-4" aria-hidden="true" />
                    Notas (N)
                  </button>
                  <button
                    type="button"
                    onClick={() => setModoDiapositivas(false)}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-deck-border bg-deck-white px-4 text-xs font-semibold text-deck-ink hover:border-deck-cobalt hover:text-deck-cobalt"
                  >
                    <X className="size-4" aria-hidden="true" />
                    Salir (Esc)
                  </button>
                </div>
              </div>
            </div>

            {/* Escenario central con la diapositiva visual real */}
            <div className="mx-auto my-4 flex w-full max-w-5xl flex-1 flex-col justify-center gap-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={metaActual.numero}
                  initial={reduce ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
                  transition={{ duration: reduce ? 0 : 0.22, ease: 'easeOut' }}
                  className="w-full"
                >
                  <VisualSlide index={indiceActual} mode="stage" />
                </motion.div>
              </AnimatePresence>

              {mostrarNotas && (
                <div className="rounded-xl border border-deck-ice-strong bg-deck-white/95 px-4 py-3 shadow-xs">
                  <span className="font-mono text-[10px] font-bold tracking-wider text-deck-cobalt uppercase">
                    Guía del orador · Diapositiva {metaActual.numero}
                  </span>
                  <p className="mt-0.5 text-xs leading-relaxed text-deck-ink sm:text-sm">
                    {metaActual.notaOrador}
                  </p>
                </div>
              )}
            </div>

            {/* Barra inferior con paginación y flechas */}
            <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1">
                {INDICE_DIAPOSITIVAS.map((s, idx) => (
                  <button
                    key={s.numero}
                    type="button"
                    aria-label={`Ir a diapositiva ${s.numero}`}
                    onClick={() => setIndiceActual(idx)}
                    className={clsx(
                      'h-2.5 cursor-pointer rounded-full transition-all duration-200',
                      idx === indiceActual
                        ? 'w-7 bg-deck-cobalt'
                        : 'w-2.5 bg-deck-ink/20 hover:bg-deck-ink/40',
                    )}
                  />
                ))}
              </div>

              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={anterior}
                  disabled={indiceActual === 0}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-deck-border bg-deck-white px-5 text-xs font-semibold text-deck-ink transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={siguiente}
                  disabled={indiceActual === total - 1}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full bg-deck-cobalt px-5 text-xs font-semibold text-deck-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Siguiente
                  <ChevronRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
