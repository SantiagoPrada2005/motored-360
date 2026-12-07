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
import { INDICE_DIAPOSITIVAS } from './datosExposicion';
import { VisualSlide } from './SlideDeckCatalog';

const SPRING_LAMELLA = { type: 'spring' as const, stiffness: 85, damping: 20 };

/**
 * Experiencia inmersiva de 10 láminas gráficas a gran formato + Modo Proyector 100dvh.
 */
export default function DeckPresentationIsland(): JSX.Element {
  const reduce = useReducedMotion();
  const [modoProyector, setModoProyector] = useState(false);
  const [indiceActual, setIndiceActual] = useState(0);
  const [mostrarNotas, setMostrarNotas] = useState(true);

  const total = INDICE_DIAPOSITIVAS.length;
  const metaActual = INDICE_DIAPOSITIVAS[indiceActual] ?? INDICE_DIAPOSITIVAS[0];
  const progresoRatio = (indiceActual + 1) / total;

  const abrirEnLamina = useCallback((idx: number): void => {
    setIndiceActual(idx);
    setModoProyector(true);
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
        abrirEnLamina(evento.detail);
      } else {
        abrirEnLamina(0);
      }
    }

    window.addEventListener('motored:abrir-diapositivas', manejarEventoExterno);
    return () => window.removeEventListener('motored:abrir-diapositivas', manejarEventoExterno);
  }, [abrirEnLamina]);

  useEffect(() => {
    if (!modoProyector) {
      return;
    }

    function manejarTecla(evento: KeyboardEvent): void {
      if (evento.key === 'Escape') {
        setModoProyector(false);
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
  }, [modoProyector, siguiente, anterior]);

  return (
    <div className="flex flex-col gap-8">
      {/* 01 · PORTADA CINEMATOGRÁFICA */}
      <motion.section
        id="portada"
        initial={reduce ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.45, ease: 'easeOut' }}
      >
        <VisualSlide index={0} mode="card" onOpenSlide={abrirEnLamina} />
      </motion.section>

      {/* BARRA ÍNDICE COMPACTA DE CAPÍTULOS (01..10) + ACCIÓN PROYECTOR */}
      <nav
        id="diapositivas"
        aria-label="Índice rápido de láminas"
        className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-deck-ice-strong bg-deck-white px-4 py-3.5 shadow-xs lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {INDICE_DIAPOSITIVAS.map((slide) => (
            <a
              key={slide.numero}
              href={`#${slide.id}`}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-deck-ice px-3 text-[11px] font-semibold text-deck-ink transition-colors hover:bg-deck-cobalt hover:text-deck-white"
            >
              <span className="font-mono text-[10px] font-bold text-deck-cobalt">{slide.numero}</span>
              <span className="hidden sm:inline">{slide.categoria}</span>
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => abrirEnLamina(0)}
          className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-deck-cobalt px-5 text-xs font-bold text-deck-white transition-transform duration-150 hover:bg-deck-cobalt-deep active:scale-[0.98]"
        >
          <Presentation className="size-4" aria-hidden="true" />
          Modo Proyector (10 Láminas)
        </button>
      </nav>

      {/* 02–10 · LÁMINAS INMERSIVAS A ANCHO COMPLETO */}
      <section aria-label="Láminas de exposición" className="flex flex-col gap-8">
        {INDICE_DIAPOSITIVAS.slice(1).map((slide, idx) => {
          const slideIndex = idx + 1;
          return (
            <motion.div
              key={slide.numero}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={SPRING_LAMELLA}
            >
              <VisualSlide index={slideIndex} mode="card" onOpenSlide={abrirEnLamina} />
            </motion.div>
          );
        })}
      </section>

      {/* ESCENARIO FULLSCREEN DEL MODO PROYECTOR (100dvh) */}
      <AnimatePresence>
        {modoProyector && metaActual && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Modo proyector MOTORED 360"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            className="fixed inset-0 z-50 flex min-h-dvh flex-col justify-between overflow-y-auto bg-deck-ink p-4 sm:p-6 lg:p-8"
          >
            {/* Barra de progreso superior */}
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-3">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-deck-white/15">
                <motion.div
                  animate={{ scaleX: progresoRatio }}
                  transition={{ duration: reduce ? 0 : 0.2, ease: 'easeOut' }}
                  className="h-full w-full origin-left rounded-full bg-deck-sky"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-deck-cobalt px-3 py-1 font-mono text-xs font-bold text-deck-white">
                    {metaActual.numero} / {total}
                  </span>
                  <span className="hidden font-mono text-xs font-semibold text-deck-ice sm:inline">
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
                        ? 'border-deck-sky bg-deck-cobalt text-deck-white'
                        : 'border-deck-border-light bg-deck-white/10 text-deck-ice',
                    )}
                  >
                    <MessageSquareText className="size-4" aria-hidden="true" />
                    Notas (N)
                  </button>
                  <button
                    type="button"
                    onClick={() => setModoProyector(false)}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full bg-deck-white px-4 text-xs font-semibold text-deck-ink hover:bg-deck-ice"
                  >
                    <X className="size-4" aria-hidden="true" />
                    Salir (Esc)
                  </button>
                </div>
              </div>
            </div>

            {/* Escenario central con la lámina a escala completa */}
            <div className="mx-auto my-4 flex w-full max-w-6xl flex-1 flex-col justify-center gap-3">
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
                <div className="rounded-xl border border-deck-border-light bg-deck-white/10 px-4 py-3 text-deck-white backdrop-blur-sm">
                  <span className="font-mono text-[10px] font-bold tracking-wider text-deck-sky uppercase">
                    Guía del orador · Lámina {metaActual.numero}
                  </span>
                  <p className="mt-0.5 text-xs leading-relaxed text-deck-ice sm:text-sm">
                    {metaActual.notaOrador}
                  </p>
                </div>
              )}
            </div>

            {/* Barra inferior con paginación y flechas */}
            <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {INDICE_DIAPOSITIVAS.map((s, idx) => (
                  <button
                    key={s.numero}
                    type="button"
                    aria-label={`Ir a lámina ${s.numero}`}
                    onClick={() => setIndiceActual(idx)}
                    className={clsx(
                      'h-2.5 cursor-pointer rounded-full transition-all duration-200',
                      idx === indiceActual
                        ? 'w-8 bg-deck-sky'
                        : 'w-2.5 bg-deck-white/30 hover:bg-deck-white/60',
                    )}
                  />
                ))}
              </div>

              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={anterior}
                  disabled={indiceActual === 0}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full bg-deck-white/15 px-5 text-xs font-semibold text-deck-white transition-opacity hover:bg-deck-white/25 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={siguiente}
                  disabled={indiceActual === total - 1}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full bg-deck-cobalt px-5 text-xs font-semibold text-deck-white transition-opacity hover:bg-deck-cobalt-deep disabled:cursor-not-allowed disabled:opacity-40"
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
