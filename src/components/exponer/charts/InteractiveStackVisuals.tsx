import { useState, type JSX } from 'react';
import clsx from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
  Zap,
} from 'lucide-react';
import { TechBadgePill, TechBrandIcon, type TechIconId } from '../assets/TechBrandIcons';
import { ENTIDADES_ER, PASOS_SECUENCIA_VENTA } from '../datosExposicion';

interface VisualProps {
  compact?: boolean | undefined;
}

/* -------------------------------------------------------------------------- */
/* 1. StackConstellationMap — Mapa visual de las 12 tecnologías por carril    */
/* -------------------------------------------------------------------------- */
const CARRILES_STACK: ReadonlyArray<{
  titulo: string;
  tono: string;
  items: ReadonlyArray<{ id: TechIconId; nombre: string; version: string }>;
}> = [
  {
    titulo: 'Edge & Runtime',
    tono: 'bg-deck-cobalt text-deck-white',
    items: [
      { id: 'cloudflare', nombre: 'Cloudflare Workers', version: 'Edge' },
      { id: 'typescript', nombre: 'TypeScript', version: 'v5.9' },
    ],
  },
  {
    titulo: 'Frontend & UI',
    tono: 'bg-deck-sky text-deck-ink',
    items: [
      { id: 'astro', nombre: 'Astro 7 SSR', version: 'v7.4' },
      { id: 'react', nombre: 'React 19 Islands', version: 'v19.3' },
      { id: 'tailwind', nombre: 'Tailwind CSS', version: 'v4.3' },
    ],
  },
  {
    titulo: 'Servicios & Validación',
    tono: 'bg-deck-cobalt-deep text-deck-white',
    items: [
      { id: 'rest', nombre: 'REST JSON', version: '/api/rest' },
      { id: 'soap', nombre: 'SOAP + WSDL', version: 'XML 1.1' },
      { id: 'zod', nombre: 'Zod v4 Strict', version: 'v4.6' },
    ],
  },
  {
    titulo: 'Datos, Auth & QA',
    tono: 'bg-deck-ink text-deck-white',
    items: [
      { id: 'drizzle', nombre: 'D1 + Drizzle ORM', version: '10 tablas' },
      { id: 'betterauth', nombre: 'Better Auth + JWT', version: 'RBAC' },
      { id: 'python', nombre: 'Python Cliente', version: 'zeep' },
      { id: 'vitest', nombre: 'Vitest Suite', version: '93 pass' },
    ],
  },
];

export function StackConstellationMap({ compact = false }: VisualProps): JSX.Element {
  const reduce = useReducedMotion();

  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {CARRILES_STACK.map((carril, idx) => (
        <motion.div
          key={carril.titulo}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduce ? 0 : 0.35, delay: reduce ? 0 : 0.06 * idx }}
          className="flex flex-col gap-2 rounded-xl border border-deck-ice-strong bg-deck-ice/70 p-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className={clsx('rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold', carril.tono)}>
              {carril.titulo}
            </span>
            <span className="font-mono text-[10px] font-semibold text-deck-ink-muted">
              {carril.items.length} piezas
            </span>
          </div>

          <div className={clsx('flex flex-wrap gap-1.5', compact ? '' : 'pt-1')}>
            {carril.items.map((tec) => (
              <TechBadgePill key={tec.id} id={tec.id} label={tec.nombre} version={tec.version} />
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. LiveTopologyCanvas — Recorrido animado de una petición HTTP en el Edge  */
/* -------------------------------------------------------------------------- */
export function LiveTopologyCanvas({ compact = false }: VisualProps): JSX.Element {
  const reduce = useReducedMotion();
  const nodos: ReadonlyArray<{ icono: TechIconId; titulo: string; sub: string; badge: string }> = [
    { icono: 'python', titulo: 'Clientes', sub: 'Web / Python', badge: 'HTTPS' },
    { icono: 'cloudflare', titulo: 'Worker Edge', sub: 'src/worker.ts', badge: '14 ms' },
    { icono: 'betterauth', titulo: 'Middleware', sub: 'JWT + RBAC', badge: 'RA3' },
    { icono: 'soap', titulo: 'REST / SOAP', sub: 'Fachada + Zod', badge: 'SOA' },
    { icono: 'drizzle', titulo: 'D1 + KV + R2', sub: 'SQLite Edge', badge: 'ACID' },
  ];

  return (
    <div className="flex flex-col gap-3 rounded-xl bg-deck-ice p-3.5">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {nodos.map((nodo, idx) => (
          <motion.div
            key={nodo.titulo}
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduce ? 0 : 0.3, delay: reduce ? 0 : 0.08 * idx }}
            className="relative flex flex-col items-center rounded-xl border border-deck-ice-strong bg-deck-white p-2.5 text-center shadow-2xs"
          >
            <span className="rounded-full bg-deck-ice px-2 py-0.5 font-mono text-[9px] font-bold text-deck-cobalt">
              {nodo.badge}
            </span>
            <div className="my-1.5 grid size-8 place-items-center rounded-lg bg-deck-cobalt text-deck-white">
              <TechBrandIcon id={nodo.icono} className="size-4" />
            </div>
            <p className="text-[11px] font-bold text-deck-ink">{nodo.titulo}</p>
            <p className="truncate font-mono text-[9px] text-deck-ink-muted">{nodo.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Línea de paquete viajero */}
      {!compact && (
        <div className="relative h-2 overflow-hidden rounded-full bg-deck-white">
          <motion.div
            animate={reduce ? { x: '0%' } : { x: ['-20%', '110%'] }}
            transition={reduce ? { duration: 0 } : { duration: 2.8, repeat: Infinity, ease: 'linear' }}
            className="h-full w-1/4 rounded-full bg-gradient-to-r from-deck-sky via-deck-cobalt to-deck-pop"
          />
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. IslandsArchitectureVisual — Astro SSR (0 KB JS) vs React 19 Islands     */
/* -------------------------------------------------------------------------- */
export function IslandsArchitectureVisual({ compact = false }: VisualProps): JSX.Element {
  const [mostrarHidratacion, setMostrarHidratacion] = useState(true);

  return (
    <div className="flex flex-col gap-2.5 rounded-xl bg-deck-ice p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-deck-cobalt uppercase">
          <TechBrandIcon id="astro" className="size-3.5" />
          Arquitectura de Islas
        </span>
        <button
          type="button"
          onClick={() => setMostrarHidratacion((prev) => !prev)}
          className={clsx(
            'inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[10px] font-bold transition-colors',
            mostrarHidratacion
              ? 'bg-deck-pop text-deck-white'
              : 'bg-deck-white text-deck-cobalt',
          )}
        >
          <Eye className="size-3" aria-hidden="true" />
          {mostrarHidratacion ? 'Hidratación visible' : 'Ver Hidratación React 19'}
        </button>
      </div>

      {/* Maqueta esquemática de la página */}
      <div className="flex flex-col gap-2 rounded-lg border border-deck-ice-strong bg-deck-white p-2.5">
        {/* Navbar Astro SSR */}
        <div className="flex items-center justify-between rounded-md bg-deck-ice/80 px-2.5 py-1.5">
          <span className="font-mono text-[10px] font-semibold text-deck-ink">
            Navbar.astro + LayoutBase
          </span>
          <span className="rounded bg-deck-white px-1.5 py-0.5 font-mono text-[9px] font-bold text-deck-cobalt">
            SSR · 0 KB JS
          </span>
        </div>

        {/* Grid interior */}
        <div className={clsx('grid gap-2', compact ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2')}>
          <div className="flex flex-col justify-between rounded-md bg-deck-ice/60 p-2">
            <span className="font-mono text-[10px] font-semibold text-deck-ink">
              Tarjetas / Catálogo SSR
            </span>
            <span className="mt-2 self-start rounded bg-deck-white px-1.5 py-0.5 font-mono text-[9px] text-deck-ink-muted">
              HTML Estático Astro 7
            </span>
          </div>

          <div
            className={clsx(
              'flex flex-col justify-between rounded-md border-2 p-2 transition-all duration-200',
              mostrarHidratacion
                ? 'border-deck-pop bg-deck-cobalt text-deck-white shadow-sm'
                : 'border-deck-ice-strong bg-deck-ice text-deck-ink',
            )}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold">
                <TechBrandIcon id="react" className="size-3.5" />
                PanelIsland.tsx
              </span>
              {mostrarHidratacion && <Zap className="size-3 text-deck-sky" aria-hidden="true" />}
            </div>
            <span
              className={clsx(
                'mt-2 self-start rounded px-1.5 py-0.5 font-mono text-[9px] font-bold',
                mostrarHidratacion
                  ? 'bg-deck-pop text-deck-white'
                  : 'bg-deck-white text-deck-cobalt',
              )}
            >
              client:load · React 19
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. AdapterZodPipelineVisual — XML -> Zod v4 -> Adaptador -> D1 Batch       */
/* -------------------------------------------------------------------------- */
export function AdapterZodPipelineVisual({ compact = false }: VisualProps): JSX.Element {
  const reduce = useReducedMotion();
  const etapas: ReadonlyArray<{ icono: TechIconId; titulo: string; detalle: string }> = [
    { icono: 'soap', titulo: 'Sobre XML', detalle: '<m:RegistrarVenta>' },
    { icono: 'zod', titulo: 'Zod v4', detalle: 'safeParse / treeify' },
    { icono: 'typescript', titulo: 'Adaptador', detalle: 'xmlADatosVenta()' },
    { icono: 'drizzle', titulo: 'D1 Batch', detalle: 'Stock + Cita +7d' },
  ];

  return (
    <div className="grid grid-cols-2 gap-2 rounded-xl bg-deck-ice p-3 sm:grid-cols-4">
      {etapas.map((etapa, idx) => (
        <motion.div
          key={etapa.titulo}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduce ? 0 : 0.3, delay: reduce ? 0 : 0.08 * idx }}
          className="relative flex flex-col justify-between rounded-lg border border-deck-ice-strong bg-deck-white p-2.5 shadow-2xs"
        >
          <div className="flex items-center justify-between">
            <span className="grid size-7 place-items-center rounded-md bg-deck-cobalt text-deck-white">
              <TechBrandIcon id={etapa.icono} className="size-4" />
            </span>
            {!compact && idx < etapas.length - 1 && (
              <ArrowRight className="hidden size-3.5 text-deck-cobalt sm:block" aria-hidden="true" />
            )}
          </div>
          <p className="mt-2 text-xs font-bold text-deck-ink">{etapa.titulo}</p>
          <code className="truncate font-mono text-[9px] text-deck-cobalt">{etapa.detalle}</code>
        </motion.div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. InteractiveSagaFlow — Simulador Éxito vs Fallo con Rollback Saga        */
/* -------------------------------------------------------------------------- */
export function InteractiveSagaFlow({ compact = false }: VisualProps): JSX.Element {
  const [simularFallo, setSimularFallo] = useState(false);

  const pasosVisibles = compact && !simularFallo ? PASOS_SECUENCIA_VENTA.slice(0, 5) : PASOS_SECUENCIA_VENTA;

  return (
    <div className="flex flex-col gap-2.5 rounded-xl bg-deck-ice p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-bold text-deck-cobalt uppercase">
          Simulador de Secuencia SOA
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setSimularFallo(false)}
            className={clsx(
              'min-h-8 cursor-pointer rounded-full px-3 text-[10px] font-bold transition-colors',
              !simularFallo ? 'bg-deck-cobalt text-deck-white' : 'bg-deck-white text-deck-ink-muted',
            )}
          >
            Flujo Exitoso
          </button>
          <button
            type="button"
            onClick={() => setSimularFallo(true)}
            className={clsx(
              'inline-flex min-h-8 cursor-pointer items-center gap-1 rounded-full px-3 text-[10px] font-bold transition-colors',
              simularFallo ? 'bg-deck-pop text-deck-white' : 'bg-deck-white text-deck-ink-muted',
            )}
          >
            <RotateCcw className="size-3" aria-hidden="true" />
            Simular Fallo Saga
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        {pasosVisibles.map((paso, idx) => {
          const esPasoFallo = simularFallo && idx === 4;
          const esCompensacion = paso.tipo === 'alt';

          return (
            <div
              key={paso.mensaje}
              className={clsx(
                'flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 transition-colors',
                esCompensacion && simularFallo
                  ? 'border-deck-pop bg-deck-pop text-deck-white'
                  : esPasoFallo
                    ? 'border-deck-pop/60 bg-deck-white text-deck-pop'
                    : 'border-transparent bg-deck-white text-deck-ink shadow-2xs',
              )}
            >
              <div className="min-w-0 flex-1">
                <p
                  className={clsx(
                    'truncate font-mono text-[9px] font-bold',
                    esCompensacion && simularFallo
                      ? 'text-deck-white'
                      : esPasoFallo
                        ? 'text-deck-pop'
                        : 'text-deck-cobalt',
                  )}
                >
                  {paso.desde} → {paso.hacia}
                </p>
                <p className="truncate text-[11px] font-medium">{paso.mensaje}</p>
              </div>
              <span
                className={clsx(
                  'shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px] font-bold',
                  esCompensacion && simularFallo
                    ? 'bg-deck-ink text-deck-white'
                    : esPasoFallo
                      ? 'bg-deck-pop text-deck-white'
                      : 'bg-deck-ice text-deck-cobalt',
                )}
              >
                {esCompensacion ? 'SAGA' : esPasoFallo ? 'ERROR' : 'OK'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. InteractiveErGraph — Grafo ER interactivo con relaciones resaltadas     */
/* -------------------------------------------------------------------------- */
const RELACIONES_TABLA: Record<string, readonly string[]> = {
  motocicletas: ['detalle_venta', 'citas + mantenimientos'],
  clientes: ['ventas', 'citas + mantenimientos'],
  ventas: ['clientes', 'detalle_venta', 'user, session, account, verification'],
  detalle_venta: ['ventas', 'motocicletas'],
  'citas + mantenimientos': ['clientes', 'motocicletas', 'user, session, account, verification'],
  'user, session, account, verification': ['ventas', 'citas + mantenimientos'],
};

export function InteractiveErGraph({ compact = false }: VisualProps): JSX.Element {
  const [activa, setActiva] = useState<string>('ventas');
  const relacionadas = RELACIONES_TABLA[activa] ?? [];
  const lista = compact ? ENTIDADES_ER.slice(0, 4) : ENTIDADES_ER;

  return (
    <div className="flex flex-col gap-2 rounded-xl bg-deck-ice p-3">
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1.5 font-mono font-bold text-deck-cobalt uppercase">
          <TechBrandIcon id="drizzle" className="size-3.5" />
          Clic en tabla para ver relaciones
        </span>
        <span className="rounded bg-deck-white px-2 py-0.5 font-mono font-bold text-deck-ink">
          {activa}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {lista.map((ent) => {
          const esActiva = ent.nombre === activa;
          const esRelacionada = relacionadas.includes(ent.nombre);

          return (
            <button
              key={ent.nombre}
              type="button"
              onClick={() => setActiva(ent.nombre)}
              className={clsx(
                'flex cursor-pointer flex-col justify-between rounded-lg border p-2.5 text-left transition-all',
                esActiva
                  ? 'border-deck-cobalt bg-deck-cobalt text-deck-white shadow-sm'
                  : esRelacionada
                    ? 'border-deck-pop bg-deck-white text-deck-ink ring-1 ring-deck-pop/40'
                    : 'border-deck-ice-strong bg-deck-white/80 text-deck-ink hover:border-deck-cobalt/50',
              )}
            >
              <div className="flex items-center justify-between gap-1 border-b border-deck-border/40 pb-1">
                <span className="truncate font-mono text-[11px] font-bold">{ent.nombre}</span>
                <span
                  className={clsx(
                    'rounded px-1.5 py-0.5 font-mono text-[9px] font-bold',
                    esActiva
                      ? 'bg-deck-pop text-deck-white'
                      : esRelacionada
                        ? 'bg-deck-pop/15 text-deck-pop'
                        : 'bg-deck-ice text-deck-cobalt',
                  )}
                >
                  {esRelacionada ? '1:N' : `PK:${ent.pk}`}
                </span>
              </div>
              <p
                className={clsx(
                  'mt-1 truncate font-mono text-[9px]',
                  esActiva ? 'text-deck-ice' : 'text-deck-ink-muted',
                )}
              >
                {ent.camposClave.join(' · ')}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. InteractiveRbacGate — Simulador de permisos por rol en vivo             */
/* -------------------------------------------------------------------------- */
type RolKey = 'administrador' | 'vendedor' | 'tecnico';

const RUTAS_RBAC: ReadonlyArray<{
  modulo: string;
  endpoint: string;
  rolesPermitidos: readonly RolKey[];
}> = [
  { modulo: 'Inventario (Lectura)', endpoint: 'GET /api/rest/motocicletas', rolesPermitidos: ['administrador', 'vendedor', 'tecnico'] },
  { modulo: 'Inventario (Escritura)', endpoint: 'POST /api/rest/motocicletas', rolesPermitidos: ['administrador'] },
  { modulo: 'Clientes', endpoint: '/api/rest/clientes', rolesPermitidos: ['administrador', 'vendedor'] },
  { modulo: 'Ventas SOAP', endpoint: '/api/soap/ventas', rolesPermitidos: ['administrador', 'vendedor'] },
  { modulo: 'Taller SOAP', endpoint: '/api/soap/mantenimiento', rolesPermitidos: ['administrador', 'tecnico'] },
  { modulo: 'Usuarios', endpoint: '/api/rest/usuarios', rolesPermitidos: ['administrador'] },
];

export function InteractiveRbacGate({ compact = false }: VisualProps): JSX.Element {
  const [rol, setRol] = useState<RolKey>('vendedor');
  const rutas = compact ? RUTAS_RBAC.slice(0, 5) : RUTAS_RBAC;

  return (
    <div className="flex flex-col gap-2 rounded-xl bg-deck-ice p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-deck-cobalt uppercase">
          <ShieldCheck className="size-3.5" aria-hidden="true" />
          Simulador RBAC (rbac.ts)
        </span>
        <div className="flex gap-1">
          {(['administrador', 'vendedor', 'tecnico'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRol(r)}
              className={clsx(
                'min-h-8 cursor-pointer rounded-full px-2.5 font-mono text-[10px] font-bold transition-colors',
                rol === r ? 'bg-deck-cobalt text-deck-white' : 'bg-deck-white text-deck-ink-muted',
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        {rutas.map((ruta) => {
          const permitido = ruta.rolesPermitidos.includes(rol);
          return (
            <div
              key={ruta.modulo}
              className="flex items-center justify-between gap-2 rounded-lg bg-deck-white px-2.5 py-1.5 text-[11px]"
            >
              <div className="min-w-0">
                <p className="truncate font-semibold text-deck-ink">{ruta.modulo}</p>
                {!compact && (
                  <p className="truncate font-mono text-[9px] text-deck-ink-muted">{ruta.endpoint}</p>
                )}
              </div>
              <span
                className={clsx(
                  'inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9px] font-bold',
                  permitido ? 'bg-deck-ice text-deck-cobalt' : 'bg-deck-pop/15 text-deck-pop',
                )}
              >
                {permitido ? (
                  <>
                    <CheckCircle2 className="size-3" aria-hidden="true" />
                    200 OK
                  </>
                ) : (
                  <>
                    <XCircle className="size-3" aria-hidden="true" />
                    403 DENEGADO
                  </>
                )}
              </span>
            </div>
          );
        })}
      </div>

      <p className="flex items-center gap-1 font-mono text-[9px] text-deck-ink-muted">
        <ShieldAlert className="size-3 text-deck-cobalt" aria-hidden="true" />
        Guardas requerirRol() compartidas entre REST y SOAP
      </p>
    </div>
  );
}
