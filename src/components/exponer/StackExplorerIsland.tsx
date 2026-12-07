import { useState, type JSX } from 'react';
import clsx from 'clsx';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, FileCode2, Sparkles, ArrowUpRight } from 'lucide-react';
import {
  CATEGORIAS_STACK,
  TECNOLOGIAS_STACK,
  type CategoriaStack,
} from './datosExposicion';

const SPRING_PANEL = { type: 'spring' as const, stiffness: 110, damping: 22 };

export default function StackExplorerIsland(): JSX.Element {
  const reduce = useReducedMotion();
  const [categoria, setCategoria] = useState<'todas' | CategoriaStack>('todas');
  const [seleccionadaId, setSeleccionadaId] = useState<string>(TECNOLOGIAS_STACK[0]?.id ?? '');

  const filtradas =
    categoria === 'todas'
      ? TECNOLOGIAS_STACK
      : TECNOLOGIAS_STACK.filter((tec) => tec.categoria === categoria);

  const actual =
    filtradas.find((tec) => tec.id === seleccionadaId) ??
    filtradas[0] ??
    TECNOLOGIAS_STACK[0];

  function seleccionarCategoria(nueva: 'todas' | CategoriaStack): void {
    setCategoria(nueva);
    const lista =
      nueva === 'todas'
        ? TECNOLOGIAS_STACK
        : TECNOLOGIAS_STACK.filter((tec) => tec.categoria === nueva);
    if (lista[0] && !lista.some((t) => t.id === seleccionadaId)) {
      setSeleccionadaId(lista[0].id);
    }
  }

  if (!actual) {
    return <></>;
  }

  return (
    <motion.section
      id="stack"
      aria-labelledby="stack-explorador-titulo"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={SPRING_PANEL}
      className="overflow-hidden rounded-[var(--radius-deck)] border border-deck-ice-strong bg-deck-white p-6 shadow-md shadow-deck-ink/8 sm:p-8"
    >
      <div className="flex flex-col gap-4 border-b border-deck-border pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2
            id="stack-explorador-titulo"
            className="font-deck-display text-4xl leading-[0.95] font-black tracking-tight text-deck-cobalt uppercase sm:text-5xl"
          >
            EXPLORADOR DEL STACK COMPLETO
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-deck-ink-muted">
            Selecciona cualquier tecnología para conocer su rol exacto en MOTORED 360, por qué se
            eligió y dónde vive en el código fuente.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar tecnologías por capa"
          className="flex flex-wrap gap-1.5"
        >
          {CATEGORIAS_STACK.map((cat) => {
            const activa = categoria === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activa}
                onClick={() => seleccionarCategoria(cat.id)}
                className={clsx(
                  'min-h-11 cursor-pointer rounded-full px-3.5 text-xs font-semibold transition-colors duration-150',
                  activa
                    ? 'bg-deck-cobalt text-deck-white'
                    : 'bg-deck-ice text-deck-ink-muted hover:text-deck-cobalt',
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[0.95fr_1.35fr]">
        {/* Lista interactiva de tecnologías */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
          {filtradas.map((tec) => {
            const esActual = tec.id === actual.id;
            return (
              <button
                key={tec.id}
                type="button"
                onClick={() => setSeleccionadaId(tec.id)}
                className={clsx(
                  'flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-[var(--radius-control)] border px-4 py-3 text-left transition-all duration-150',
                  esActual
                    ? 'border-deck-cobalt bg-deck-cobalt text-deck-white shadow-sm'
                    : 'border-deck-ice-strong bg-deck-ice/60 text-deck-ink hover:border-deck-cobalt/50 hover:bg-deck-ice',
                )}
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">{tec.nombre}</p>
                  <p
                    className={clsx(
                      'truncate font-mono text-[11px]',
                      esActual ? 'text-deck-ice' : 'text-deck-ink-muted',
                    )}
                  >
                    {tec.categoriaLabel}
                  </p>
                </div>
                <span
                  className={clsx(
                    'shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold',
                    esActual
                      ? 'bg-deck-pop text-deck-white'
                      : 'bg-deck-white text-deck-cobalt',
                  )}
                >
                  {tec.version}
                </span>
              </button>
            );
          })}
        </div>

        {/* Ficha explicativa animada de la tecnología seleccionada */}
        <div className="rounded-[var(--radius-card)] bg-deck-cobalt p-6 text-deck-white sm:p-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={actual.id}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduce ? 0 : 0.22, ease: 'easeOut' }}
              className="flex h-full flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-deck-border-light pb-4">
                  <div>
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-deck-cream/80 uppercase">
                      {actual.categoriaLabel}
                    </span>
                    <h3 className="mt-1 font-deck-display text-3xl leading-none font-black uppercase sm:text-4xl">
                      {actual.nombre}
                    </h3>
                  </div>
                  <span className="rounded-full bg-deck-white px-3 py-1 font-mono text-xs font-bold text-deck-cobalt">
                    {actual.version}
                  </span>
                </div>

                <p className="text-sm font-medium text-deck-white">{actual.resumenCorto}</p>

                <div className="rounded-[var(--radius-control)] bg-deck-cobalt-deep/85 p-4">
                  <p className="font-mono text-[10px] font-bold tracking-wider text-deck-ice uppercase">
                    Explicación clara en el proyecto
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-deck-white">
                    {actual.explicacionClara}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-[var(--radius-control)] border border-deck-border-light p-3.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-deck-white">
                      <CheckCircle2 className="size-4 text-deck-sky" aria-hidden="true" />
                      Por qué se eligió
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-deck-ice">
                      {actual.porQueElegida}
                    </p>
                  </div>

                  <div className="rounded-[var(--radius-control)] border border-deck-border-light p-3.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-deck-white">
                      <FileCode2 className="size-4 text-deck-sky" aria-hidden="true" />
                      Archivos reales en el repo
                    </div>
                    <ul className="mt-1.5 flex flex-col gap-1">
                      {actual.archivosClave.map((archivo) => (
                        <li
                          key={archivo}
                          className="truncate font-mono text-[11px] text-deck-ice"
                        >
                          {archivo}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Resumen oral para exposición */}
              <div className="flex items-start gap-3 rounded-[var(--radius-control)] bg-deck-white p-4 text-deck-ink">
                <Sparkles className="mt-0.5 size-4 shrink-0 text-deck-pop" aria-hidden="true" />
                <div className="flex-1">
                  <p className="font-mono text-[10px] font-bold tracking-wider text-deck-cobalt uppercase">
                    Idea clave para exponer en 15 segundos
                  </p>
                  <p className="mt-0.5 text-xs font-semibold leading-relaxed text-deck-ink">
                    {actual.fraseExposicion}
                  </p>
                </div>
                <ArrowUpRight className="size-4 shrink-0 text-deck-cobalt" aria-hidden="true" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
