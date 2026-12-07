import { useState, type JSX } from 'react';
import clsx from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  Database,
  FileCode2,
  Layers,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { TechBrandIcon } from '../assets/TechBrandIcons';
import { ENTIDADES_ER } from '../datosExposicion';

type EscenarioSoa = 'rest' | 'soap' | 'rbac';

/* -------------------------------------------------------------------------- */
/* 1. SoaArchitectureBlueprint — Lienzo SVG gigante interactivo (Lámina 02)   */
/* -------------------------------------------------------------------------- */
const INFO_ESCENARIO: Record<
  EscenarioSoa,
  { titulo: string; ruta: string; resultado: string; badge: string }
> = {
  rest: {
    titulo: 'Flujo REST (JSON): consulta directa y validación Zod v4 en frontera',
    ruta: 'Consumidor → middleware.ts (JWT/Sesión) → /api/rest/motocicletas → D1 SQLite',
    resultado: '200 OK · application/json (latencia Edge mínima)',
    badge: 'REST JSON',
  },
  soap: {
    titulo: 'Flujo SOAP Orquestado: contrato WSDL + Adaptador + Fachada + Saga D1',
    ruta: 'Consumidor → middleware.ts → /api/soap/ventas → Adaptador XML → Fachada → Orquestador → D1 batch()',
    resultado: '200 OK · <m:RegistrarVentaResponse> (stock descontado + cita +7 días)',
    badge: 'SOAP + SAGA',
  },
  rbac: {
    titulo: 'Bloqueo Perimetral RBAC (Seguridad RA3): petición detenida en aduana',
    ruta: 'Consumidor sin rol autorizado → middleware.ts / rbac.ts → Rechazo inmediato',
    resultado: '403 SIN_PERMISO / <soap:Fault> (sin tocar servicios ni D1)',
    badge: 'BLOQUEO 403',
  },
};

export function SoaArchitectureBlueprint(): JSX.Element {
  const reduce = useReducedMotion();
  const [escenario, setEscenario] = useState<EscenarioSoa>('soap');
  const info = INFO_ESCENARIO[escenario];

  return (
    <div className="flex flex-col gap-4">
      {/* Selector de simulación en vivo */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Simulador de arquitectura SOA">
          <button
            type="button"
            role="tab"
            aria-selected={escenario === 'soap'}
            onClick={() => setEscenario('soap')}
            className={clsx(
              'min-h-10 cursor-pointer rounded-full px-4 text-xs font-bold transition-colors',
              escenario === 'soap'
                ? 'bg-deck-cobalt text-deck-white shadow-sm'
                : 'bg-deck-ice text-deck-ink hover:bg-deck-ice-strong',
            )}
          >
            Simular Venta SOAP Orquestada
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={escenario === 'rest'}
            onClick={() => setEscenario('rest')}
            className={clsx(
              'min-h-10 cursor-pointer rounded-full px-4 text-xs font-bold transition-colors',
              escenario === 'rest'
                ? 'bg-deck-cobalt text-deck-white shadow-sm'
                : 'bg-deck-ice text-deck-ink hover:bg-deck-ice-strong',
            )}
          >
            Simular Consulta REST
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={escenario === 'rbac'}
            onClick={() => setEscenario('rbac')}
            className={clsx(
              'min-h-10 cursor-pointer rounded-full px-4 text-xs font-bold transition-colors',
              escenario === 'rbac'
                ? 'bg-deck-pop text-deck-white shadow-sm'
                : 'bg-deck-ice text-deck-ink hover:bg-deck-ice-strong',
            )}
          >
            Simular Bloqueo RBAC (403)
          </button>
        </div>

        <span
          className={clsx(
            'rounded-full px-3 py-1 font-mono text-[11px] font-bold',
            escenario === 'rbac' ? 'bg-deck-pop text-deck-white' : 'bg-deck-ice text-deck-cobalt',
          )}
        >
          {info.badge}
        </span>
      </div>

      {/* Lienzo SVG arquitectónico de gran escala */}
      <div className="overflow-hidden rounded-2xl border border-deck-ice-strong bg-deck-ice/60 p-3 sm:p-4">
        <svg viewBox="0 0 960 360" className="h-auto w-full" role="img" aria-label="Diagrama interactivo de arquitectura SOA MOTORED 360">
          {/* Rutas de conexión base */}
          {/* Col 1 -> Col 2 */}
          <path
            d="M175 180 H235"
            className={escenario === 'rbac' ? 'stroke-deck-pop' : 'stroke-deck-cobalt'}
            strokeWidth="4"
            strokeDasharray="6 5"
          />

          {/* Col 2 -> Col 3 (REST superior & SOAP inferior) */}
          <path
            d="M375 150 C410 150, 405 95, 435 95"
            className={escenario === 'rest' ? 'stroke-deck-cobalt' : 'stroke-deck-ice-strong'}
            strokeWidth={escenario === 'rest' ? '4.5' : '3'}
            fill="none"
          />
          <path
            d="M375 210 C410 210, 405 265, 435 265"
            className={escenario === 'soap' ? 'stroke-deck-pop' : 'stroke-deck-ice-strong'}
            strokeWidth={escenario === 'soap' ? '4.5' : '3'}
            fill="none"
          />

          {/* Col 3 REST -> Col 5 D1 directo */}
          <path
            d="M605 95 H790"
            className={escenario === 'rest' ? 'stroke-deck-cobalt' : 'stroke-deck-ice-strong'}
            strokeWidth={escenario === 'rest' ? '4.5' : '3'}
            fill="none"
          />

          {/* Col 3 SOAP -> Col 4 Integración -> Col 5 D1 */}
          <path
            d="M605 265 H645 M765 265 C790 265, 780 180, 795 180"
            className={escenario === 'soap' ? 'stroke-deck-pop' : 'stroke-deck-ice-strong'}
            strokeWidth={escenario === 'soap' ? '4.5' : '3'}
            fill="none"
          />
          {/* Fachada abanico hacia servicios */}
          <path
            d="M705 205 V140"
            className={escenario === 'soap' ? 'stroke-deck-cobalt' : 'stroke-deck-ice-strong'}
            strokeWidth="2.5"
            strokeDasharray="4 4"
          />

          {/* Paquetes de luz animados según escenario */}
          {!reduce && escenario === 'rest' && (
            <>
              <motion.circle
                r="6"
                className="fill-deck-cobalt"
                animate={{ cx: [175, 235, 375, 435, 605, 790], cy: [180, 180, 150, 95, 95, 95] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              />
            </>
          )}
          {!reduce && escenario === 'soap' && (
            <>
              <motion.circle
                r="6.5"
                className="fill-deck-pop"
                animate={{ cx: [175, 235, 375, 435, 605, 645, 765, 795], cy: [180, 180, 210, 265, 265, 265, 265, 180] }}
                transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
              />
            </>
          )}
          {!reduce && escenario === 'rbac' && (
            <motion.circle
              r="7"
              className="fill-deck-pop"
              animate={{ cx: [175, 232, 190], cy: [180, 180, 180], opacity: [0.4, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}

          {/* COLUMNA 1: CONSUMIDORES */}
          <g>
            <rect x="16" y="70" width="158" height="220" rx="16" className="fill-deck-white stroke-deck-ice-strong" strokeWidth="2" />
            <text x="95" y="98" textAnchor="middle" className="fill-deck-cobalt font-mono text-[11px] font-bold">
              1. CONSUMIDORES
            </text>
            <rect x="30" y="114" width="130" height="44" rx="10" className="fill-deck-ice" />
            <text x="95" y="134" textAnchor="middle" className="fill-deck-ink font-sans text-[11px] font-bold">
              Panel Web M360
            </text>
            <text x="95" y="149" textAnchor="middle" className="fill-deck-ink-muted font-mono text-[9px]">
              Astro 7 + React 19
            </text>

            <rect x="30" y="168" width="130" height="44" rx="10" className="fill-deck-ice" />
            <text x="95" y="188" textAnchor="middle" className="fill-deck-ink font-sans text-[11px] font-bold">
              Postman / SoapUI
            </text>
            <text x="95" y="203" textAnchor="middle" className="fill-deck-ink-muted font-mono text-[9px]">
              Pruebas REST &amp; WSDL
            </text>

            <rect x="30" y="222" width="130" height="44" rx="10" className="fill-deck-ice" />
            <text x="95" y="242" textAnchor="middle" className="fill-deck-ink font-sans text-[11px] font-bold">
              Clientes HTTP/SOAP
            </text>
            <text x="95" y="257" textAnchor="middle" className="fill-deck-ink-muted font-mono text-[9px]">
              JSON o XML + Bearer
            </text>
          </g>

          {/* COLUMNA 2: ADUANA DE SEGURIDAD */}
          <g>
            <rect
              x="235"
              y="88"
              width="140"
              height="184"
              rx="16"
              className={escenario === 'rbac' ? 'fill-deck-pop' : 'fill-deck-ink'}
            />
            <text x="305" y="116" textAnchor="middle" className="fill-deck-sky font-mono text-[10px] font-bold">
              2. SEGURIDAD RA3
            </text>
            <text x="305" y="138" textAnchor="middle" className="fill-deck-white font-deck-display text-[20px] font-black uppercase">
              {escenario === 'rbac' ? '403 BLOQUEO' : 'MIDDLEWARE'}
            </text>
            <rect x="250" y="152" width="110" height="28" rx="7" className="fill-deck-white/15" />
            <text x="305" y="170" textAnchor="middle" className="fill-deck-white font-mono text-[10px] font-semibold">
              Better Auth + JWT
            </text>
            <rect x="250" y="188" width="110" height="28" rx="7" className="fill-deck-white/15" />
            <text x="305" y="206" textAnchor="middle" className="fill-deck-white font-mono text-[10px] font-semibold">
              Matriz RBAC (3 roles)
            </text>
            <rect x="250" y="224" width="110" height="28" rx="7" className="fill-deck-white/15" />
            <text x="305" y="242" textAnchor="middle" className="fill-deck-white font-mono text-[10px] font-semibold">
              Origin + Zod v4
            </text>
          </g>

          {/* COLUMNA 3A: CARRIL REST (SUPERIOR) */}
          <g>
            <rect
              x="435"
              y="28"
              width="170"
              height="134"
              rx="16"
              className={
                escenario === 'rest'
                  ? 'fill-deck-cobalt stroke-deck-cobalt'
                  : 'fill-deck-white stroke-deck-ice-strong'
              }
              strokeWidth="2.5"
            />
            <text
              x="520"
              y="54"
              textAnchor="middle"
              className={escenario === 'rest' ? 'fill-deck-sky font-mono text-[11px] font-bold' : 'fill-deck-cobalt font-mono text-[11px] font-bold'}
            >
              3A. API REST (JSON)
            </text>
            <rect
              x="449"
              y="66"
              width="142"
              height="26"
              rx="6"
              className={escenario === 'rest' ? 'fill-deck-white/15' : 'fill-deck-ice'}
            />
            <text
              x="520"
              y="83"
              textAnchor="middle"
              className={escenario === 'rest' ? 'fill-deck-white font-mono text-[10px]' : 'fill-deck-ink font-mono text-[10px]'}
            >
              /api/rest/motocicletas
            </text>
            <rect
              x="449"
              y="97"
              width="142"
              height="26"
              rx="6"
              className={escenario === 'rest' ? 'fill-deck-white/15' : 'fill-deck-ice'}
            />
            <text
              x="520"
              y="114"
              textAnchor="middle"
              className={escenario === 'rest' ? 'fill-deck-white font-mono text-[10px]' : 'fill-deck-ink font-mono text-[10px]'}
            >
              /api/rest/clientes
            </text>
            <rect
              x="449"
              y="128"
              width="142"
              height="24"
              rx="6"
              className={escenario === 'rest' ? 'fill-deck-white/15' : 'fill-deck-ice'}
            />
            <text
              x="520"
              y="144"
              textAnchor="middle"
              className={escenario === 'rest' ? 'fill-deck-white font-mono text-[10px]' : 'fill-deck-ink font-mono text-[10px]'}
            >
              /api/rest/usuarios · auth
            </text>
          </g>

          {/* COLUMNA 3B: CARRIL SOAP (INFERIOR) */}
          <g>
            <rect
              x="435"
              y="198"
              width="170"
              height="134"
              rx="16"
              className={
                escenario === 'soap'
                  ? 'fill-deck-cobalt stroke-deck-pop'
                  : 'fill-deck-white stroke-deck-ice-strong'
              }
              strokeWidth="2.5"
            />
            <text
              x="520"
              y="224"
              textAnchor="middle"
              className={escenario === 'soap' ? 'fill-deck-sky font-mono text-[11px] font-bold' : 'fill-deck-pop font-mono text-[11px] font-bold'}
            >
              3B. SOAP (XML + WSDL)
            </text>
            <rect
              x="449"
              y="238"
              width="142"
              height="36"
              rx="8"
              className={escenario === 'soap' ? 'fill-deck-white/15' : 'fill-deck-ice'}
            />
            <text
              x="520"
              y="255"
              textAnchor="middle"
              className={escenario === 'soap' ? 'fill-deck-white font-mono text-[10px] font-bold' : 'fill-deck-ink font-mono text-[10px] font-bold'}
            >
              /api/soap/ventas?wsdl
            </text>
            <text
              x="520"
              y="268"
              textAnchor="middle"
              className={escenario === 'soap' ? 'fill-deck-ice font-mono text-[9px]' : 'fill-deck-ink-muted font-mono text-[9px]'}
            >
              4 operaciones transaccionales
            </text>

            <rect
              x="449"
              y="282"
              width="142"
              height="36"
              rx="8"
              className={escenario === 'soap' ? 'fill-deck-white/15' : 'fill-deck-ice'}
            />
            <text
              x="520"
              y="299"
              textAnchor="middle"
              className={escenario === 'soap' ? 'fill-deck-white font-mono text-[10px] font-bold' : 'fill-deck-ink font-mono text-[10px] font-bold'}
            >
              /api/soap/mantenimiento
            </text>
            <text
              x="520"
              y="312"
              textAnchor="middle"
              className={escenario === 'soap' ? 'fill-deck-ice font-mono text-[9px]' : 'fill-deck-ink-muted font-mono text-[9px]'}
            >
              Citas · Taller · Historial
            </text>
          </g>

          {/* COLUMNA 4: CAPA DE INTEGRACIÓN SOA */}
          <g>
            <rect
              x="645"
              y="204"
              width="120"
              height="122"
              rx="14"
              className={escenario === 'soap' ? 'fill-deck-pop' : 'fill-deck-white stroke-deck-ice-strong'}
              strokeWidth="2"
            />
            <text
              x="705"
              y="227"
              textAnchor="middle"
              className={escenario === 'soap' ? 'fill-deck-white font-mono text-[10px] font-bold' : 'fill-deck-cobalt font-mono text-[10px] font-bold'}
            >
              4. INTEGRACIÓN
            </text>
            <text
              x="705"
              y="252"
              textAnchor="middle"
              className={escenario === 'soap' ? 'fill-deck-white font-sans text-[11px] font-bold' : 'fill-deck-ink font-sans text-[11px] font-bold'}
            >
              Adaptador XML⇄TS
            </text>
            <text
              x="705"
              y="274"
              textAnchor="middle"
              className={escenario === 'soap' ? 'fill-deck-white font-sans text-[11px] font-bold' : 'fill-deck-ink font-sans text-[11px] font-bold'}
            >
              Fachada Única
            </text>
            <text
              x="705"
              y="296"
              textAnchor="middle"
              className={escenario === 'soap' ? 'fill-deck-white font-sans text-[11px] font-bold' : 'fill-deck-ink font-sans text-[11px] font-bold'}
            >
              Orquestador Saga
            </text>
          </g>

          {/* COLUMNA 5: CLOUDFLARE EDGE DATA */}
          <g>
            <rect x="795" y="54" width="150" height="252" rx="16" className="fill-deck-cobalt-deep" />
            <text x="870" y="82" textAnchor="middle" className="fill-deck-sky font-mono text-[10px] font-bold">
              5. EDGE STORAGE
            </text>

            <rect x="810" y="98" width="120" height="62" rx="10" className="fill-deck-white" />
            <text x="870" y="122" textAnchor="middle" className="fill-deck-cobalt font-deck-display text-[16px] font-black">
              D1 SQLite
            </text>
            <text x="870" y="140" textAnchor="middle" className="fill-deck-ink font-mono text-[9px]">
              Drizzle · 10 tablas
            </text>
            <text x="870" y="152" textAnchor="middle" className="fill-deck-ink-muted font-mono text-[8px]">
              db.batch() atómico
            </text>

            <rect x="810" y="172" width="120" height="52" rx="10" className="fill-deck-cobalt" />
            <text x="870" y="195" textAnchor="middle" className="fill-deck-white font-deck-display text-[15px] font-black">
              KV · SESSION
            </text>
            <text x="870" y="211" textAnchor="middle" className="fill-deck-ice font-mono text-[9px]">
              Sesiones distribuidas
            </text>

            <rect x="810" y="236" width="120" height="52" rx="10" className="fill-deck-cobalt" />
            <text x="870" y="259" textAnchor="middle" className="fill-deck-white font-deck-display text-[15px] font-black">
              R2 · MULTIMEDIA
            </text>
            <text x="870" y="275" textAnchor="middle" className="fill-deck-ice font-mono text-[9px]">
              Objetos sin egreso
            </text>
          </g>
        </svg>
      </div>

      {/* Barra inferior explicativa del escenario simulado */}
      <div
        className={clsx(
          'flex flex-col gap-1 rounded-xl px-4 py-3 sm:flex-row sm:items-center sm:justify-between',
          escenario === 'rbac' ? 'bg-deck-pop text-deck-white' : 'bg-deck-ink text-deck-white',
        )}
      >
        <div className="min-w-0">
          <p className="text-xs font-bold">{info.titulo}</p>
          <p className="truncate font-mono text-[10px] text-deck-ice">{info.ruta}</p>
        </div>
        <span className="shrink-0 rounded-lg bg-deck-white/15 px-3 py-1 font-mono text-[10px] font-bold">
          {info.resultado}
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. RestVsSoapAnatomy — Anatomía visual cara a cara (Lámina 03)             */
/* -------------------------------------------------------------------------- */
export function RestVsSoapAnatomy(): JSX.Element {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      {/* Izquierda: REST JSON */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-deck-ice-strong bg-deck-ice/75 p-5">
        <div className="flex items-center justify-between border-b border-deck-ice-strong pb-3">
          <div className="flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-xl bg-deck-cobalt text-deck-white">
              <TechBrandIcon id="rest" className="size-5" />
            </span>
            <div>
              <h4 className="font-deck-display text-2xl leading-none font-black text-deck-cobalt uppercase">
                REST · JSON Ágil
              </h4>
              <p className="font-mono text-[10px] text-deck-ink-muted">
                Recursos HTTP + Zod v4 Strict
              </p>
            </div>
          </div>
          <span className="rounded-full bg-deck-cobalt px-3 py-1 font-mono text-[10px] font-bold text-deck-white">
            application/json
          </span>
        </div>

        {/* Flujo visual del paquete JSON */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-deck-white p-3">
          {['GET', 'POST', 'PUT', 'DELETE'].map((verbo) => (
            <span
              key={verbo}
              className="rounded-lg bg-deck-ice px-2.5 py-1 font-mono text-[11px] font-bold text-deck-cobalt"
            >
              {verbo}
            </span>
          ))}
          <ArrowRight className="size-4 text-deck-cobalt" aria-hidden="true" />
          <span className="inline-flex items-center gap-1 rounded-lg bg-deck-ink px-2.5 py-1 font-mono text-[10px] font-bold text-deck-sky">
            <TechBrandIcon id="zod" className="size-3.5" />
            z.treeifyError()
          </span>
        </div>

        {/* Carga útil JSON visual */}
        <div className="rounded-xl bg-deck-ink p-3.5 font-mono text-[11px] leading-relaxed text-deck-ice">
          <p className="text-deck-sky">GET /api/rest/motocicletas?disponible=true</p>
          <p className="mt-1 text-deck-white">
            &#123; &quot;ok&quot;: true, &quot;datos&quot;: [&#123; &quot;marca&quot;: &quot;Yamaha&quot;, &quot;cilindraje&quot;: 321 &#125;] &#125;
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-[11px]">
          <span className="rounded-lg bg-deck-white px-2.5 py-1 font-semibold text-deck-ink">
            01 · Inventario (/motocicletas)
          </span>
          <span className="rounded-lg bg-deck-white px-2.5 py-1 font-semibold text-deck-ink">
            02 · Clientes (/clientes)
          </span>
          <span className="rounded-lg bg-deck-white px-2.5 py-1 font-semibold text-deck-ink">
            05 · Usuarios &amp; Auth
          </span>
        </div>
      </div>

      {/* Derecha: SOAP XML + WSDL */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl bg-deck-cobalt p-5 text-deck-white">
        <div className="flex items-center justify-between border-b border-deck-border-light pb-3">
          <div className="flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-xl bg-deck-pop text-deck-white">
              <TechBrandIcon id="soap" className="size-5" />
            </span>
            <div>
              <h4 className="font-deck-display text-2xl leading-none font-black uppercase">
                SOAP · XML + WSDL
              </h4>
              <p className="font-mono text-[10px] text-deck-ice">
                Contrato formal descargable vía ?wsdl
              </p>
            </div>
          </div>
          <span className="rounded-full bg-deck-pop px-3 py-1 font-mono text-[10px] font-bold">
            text/xml
          </span>
        </div>

        {/* Anatomía gráfica del sobre SOAP */}
        <div className="flex flex-col gap-2 rounded-xl border border-deck-border-light bg-deck-cobalt-deep p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold text-deck-sky">
              &lt;soap:Envelope&gt;
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-deck-white/15 px-2 py-0.5 font-mono text-[9px]">
              <FileCode2 className="size-3" aria-hidden="true" />
              ?wsdl Contrato XSD
            </span>
          </div>

          <div className="rounded-lg bg-deck-white/10 px-3 py-2 font-mono text-[10px]">
            <span className="font-bold text-deck-sky">&lt;soap:Header&gt;</span> · Authorization: Bearer JWT
          </div>
          <div className="rounded-lg bg-deck-white px-3 py-2 font-mono text-[10px] text-deck-ink">
            <span className="font-bold text-deck-cobalt">&lt;soap:Body&gt;</span> · &lt;m:RegistrarVenta&gt; / &lt;m:AgendarCita&gt;
          </div>
          <div className="rounded-lg bg-deck-pop/90 px-3 py-1.5 font-mono text-[10px] text-deck-white">
            &lt;soap:Fault&gt; · Errores tipados sin filtrar stack interno
          </div>
        </div>

        <div className="flex flex-wrap gap-2 text-[11px]">
          <span className="rounded-lg bg-deck-cobalt-deep px-2.5 py-1 font-semibold">
            03 · Ventas (/api/soap/ventas?wsdl)
          </span>
          <span className="rounded-lg bg-deck-cobalt-deep px-2.5 py-1 font-semibold">
            04 · Mantenimiento (?wsdl)
          </span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. SoaPatternsCanvas — Adaptador + Fachada + Orquestador Saga (Lámina 04)  */
/* -------------------------------------------------------------------------- */
export function SoaPatternsCanvas(): JSX.Element {
  const reduce = useReducedMotion();
  const [modoRollback, setModoRollback] = useState(false);

  const pasosSaga = [
    { num: '1', titulo: 'Cliente', detalle: 'Verifica existencia' },
    { num: '2', titulo: 'Inventario', detalle: 'Valida stock ≥ 1' },
    { num: '3', titulo: 'Venta + D1', detalle: 'Registra y descuenta' },
    { num: '4', titulo: 'Cita +7d', detalle: 'Agenda alistamiento' },
    { num: '5', titulo: 'Respuesta', detalle: 'XML confirmado' },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Parte superior: Adaptador + Fachada lado a lado */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Patrón Adaptador */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-deck-ice-strong bg-deck-ice/70 p-4">
          <div className="flex items-center justify-between">
            <span className="font-deck-display text-xl font-black text-deck-cobalt uppercase">
              Patrón Adaptador
            </span>
            <code className="rounded bg-deck-white px-2 py-0.5 font-mono text-[10px] font-bold text-deck-ink">
              adaptador.ts
            </code>
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1 rounded-xl bg-deck-white p-2.5 text-center shadow-2xs">
              <p className="font-mono text-[10px] font-bold text-deck-pop">XML SOAP</p>
              <p className="font-mono text-[9px] text-deck-ink-muted">&lt;m:item&gt;</p>
            </div>
            <div className="grid size-9 shrink-0 place-items-center rounded-full bg-deck-cobalt text-deck-white">
              <ArrowLeftRight className="size-4" aria-hidden="true" />
            </div>
            <div className="flex-1 rounded-xl bg-deck-white p-2.5 text-center shadow-2xs">
              <p className="font-mono text-[10px] font-bold text-deck-cobalt">Objeto TS</p>
              <p className="font-mono text-[9px] text-deck-ink-muted">DatosVentaXml</p>
            </div>
          </div>
          <p className="text-[11px] text-deck-ink-muted">
            Convierte sobres XML ↔ modelos TypeScript validados con Zod v4 y viceversa (`nodoAJson`).
          </p>
        </div>

        {/* Patrón Fachada */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-deck-ice-strong bg-deck-ice/70 p-4">
          <div className="flex items-center justify-between">
            <span className="font-deck-display text-xl font-black text-deck-cobalt uppercase">
              Patrón Fachada
            </span>
            <code className="rounded bg-deck-white px-2 py-0.5 font-mono text-[10px] font-bold text-deck-ink">
              fachada.ts
            </code>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-deck-cobalt px-3 py-2.5 text-center text-deck-white">
              <Layers className="mx-auto size-4 text-deck-sky" aria-hidden="true" />
              <p className="mt-1 font-mono text-[9px] font-bold">crearFachadaVentas()</p>
            </div>
            <ArrowRight className="size-4 shrink-0 text-deck-cobalt" aria-hidden="true" />
            <div className="grid flex-1 grid-cols-2 gap-1.5 text-[10px]">
              {['Clientes', 'Inventario', 'Ventas', 'Taller'].map((srv) => (
                <span key={srv} className="rounded-lg bg-deck-white px-2 py-1 text-center font-bold text-deck-ink">
                  {srv}
                </span>
              ))}
            </div>
          </div>
          <p className="text-[11px] text-deck-ink-muted">
            Oculta la complejidad de 4 servicios de dominio tras una única interfaz coordinada.
          </p>
        </div>
      </div>

      {/* Parte inferior: Simulador visual del Orquestador Saga */}
      <div className="rounded-2xl bg-deck-ink p-4 text-deck-white sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
          <div>
            <span className="font-mono text-[10px] font-bold text-deck-sky uppercase">
              Orquestador Transaccional · orquestador-venta.ts
            </span>
            <h4 className="font-deck-display text-2xl leading-none font-black uppercase">
              {modoRollback ? 'Compensación Saga en Orden Inverso' : 'Flujo Orquestado de Venta (1 → 5)'}
            </h4>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setModoRollback(false)}
              className={clsx(
                'min-h-9 cursor-pointer rounded-full px-3.5 text-xs font-bold transition-colors',
                !modoRollback ? 'bg-deck-cobalt text-deck-white' : 'bg-deck-white/10 text-deck-ice',
              )}
            >
              Flujo Exitoso
            </button>
            <button
              type="button"
              onClick={() => setModoRollback(true)}
              className={clsx(
                'inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition-colors',
                modoRollback ? 'bg-deck-pop text-deck-white' : 'bg-deck-white/10 text-deck-ice',
              )}
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Simular Fallo + Saga
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
          {pasosSaga.map((paso, idx) => {
            const fallaAqui = modoRollback && idx === 3;
            const compensado = modoRollback && (idx === 2 || idx === 3);

            return (
              <motion.div
                key={paso.num}
                animate={
                  reduce
                    ? { scale: 1 }
                    : { scale: fallaAqui ? 1.03 : 1 }
                }
                transition={{ duration: reduce ? 0 : 0.25 }}
                className={clsx(
                  'flex flex-col justify-between rounded-xl border p-3',
                  fallaAqui
                    ? 'border-deck-pop bg-deck-pop text-deck-white'
                    : compensado
                      ? 'border-deck-pop/60 bg-deck-cobalt-deep text-deck-white'
                      : modoRollback && idx === 4
                        ? 'border-deck-border-light bg-deck-white/5 text-deck-white/50'
                        : 'border-deck-border-light bg-deck-cobalt text-deck-white',
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-deck-display text-xl font-black">0{paso.num}</span>
                  {fallaAqui ? (
                    <ShieldAlert className="size-4" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="size-4 text-deck-sky" aria-hidden="true" />
                  )}
                </div>
                <p className="mt-1.5 text-xs font-bold">{paso.titulo}</p>
                <p className="text-[10px] opacity-85">
                  {fallaAqui
                    ? 'Falla cita → Inicia Saga'
                    : modoRollback && idx === 2
                      ? 'anularVenta() devuelve stock'
                      : modoRollback && idx === 4
                        ? 'Emite <soap:Fault>'
                        : paso.detalle}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. ErSvgBlueprint — Diagrama Entidad-Relación SVG Real (Lámina 08)         */
/* -------------------------------------------------------------------------- */
const POSICIONES_ER: ReadonlyArray<{
  nombre: string;
  x: number;
  y: number;
  w: number;
  h: number;
  pk: string;
  campos: string;
  relacionados: readonly string[];
}> = [
  {
    nombre: 'clientes',
    x: 24,
    y: 36,
    w: 200,
    h: 94,
    pk: 'id',
    campos: 'identificacion (UK) · correo',
    relacionados: ['ventas', 'citas + mantenimientos'],
  },
  {
    nombre: 'ventas',
    x: 340,
    y: 36,
    w: 210,
    h: 94,
    pk: 'id',
    campos: 'cliente_id · vendedor_id · total',
    relacionados: ['clientes', 'detalle_venta', 'user, session, account, verification'],
  },
  {
    nombre: 'detalle_venta',
    x: 665,
    y: 36,
    w: 225,
    h: 94,
    pk: 'id',
    campos: 'venta_id · motocicleta_id · cantidad',
    relacionados: ['ventas', 'motocicletas'],
  },
  {
    nombre: 'user, session, account, verification',
    x: 24,
    y: 235,
    w: 250,
    h: 105,
    pk: 'id',
    campos: 'Better Auth · rol (admin/vend/tec)',
    relacionados: ['ventas', 'citas + mantenimientos'],
  },
  {
    nombre: 'citas + mantenimientos',
    x: 350,
    y: 235,
    w: 230,
    h: 105,
    pk: 'id',
    campos: 'cliente_id · moto_id · tecnico_id',
    relacionados: ['clientes', 'motocicletas', 'user, session, account, verification'],
  },
  {
    nombre: 'motocicletas',
    x: 675,
    y: 235,
    w: 215,
    h: 105,
    pk: 'id',
    campos: 'marca · cilindraje · existencias',
    relacionados: ['detalle_venta', 'citas + mantenimientos'],
  },
];

const ARISTAS_ER: ReadonlyArray<{ desde: string; hacia: string; d: string; label: string; lx: number; ly: number }> = [
  { desde: 'clientes', hacia: 'ventas', d: 'M224 82 H340', label: '1:N', lx: 282, ly: 74 },
  { desde: 'ventas', hacia: 'detalle_venta', d: 'M550 82 H665', label: '1:N', lx: 608, ly: 74 },
  { desde: 'detalle_venta', hacia: 'motocicletas', d: 'M782 130 V235', label: 'N:1', lx: 800, ly: 184 },
  { desde: 'clientes', hacia: 'citas + mantenimientos', d: 'M160 130 V185 H440 V235', label: '1:N', lx: 280, ly: 178 },
  { desde: 'citas + mantenimientos', hacia: 'motocicletas', d: 'M580 288 H675', label: 'N:1', lx: 628, ly: 280 },
  { desde: 'user, session, account, verification', hacia: 'ventas', d: 'M210 235 V155 H410 V130', label: '1:N', lx: 382, ly: 152 },
  { desde: 'user, session, account, verification', hacia: 'citas + mantenimientos', d: 'M274 288 H350', label: '1:N', lx: 312, ly: 280 },
];

export function ErSvgBlueprint(): JSX.Element {
  const [seleccionada, setSeleccionada] = useState<string>('ventas');
  const entidadActiva = ENTIDADES_ER.find((e) => e.nombre === seleccionada) ?? ENTIDADES_ER[0];

  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-2xl border border-deck-ice-strong bg-deck-ice/75 p-3">
        <svg viewBox="0 0 910 366" className="h-auto w-full" role="img" aria-label="Diagrama Entidad-Relación de 10 tablas en Cloudflare D1">
          {/* Líneas conectoras 1:N */}
          {ARISTAS_ER.map((arista) => {
            const activa = arista.desde === seleccionada || arista.hacia === seleccionada;
            return (
              <g key={`${arista.desde}-${arista.hacia}`}>
                <path
                  d={arista.d}
                  fill="none"
                  className={activa ? 'stroke-deck-pop' : 'stroke-deck-cobalt/35'}
                  strokeWidth={activa ? '3.5' : '2'}
                  strokeDasharray={activa ? undefined : '5 4'}
                />
                <rect x={arista.lx - 14} y={arista.ly - 10} width="28" height="16" rx="5" className={activa ? 'fill-deck-pop' : 'fill-deck-white'} />
                <text
                  x={arista.lx}
                  y={arista.ly + 2}
                  textAnchor="middle"
                  className={activa ? 'fill-deck-white font-mono text-[9px] font-bold' : 'fill-deck-cobalt font-mono text-[9px] font-bold'}
                >
                  {arista.label}
                </text>
              </g>
            );
          })}

          {/* Entidades clicables */}
          {POSICIONES_ER.map((ent) => {
            const esActiva = ent.nombre === seleccionada;
            const esVecina = ent.relacionados.includes(seleccionada);

            return (
              <g
                key={ent.nombre}
                onClick={() => setSeleccionada(ent.nombre)}
                className="cursor-pointer"
              >
                <rect
                  x={ent.x}
                  y={ent.y}
                  width={ent.w}
                  height={ent.h}
                  rx="12"
                  className={
                    esActiva
                      ? 'fill-deck-cobalt stroke-deck-cobalt'
                      : esVecina
                        ? 'fill-deck-white stroke-deck-pop'
                        : 'fill-deck-white stroke-deck-ice-strong'
                  }
                  strokeWidth={esActiva || esVecina ? '3' : '2'}
                />
                <text
                  x={ent.x + 12}
                  y={ent.y + 26}
                  className={esActiva ? 'fill-deck-white font-mono text-[12px] font-bold' : 'fill-deck-cobalt font-mono text-[12px] font-bold'}
                >
                  {ent.nombre.length > 24 ? 'Better Auth (4 tablas)' : ent.nombre}
                </text>
                <line
                  x1={ent.x + 12}
                  y1={ent.y + 38}
                  x2={ent.x + ent.w - 12}
                  y2={ent.y + 38}
                  className={esActiva ? 'stroke-deck-white/25' : 'stroke-deck-ice-strong'}
                  strokeWidth="1.5"
                />
                <text
                  x={ent.x + 12}
                  y={ent.y + 58}
                  className={esActiva ? 'fill-deck-sky font-mono text-[10px] font-bold' : 'fill-deck-ink font-mono text-[10px] font-bold'}
                >
                  PK: {ent.pk}
                </text>
                <text
                  x={ent.x + 12}
                  y={ent.y + 78}
                  className={esActiva ? 'fill-deck-ice font-sans text-[10px]' : 'fill-deck-ink-muted font-sans text-[10px]'}
                >
                  {ent.campos}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Ficha rápida de entidad seleccionada */}
      {entidadActiva && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-deck-cobalt px-4 py-2.5 text-deck-white">
          <div className="flex items-center gap-2">
            <Database className="size-4 text-deck-sky" aria-hidden="true" />
            <span className="font-mono text-xs font-bold">{entidadActiva.nombre}</span>
            <span className="text-xs text-deck-ice">· {entidadActiva.relacion}</span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-deck-cobalt-deep px-3 py-0.5 font-mono text-[10px]">
            <Lock className="size-3 text-deck-sky" aria-hidden="true" />
            $inferSelect / SQL parametrizado
          </span>
        </div>
      )}
    </div>
  );
}

export function SecurityIconHelper(): JSX.Element {
  return <ShieldCheck className="size-4 text-deck-cobalt" aria-hidden="true" />;
}
