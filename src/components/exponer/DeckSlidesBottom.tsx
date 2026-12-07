import type { JSX } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Database, ShieldCheck, Check } from 'lucide-react';
import { METRICAS_PROYECTO, TABLAS_MODELO_D1 } from './datosExposicion';

const SPRING_SOFT = { type: 'spring' as const, stiffness: 85, damping: 20 };

export default function DeckSlidesBottom(): JSX.Element {
  const reduce = useReducedMotion();

  return (
    <div id="metricas" className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* SLIDE 10: PROBADO CON NÚMEROS (COBALT + GRÁFICO DE BARRAS ANIMADO EN CREMA) */}
      <motion.article
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={SPRING_SOFT}
        className="grid grid-cols-1 gap-6 rounded-[var(--radius-deck)] bg-deck-cobalt p-6 text-deck-cream shadow-md shadow-deck-ink/10 sm:grid-cols-[0.9fr_1.1fr] sm:p-8"
      >
        <div className="flex flex-col justify-between gap-6">
          <div>
            <h2 className="font-deck-display text-4xl leading-[0.9] font-black tracking-tight uppercase sm:text-5xl">
              PROBADO CON NÚMEROS
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-deck-cream/85 sm:text-sm">
              Cifras reales verificadas directamente sobre la base de código actual, pruebas
              automatizadas y diagnósticos estáticos.
            </p>
          </div>

          <div className="flex flex-col gap-4 border-t border-deck-border-light pt-4">
            <div>
              <p className="font-deck-display text-3xl leading-none font-black">93 Tests</p>
              <p className="mt-1 text-xs text-deck-cream/80">
                9 suites Vitest aprobadas: dominio, adaptador SOAP, RBAC y Postman.
              </p>
            </div>
            <div>
              <p className="font-deck-display text-3xl leading-none font-black">0 Errores</p>
              <p className="mt-1 text-xs text-deck-cream/80">
                Diagnóstico limpio en astro check sobre 93 archivos del repositorio.
              </p>
            </div>
          </div>
        </div>

        {/* Gráfico vertical animado fiel al estilo del diseño de referencia */}
        <div className="flex flex-col justify-end rounded-[var(--radius-card)] bg-deck-cobalt-deep/55 p-4 sm:p-5">
          <div className="grid h-64 grid-cols-5 items-end gap-2.5 border-b border-deck-border-light pb-3">
            {METRICAS_PROYECTO.map((bar, idx) => (
              <div key={bar.etiqueta} className="flex h-full flex-col items-center justify-end gap-1.5">
                <span className="font-mono text-xs font-bold text-deck-cream">{bar.valor}</span>
                <div className="flex h-48 w-full items-end">
                  <motion.div
                    initial={reduce ? { height: `${bar.alturaPorcentaje}%` } : { height: '0%' }}
                    whileInView={{ height: `${bar.alturaPorcentaje}%` }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.08 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    title={bar.detalle}
                    className="w-full rounded-t-md bg-deck-cream shadow-sm transition-colors duration-200 hover:bg-deck-pop"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2.5 grid grid-cols-5 gap-2.5 text-center">
            {METRICAS_PROYECTO.map((bar) => (
              <span
                key={bar.etiqueta}
                className="truncate font-mono text-[10px] font-medium text-deck-cream/85"
              >
                {bar.etiqueta}
              </span>
            ))}
          </div>
        </div>
      </motion.article>

      {/* SLIDE 11: CIERRE ACCIONABLE + MODELO D1 (EXPLORA EL PROYECTO) */}
      <motion.article
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ ...SPRING_SOFT, delay: 0.08 }}
        className="relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-deck)] bg-deck-cobalt text-deck-cream shadow-md shadow-deck-ink/10"
      >
        {/* Franja inferior concreta como en Slide 11 de referencia */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-deck-concrete-dark/90"
        />

        <div className="relative z-10 flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-[1fr_1.05fr] sm:items-start">
            <div>
              <h2 className="font-deck-display text-5xl leading-[0.88] font-black tracking-tight uppercase sm:text-6xl">
                EXPLORA MOTORED 360
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-deck-cream/90">
                Navega por los módulos reales, prueba los contratos WSDL y verifica la salud del
                API Gateway en tiempo real.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href="/#explorador"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-deck-cream px-4 text-xs font-bold text-deck-cobalt transition-transform duration-150 hover:bg-deck-white active:scale-[0.98]"
                >
                  Probar Demo SOA
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
                <a
                  href="/api/rest/health"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-deck-pop px-4 text-xs font-bold text-deck-white transition-transform duration-150 hover:opacity-95 active:scale-[0.98]"
                >
                  Salud REST
                </a>
              </div>
            </div>

            {/* Tarjeta resumen del Modelo D1 (10 Tablas) */}
            <div className="rounded-[var(--radius-card)] bg-deck-cream p-4 text-deck-ink shadow-md">
              <div className="flex items-center justify-between border-b border-deck-border pb-2.5">
                <div className="flex items-center gap-2">
                  <Database className="size-4 text-deck-cobalt" aria-hidden="true" />
                  <span className="font-deck-display text-lg font-extrabold tracking-tight uppercase">
                    Modelo D1 (10 Tablas)
                  </span>
                </div>
                <ShieldCheck className="size-4 text-deck-pop" aria-hidden="true" />
              </div>

              <ul className="mt-2.5 flex flex-col gap-2">
                {TABLAS_MODELO_D1.map((tabla) => (
                  <li key={tabla.nombre} className="flex items-start gap-2 text-[11px]">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-deck-cobalt" aria-hidden="true" />
                    <div>
                      <span className="font-mono font-bold text-deck-ink">{tabla.nombre}</span>
                      <p className="text-deck-ink-muted">{tabla.detalle}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Barra inferior de 3 columnas (igual al cierre de referencia) */}
          <div className="grid grid-cols-1 gap-3 pt-2 text-[11px] sm:grid-cols-3">
            <div>
              <p className="font-bold text-deck-cream">Pantallas Web</p>
              <p className="font-mono text-deck-cream/80">/ · /inventario · /ventas</p>
            </div>
            <div>
              <p className="font-bold text-deck-cream">Contratos WSDL</p>
              <p className="font-mono text-deck-cream/80">/api/soap/ventas?wsdl</p>
            </div>
            <div className="sm:text-right">
              <p className="font-bold text-deck-cream">Despliegue Edge</p>
              <p className="font-mono text-deck-cream/80">motored360.innovaweb.pro</p>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
