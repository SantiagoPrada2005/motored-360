import type { JSX } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { TechBrandIcon } from '../assets/TechBrandIcons';
import {
  DESGLOSE_PRUEBAS,
  ENTIDADES_ER,
  PASOS_SECUENCIA_VENTA,
} from '../datosExposicion';

interface DiagramProps {
  compact?: boolean | undefined;
}

/**
 * Gráfica piramidal superpuesta (Slide 05) estilo TAM/SAM/SOM de la referencia.
 */
export function PyramidCoverageChart({ compact = false }: DiagramProps): JSX.Element {
  const reduce = useReducedMotion();
  const altura = compact ? 'h-40' : 'h-56';

  return (
    <div className={`relative flex w-full items-end justify-center overflow-hidden rounded-[var(--radius-control)] bg-deck-ice px-3 pt-4 ${altura}`}>
      <svg viewBox="0 0 420 180" className="h-full w-full" aria-hidden="true">
        <motion.path
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          d="M15 170 L118 28 L220 170 Z"
          className="fill-deck-cobalt"
        />
        <motion.path
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          d="M135 170 L232 54 L330 170 Z"
          className="fill-deck-sky/85"
        />
        <motion.path
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          d="M250 170 L330 88 L405 170 Z"
          className="fill-deck-cobalt-deep"
        />

        <text x="118" y="96" textAnchor="middle" className="fill-deck-white font-deck-display text-[22px] font-black">
          164
        </text>
        <text x="118" y="114" textAnchor="middle" className="fill-deck-ice font-sans text-[10px] font-semibold">
          Casos QA
        </text>

        <text x="232" y="116" textAnchor="middle" className="fill-deck-ink font-deck-display text-[22px] font-black">
          10
        </text>
        <text x="232" y="133" textAnchor="middle" className="fill-deck-ink font-sans text-[10px] font-semibold">
          Tablas D1
        </text>

        <text x="330" y="134" textAnchor="middle" className="fill-deck-white font-deck-display text-[20px] font-black">
          5
        </text>
        <text x="330" y="150" textAnchor="middle" className="fill-deck-ice font-sans text-[10px] font-semibold">
          Módulos SOA
        </text>
      </svg>
    </div>
  );
}

/**
 * Gráfica escalonada ascendente de 4 niveles para arquitectura Edge (Slide 06).
 */
export function StaircaseArchitectureChart(): JSX.Element {
  const reduce = useReducedMotion();
  const peldanos = [
    { paso: 'Capa 1', nombre: 'Clientes', detalle: 'Web / Python', icono: 'python' as const, h: 'h-18', tono: 'bg-deck-ice-strong text-deck-ink' },
    { paso: 'Capa 2', nombre: 'Guardia', detalle: 'JWT + RBAC', icono: 'betterauth' as const, h: 'h-24', tono: 'bg-deck-sky/35 text-deck-ink' },
    { paso: 'Capa 3', nombre: 'SOA', detalle: 'REST + SOAP', icono: 'soap' as const, h: 'h-32', tono: 'bg-deck-cobalt text-deck-white' },
    { paso: 'Capa 4', nombre: 'Edge D1', detalle: 'D1 + KV + R2', icono: 'cloudflare' as const, h: 'h-40', tono: 'bg-deck-cobalt-deep text-deck-white' },
  ];

  return (
    <div className="grid grid-cols-4 items-end gap-2 rounded-[var(--radius-control)] bg-deck-ice p-3">
      {peldanos.map((item, idx) => (
        <motion.div
          key={item.paso}
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : 0.08 * idx }}
          className={`flex flex-col justify-between rounded-t-lg p-2.5 ${item.h} ${item.tono}`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] font-bold uppercase opacity-80">{item.paso}</span>
            <TechBrandIcon id={item.icono} className="size-3.5 opacity-90" />
          </div>
          <div>
            <p className="font-deck-display text-sm leading-none font-black uppercase sm:text-base">
              {item.nombre}
            </p>
            <p className="mt-0.5 truncate font-mono text-[9px] opacity-85">{item.detalle}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/**
 * Gráfica Donut SVG animada para distribución RBAC (Slide 12).
 */
export function DonutRbacChart(): JSX.Element {
  const reduce = useReducedMotion();
  const radio = 38;
  const circunferencia = 2 * Math.PI * radio;

  return (
    <div className="flex items-center gap-4 rounded-[var(--radius-control)] bg-deck-ice p-3">
      <svg viewBox="0 0 100 100" className="size-24 shrink-0" aria-hidden="true">
        <circle cx="50" cy="50" r={radio} fill="none" className="stroke-deck-ice-strong" strokeWidth="14" />
        {/* Admin: 10 permisos */}
        <motion.circle
          cx="50"
          cy="50"
          r={radio}
          fill="none"
          className="stroke-deck-cobalt"
          strokeWidth="14"
          strokeDasharray={`${circunferencia * 0.55} ${circunferencia}`}
          strokeDashoffset="0"
          transform="rotate(-90 50 50)"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        />
        {/* Vendedor: 5 permisos */}
        <circle
          cx="50"
          cy="50"
          r={radio}
          fill="none"
          className="stroke-deck-sky"
          strokeWidth="14"
          strokeDasharray={`${circunferencia * 0.28} ${circunferencia}`}
          strokeDashoffset={-circunferencia * 0.55}
          transform="rotate(-90 50 50)"
        />
        {/* Técnico: 3 permisos */}
        <circle
          cx="50"
          cy="50"
          r={radio}
          fill="none"
          className="stroke-deck-pop"
          strokeWidth="14"
          strokeDasharray={`${circunferencia * 0.17} ${circunferencia}`}
          strokeDashoffset={-circunferencia * 0.83}
          transform="rotate(-90 50 50)"
        />
        <text x="50" y="48" textAnchor="middle" className="fill-deck-ink font-deck-display text-[15px] font-black">
          10
        </text>
        <text x="50" y="59" textAnchor="middle" className="fill-deck-ink-muted font-mono text-[7px]">
          permisos
        </text>
      </svg>

      <div className="flex flex-col gap-1.5 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-deck-cobalt" />
          <span className="font-semibold text-deck-ink">Admin: 10/10</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-deck-sky" />
          <span className="font-semibold text-deck-ink">Vendedor: 5/10</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-deck-pop" />
          <span className="font-semibold text-deck-ink">Técnico: 3/10</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Matriz cuadrante 2x2 comparando protocolos del sistema (Slide 11).
 */
export function ProtocolQuadrantMatrix(): JSX.Element {
  return (
    <div className="relative rounded-[var(--radius-control)] border border-deck-ice-strong bg-deck-ice p-4">
      <div className="grid grid-cols-2 grid-rows-2 gap-2.5">
        <div className="rounded-lg bg-deck-white p-2.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="rounded bg-deck-ice px-1.5 py-0.5 font-mono text-[9px] font-bold text-deck-cobalt">
              RPC Interno
            </span>
            <TechBrandIcon id="astro" className="size-3.5 text-deck-cobalt" />
          </div>
          <p className="mt-1.5 text-xs font-bold text-deck-ink">Astro Actions</p>
          <p className="text-[10px] text-deck-ink-muted">Tipado directo UI ↔ Server</p>
        </div>

        <div className="rounded-lg bg-deck-cobalt p-2.5 text-deck-white shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="rounded bg-deck-pop px-1.5 py-0.5 font-mono text-[9px] font-bold text-deck-white">
              Contrato WSDL
            </span>
            <TechBrandIcon id="soap" className="size-3.5 text-deck-white" />
          </div>
          <p className="mt-1.5 text-xs font-bold">SOAP + XML</p>
          <p className="text-[10px] text-deck-ice">Ventas y Mantenimiento</p>
        </div>

        <div className="rounded-lg bg-deck-white p-2.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="rounded bg-deck-ice px-1.5 py-0.5 font-mono text-[9px] font-bold text-deck-ink-muted">
              Perimetral
            </span>
            <TechBrandIcon id="betterauth" className="size-3.5 text-deck-cobalt" />
          </div>
          <p className="mt-1.5 text-xs font-bold text-deck-ink">Better Auth</p>
          <p className="text-[10px] text-deck-ink-muted">Cookies + Bearer Token</p>
        </div>

        <div className="rounded-lg bg-deck-cobalt-deep p-2.5 text-deck-white shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="rounded bg-deck-sky px-1.5 py-0.5 font-mono text-[9px] font-bold text-deck-ink">
              Ágil Web
            </span>
            <TechBrandIcon id="rest" className="size-3.5 text-deck-sky" />
          </div>
          <p className="mt-1.5 text-xs font-bold">REST + JSON</p>
          <p className="text-[10px] text-deck-ice">Inventario, Clientes, Auth</p>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between font-mono text-[9px] font-semibold text-deck-ink-muted">
        <span>← Uso interno</span>
        <span>Eje: Interoperabilidad externa →</span>
      </div>
    </div>
  );
}

/**
 * Diagrama de secuencia visual de RegistrarVenta (Slide 09).
 */
export function SequenceVentaDiagram({ compact = false }: DiagramProps): JSX.Element {
  const lista = compact ? PASOS_SECUENCIA_VENTA.slice(0, 5) : PASOS_SECUENCIA_VENTA;
  return (
    <div className="flex flex-col gap-1.5 rounded-[var(--radius-control)] bg-deck-ice p-3">
      {lista.map((paso) => (
        <div
          key={paso.mensaje}
          className={
            paso.tipo === 'alt'
              ? 'flex flex-col gap-0.5 rounded-md border border-deck-pop/40 bg-deck-white px-2.5 py-1.5'
              : 'flex items-center justify-between gap-2 rounded-md bg-deck-white px-2.5 py-1.5 shadow-2xs'
          }
        >
          <div className="min-w-0 flex-1">
            <p
              className={
                paso.tipo === 'alt'
                  ? 'truncate font-mono text-[10px] font-bold text-deck-pop'
                  : 'truncate font-mono text-[10px] font-bold text-deck-cobalt'
              }
            >
              {paso.desde} → {paso.hacia}
            </p>
            <p className="truncate text-[11px] text-deck-ink">{paso.mensaje}</p>
          </div>
          <span
            className={
              paso.tipo === 'alt'
                ? 'shrink-0 rounded bg-deck-pop px-1.5 py-0.5 font-mono text-[9px] font-bold text-deck-white'
                : 'shrink-0 rounded bg-deck-ice px-1.5 py-0.5 font-mono text-[9px] font-semibold text-deck-cobalt'
            }
          >
            {paso.tipo === 'alt' ? 'SAGA' : 'OK'}
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * Diagrama visual Entidad-Relación de las 10 tablas en D1 (Slide 10).
 */
export function ErModelDiagram({ compact = false }: DiagramProps): JSX.Element {
  const items = compact ? ENTIDADES_ER.slice(0, 4) : ENTIDADES_ER;

  return (
    <div className="grid grid-cols-1 gap-2 rounded-[var(--radius-control)] bg-deck-ice p-3 sm:grid-cols-2">
      {items.map((ent) => (
        <div
          key={ent.nombre}
          className="flex flex-col justify-between rounded-lg border border-deck-ice-strong bg-deck-white p-2.5 shadow-2xs"
        >
          <div className="flex items-center justify-between gap-1 border-b border-deck-border pb-1">
            <span className="truncate font-mono text-[11px] font-bold text-deck-cobalt">
              {ent.nombre}
            </span>
            <span className="rounded bg-deck-ice px-1.5 py-0.5 font-mono text-[9px] font-semibold text-deck-ink">
              PK:{ent.pk}
            </span>
          </div>
          <p className="mt-1 truncate font-mono text-[9px] text-deck-ink-muted">
            {ent.camposClave.join(' · ')}
          </p>
          <p className="mt-1 truncate text-[10px] font-medium text-deck-ink">{ent.relacion}</p>
        </div>
      ))}
    </div>
  );
}

/**
 * Doble gráfica de verificación QA (Slide 14): barras Vitest + progreso total.
 */
export function VerificationCharts(): JSX.Element {
  const reduce = useReducedMotion();

  return (
    <div className="flex flex-col gap-3 rounded-[var(--radius-control)] bg-deck-ice p-3">
      <div className="flex flex-col gap-2">
        {DESGLOSE_PRUEBAS.map((fila, idx) => (
          <div key={fila.suite} className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="truncate font-medium text-deck-ink">{fila.suite}</span>
              <span className="font-mono font-bold text-deck-cobalt">{fila.cantidad} PASS</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-deck-white">
              <motion.div
                initial={reduce ? { width: `${fila.porcentaje}%` } : { width: '0%' }}
                whileInView={{ width: `${fila.porcentaje}%` }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.08 * idx }}
                className="h-full rounded-full bg-deck-cobalt"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-deck-ice-strong pt-2 text-[11px]">
        <span className="font-semibold text-deck-ink">Total matriz QA: 164 casos</span>
        <span className="rounded-full bg-deck-cobalt px-2.5 py-0.5 font-mono text-[10px] font-bold text-deck-white">
          93 Auto + 71 Postman
        </span>
      </div>
    </div>
  );
}
