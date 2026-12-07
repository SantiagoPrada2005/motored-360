import type { JSX } from 'react';
import { motion, useReducedMotion } from 'motion/react';

/* -------------------------------------------------------------------------- */
/* 1. Lámina 02 — SOA: Monolito sobrecargado vs 5 departamentos conectados    */
/* -------------------------------------------------------------------------- */
export function SoaAnalogyBanner(): JSX.Element {
  return (
    <div className="grid grid-cols-1 gap-3 rounded-2xl border border-deck-ice-strong bg-deck-ice/60 p-3.5 md:grid-cols-2">
      {/* Antes: todo mezclado */}
      <div className="flex items-center gap-3 rounded-xl bg-deck-white p-3">
        <svg viewBox="0 0 88 64" className="h-14 w-20 shrink-0" aria-hidden="true">
          <rect x="6" y="8" width="76" height="48" rx="10" className="fill-deck-pop/15 stroke-deck-pop" strokeWidth="2" />
          <path d="M22 22 L66 42 M66 22 L22 42 M44 16 V48" className="stroke-deck-pop/65" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="44" cy="32" r="9" className="fill-deck-pop" />
        </svg>
        <div>
          <p className="font-mono text-[10px] font-bold text-deck-pop uppercase">Sin SOA (Acoplado)</p>
          <p className="text-xs font-bold text-deck-ink">Un solo bloque hace todo</p>
          <p className="text-[11px] text-deck-ink-muted">
            Si falla ventas o taller, cae todo el sistema y nadie externo puede conectarse.
          </p>
        </div>
      </div>

      {/* Con SOA: departamentos con contratos */}
      <div className="flex items-center gap-3 rounded-xl bg-deck-cobalt p-3 text-deck-white">
        <svg viewBox="0 0 88 64" className="h-14 w-20 shrink-0" aria-hidden="true">
          <path d="M24 20 H64 M24 44 H64 M44 16 V48" className="stroke-deck-sky" strokeWidth="2" strokeDasharray="3 2" />
          <rect x="8" y="10" width="22" height="18" rx="5" className="fill-deck-white" />
          <rect x="58" y="10" width="22" height="18" rx="5" className="fill-deck-white" />
          <rect x="8" y="36" width="22" height="18" rx="5" className="fill-deck-sky" />
          <rect x="58" y="36" width="22" height="18" rx="5" className="fill-deck-pop" />
          <circle cx="44" cy="32" r="8" className="fill-deck-white stroke-deck-cobalt" strokeWidth="2" />
        </svg>
        <div>
          <p className="font-mono text-[10px] font-bold text-deck-sky uppercase">Con SOA (MOTORED 360)</p>
          <p className="text-xs font-bold">5 servicios independientes</p>
          <p className="text-[11px] text-deck-ice">
            Cada módulo tiene su propio contrato claro (REST o SOAP) y colaboran entre sí.
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Lámina 03 — REST vs SOAP: Postal Exprés vs Sobre Certificado            */
/* -------------------------------------------------------------------------- */
export function RestVsSoapMetaphor(): JSX.Element {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div className="flex items-center gap-3 rounded-2xl border border-deck-ice-strong bg-deck-ice/70 p-3.5">
        <svg viewBox="0 0 84 64" className="h-14 w-20 shrink-0" aria-hidden="true">
          <rect x="8" y="12" width="68" height="40" rx="8" className="fill-deck-white stroke-deck-cobalt" strokeWidth="2.5" />
          <rect x="16" y="21" width="28" height="6" rx="3" className="fill-deck-cobalt" />
          <rect x="16" y="32" width="38" height="5" rx="2.5" className="fill-deck-sky" />
          <rect x="54" y="19" width="14" height="14" rx="3" className="fill-deck-cobalt/20 stroke-deck-cobalt" strokeWidth="1.5" />
        </svg>
        <div>
          <p className="font-mono text-[10px] font-bold text-deck-cobalt uppercase">Analogía REST</p>
          <p className="text-xs font-bold text-deck-ink">Como una postal exprés</p>
          <p className="text-[11px] text-deck-ink-muted">
            Ligera, rápida y fácil de leer. Ideal para consultar motos y clientes en la web.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 rounded-2xl border border-deck-pop/30 bg-deck-cobalt p-3.5 text-deck-white">
        <svg viewBox="0 0 84 64" className="h-14 w-20 shrink-0" aria-hidden="true">
          <rect x="8" y="12" width="68" height="40" rx="8" className="fill-deck-cobalt-deep stroke-deck-white" strokeWidth="2" />
          <path d="M10 15 L42 36 L74 15" fill="none" className="stroke-deck-sky" strokeWidth="2.5" />
          <circle cx="42" cy="36" r="8" className="fill-deck-pop stroke-deck-white" strokeWidth="2" />
          <path d="M39 36 L41 38 L45 34" className="stroke-deck-white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div>
          <p className="font-mono text-[10px] font-bold text-deck-sky uppercase">Analogía SOAP + WSDL</p>
          <p className="text-xs font-bold">Como un sobre certificado</p>
          <p className="text-[11px] text-deck-ice">
            Trae manual oficial (?wsdl), sello estricto y acuse de error formal para ventas y taller.
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Lámina 04 — Patrones SOA: Enchufe, Recepcionista y Dominó Reversible    */
/* -------------------------------------------------------------------------- */
export function PatternsMetaphorStrip(): JSX.Element {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      {/* Adaptador: Enchufe conversor */}
      <div className="flex items-center gap-3 rounded-xl border border-deck-ice-strong bg-deck-ice/60 p-3">
        <svg viewBox="0 0 64 56" className="size-12 shrink-0" aria-hidden="true">
          <rect x="6" y="16" width="16" height="24" rx="4" className="fill-deck-pop" />
          <rect x="24" y="12" width="16" height="32" rx="5" className="fill-deck-cobalt" />
          <rect x="42" y="16" width="16" height="24" rx="4" className="fill-deck-sky" />
          <path d="M22 24 H24 M22 32 H24 M40 28 H42" className="stroke-deck-white" strokeWidth="2.5" />
        </svg>
        <div>
          <p className="text-xs font-bold text-deck-ink">Adaptador = Enchufe</p>
          <p className="text-[11px] text-deck-ink-muted">Traduce XML externo al idioma TypeScript interno.</p>
        </div>
      </div>

      {/* Fachada: Recepcionista única */}
      <div className="flex items-center gap-3 rounded-xl border border-deck-ice-strong bg-deck-ice/60 p-3">
        <svg viewBox="0 0 64 56" className="size-12 shrink-0" aria-hidden="true">
          <circle cx="14" cy="28" r="8" className="fill-deck-cobalt" />
          <path d="M22 28 L42 14 M22 28 H42 M22 28 L42 42" className="stroke-deck-cobalt" strokeWidth="2" />
          <rect x="42" y="8" width="16" height="10" rx="3" className="fill-deck-sky" />
          <rect x="42" y="23" width="16" height="10" rx="3" className="fill-deck-ink" />
          <rect x="42" y="38" width="16" height="10" rx="3" className="fill-deck-pop" />
        </svg>
        <div>
          <p className="text-xs font-bold text-deck-ink">Fachada = Ventanilla única</p>
          <p className="text-[11px] text-deck-ink-muted">Un solo punto coordina 4 áreas sin complicar al cliente.</p>
        </div>
      </div>

      {/* Saga: Dominó reversible */}
      <div className="flex items-center gap-3 rounded-xl border border-deck-ice-strong bg-deck-ice/60 p-3">
        <svg viewBox="0 0 64 56" className="size-12 shrink-0" aria-hidden="true">
          <rect x="8" y="16" width="11" height="24" rx="3" className="fill-deck-cobalt" />
          <rect x="24" y="16" width="11" height="24" rx="3" className="fill-deck-cobalt" />
          <rect x="40" y="16" width="11" height="24" rx="3" className="fill-deck-pop" />
          <path d="M46 10 C34 4, 22 4, 14 11" fill="none" className="stroke-deck-pop" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M14 7 L13 12 L18 12" fill="none" className="stroke-deck-pop" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <div>
          <p className="text-xs font-bold text-deck-ink">Saga = Botón Deshacer</p>
          <p className="text-[11px] text-deck-ink-muted">Si un paso falla, revierte lo anterior sin dejar datos rotos.</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Lámina 06 — Astro + React: Revista impresa con pantallas encendidas      */
/* -------------------------------------------------------------------------- */
export function IslandsMetaphorGraphic(): JSX.Element {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-deck-ice-strong bg-deck-ice/75 p-4 sm:flex-row">
      <svg viewBox="0 0 210 110" className="h-24 w-48 shrink-0" aria-hidden="true">
        {/* Hoja impresa estática */}
        <rect x="10" y="10" width="190" height="90" rx="12" className="fill-deck-white stroke-deck-ice-strong" strokeWidth="2" />
        <rect x="22" y="20" width="166" height="14" rx="4" className="fill-deck-ice" />
        <rect x="22" y="42" width="76" height="46" rx="6" className="fill-deck-ice" />
        <rect x="30" y="52" width="54" height="6" rx="3" className="fill-deck-cobalt/25" />
        <rect x="30" y="64" width="42" height="5" rx="2.5" className="fill-deck-cobalt/20" />
        {/* Isla encendida interactiva */}
        <rect x="108" y="42" width="80" height="46" rx="8" className="fill-deck-cobalt stroke-deck-pop" strokeWidth="2.5" />
        <circle cx="148" cy="60" r="8" className="fill-deck-sky" />
        <rect x="122" y="74" width="52" height="6" rx="3" className="fill-deck-white" />
      </svg>

      <div>
        <p className="font-mono text-[10px] font-bold text-deck-cobalt uppercase">
          ¿Cómo entender Astro + React en 5 segundos?
        </p>
        <p className="mt-1 text-xs font-bold text-deck-ink">
          Como una revista impresa con mini-pantallas solo donde tocas botones
        </p>
        <p className="mt-1 text-[11px] leading-relaxed text-deck-ink-muted">
          El marco gris claro llega listo desde el servidor (<code className="font-mono text-deck-cobalt">0 KB JS</code>) y abre al instante; solo el recuadro azul enciende React 19 para filtros, tablas y formularios.
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Lámina 07 — Tailwind v4: Paleta Maestra alimentando piezas LEGO         */
/* -------------------------------------------------------------------------- */
export function TailwindLegoGraphic(): JSX.Element {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-deck-ice-strong bg-deck-ice/70 p-4 sm:flex-row">
      <svg viewBox="0 0 210 92" className="h-20 w-48 shrink-0" aria-hidden="true">
        {/* Paleta maestra */}
        <rect x="8" y="14" width="60" height="64" rx="10" className="fill-deck-ink" />
        <circle cx="26" cy="34" r="8" className="fill-deck-cobalt" />
        <circle cx="48" cy="34" r="8" className="fill-deck-sky" />
        <circle cx="26" cy="56" r="8" className="fill-deck-pop" />
        <circle cx="48" cy="56" r="8" className="fill-deck-white" />
        {/* Conectores */}
        <path d="M72 46 H98" className="stroke-deck-cobalt" strokeWidth="3" strokeDasharray="4 3" />
        {/* Bloques LEGO UI */}
        <rect x="104" y="14" width="96" height="26" rx="7" className="fill-deck-cobalt" />
        <rect x="116" y="8" width="14" height="6" rx="2" className="fill-deck-cobalt" />
        <rect x="144" y="8" width="14" height="6" rx="2" className="fill-deck-cobalt" />
        <rect x="104" y="50" width="44" height="28" rx="7" className="fill-deck-white stroke-deck-cobalt" strokeWidth="2" />
        <rect x="156" y="50" width="44" height="28" rx="7" className="fill-deck-pop" />
      </svg>

      <div>
        <p className="font-mono text-[10px] font-bold text-deck-cobalt uppercase">
          Diseño modular sin duplicar estilos
        </p>
        <p className="mt-1 text-xs font-bold text-deck-ink">
          Una sola paleta maestra (@theme) pinta toda la aplicación
        </p>
        <p className="mt-1 text-[11px] leading-relaxed text-deck-ink-muted">
          Si cambias un color o borde en <code className="font-mono text-deck-cobalt">global.css</code>, todos los botones, tarjetas e islas se actualizan automáticamente como piezas LEGO.
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Lámina 08 — Cloudflare Edge: Servidor lejano vs Nodos cercanos          */
/* -------------------------------------------------------------------------- */
export function EdgeProximityGraphic(): JSX.Element {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div className="flex items-center gap-3 rounded-xl border border-deck-border-light bg-deck-cobalt-deep p-3.5 text-deck-white">
        <svg viewBox="0 0 88 56" className="h-12 w-20 shrink-0" aria-hidden="true">
          <line x1="14" y1="12" x2="44" y2="28" className="stroke-deck-pop" strokeWidth="1.8" />
          <line x1="74" y1="12" x2="44" y2="28" className="stroke-deck-pop" strokeWidth="1.8" />
          <line x1="14" y1="44" x2="44" y2="28" className="stroke-deck-pop" strokeWidth="1.8" />
          <line x1="74" y1="44" x2="44" y2="28" className="stroke-deck-pop" strokeWidth="1.8" />
          <circle cx="14" cy="12" r="4" className="fill-deck-sky" />
          <circle cx="74" cy="12" r="4" className="fill-deck-sky" />
          <circle cx="14" cy="44" r="4" className="fill-deck-sky" />
          <circle cx="74" cy="44" r="4" className="fill-deck-sky" />
          <circle cx="44" cy="28" r="9" className="fill-deck-pop stroke-deck-white" strokeWidth="1.5" />
        </svg>
        <div>
          <p className="font-mono text-[10px] font-bold text-deck-pop uppercase">Topología estrella</p>
          <p className="text-xs font-bold">1 servidor lejos de todos</p>
          <p className="text-[11px] text-deck-ice">Todos los usuarios viajan hasta un único punto central.</p>
        </div>
      </div>

      <div className="flex items-center gap-3 rounded-xl bg-deck-white p-3.5 text-deck-ink shadow-sm">
        <svg viewBox="0 0 88 56" className="h-12 w-20 shrink-0" aria-hidden="true">
          <rect x="28" y="14" width="32" height="28" fill="none" className="stroke-deck-sky" strokeWidth="1.8" />
          <line x1="12" y1="10" x2="28" y2="14" className="stroke-deck-cobalt" strokeWidth="2" />
          <line x1="76" y1="10" x2="60" y2="14" className="stroke-deck-cobalt" strokeWidth="2" />
          <line x1="12" y1="46" x2="28" y2="42" className="stroke-deck-cobalt" strokeWidth="2" />
          <line x1="76" y1="46" x2="60" y2="42" className="stroke-deck-cobalt" strokeWidth="2" />
          <circle cx="28" cy="14" r="5" className="fill-deck-cobalt" />
          <circle cx="60" cy="14" r="5" className="fill-deck-cobalt" />
          <circle cx="28" cy="42" r="5" className="fill-deck-cobalt" />
          <circle cx="60" cy="42" r="5" className="fill-deck-cobalt" />
          <circle cx="12" cy="10" r="3.5" className="fill-deck-ink" />
          <circle cx="76" cy="10" r="3.5" className="fill-deck-ink" />
          <circle cx="12" cy="46" r="3.5" className="fill-deck-ink" />
          <circle cx="76" cy="46" r="3.5" className="fill-deck-ink" />
        </svg>
        <div>
          <p className="font-mono text-[10px] font-bold text-deck-cobalt uppercase">Topología Edge (Malla)</p>
          <p className="text-xs font-bold">Múltiples nodos cercanos</p>
          <p className="text-[11px] text-deck-ink-muted">Cada usuario conecta a su nodo Edge local (~14 ms).</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. Lámina 09 — Drizzle + D1: Molde único y separación SQL/Datos            */
/* -------------------------------------------------------------------------- */
export function DrizzleMoldGraphic(): JSX.Element {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div className="flex items-center gap-3 rounded-xl border border-deck-ice-strong bg-deck-ice/65 p-3">
        <svg viewBox="0 0 72 56" className="h-12 w-16 shrink-0" aria-hidden="true">
          <rect x="6" y="14" width="22" height="28" rx="5" className="fill-deck-cobalt" />
          <path d="M29 22 L42 14 M29 34 L42 42" className="stroke-deck-cobalt" strokeWidth="2.5" />
          <rect x="44" y="8" width="22" height="16" rx="4" className="fill-deck-white stroke-deck-cobalt" strokeWidth="2" />
          <rect x="44" y="32" width="22" height="16" rx="4" className="fill-deck-sky" />
        </svg>
        <div>
          <p className="text-xs font-bold text-deck-ink">1 molde = Tabla + Código tipado</p>
          <p className="text-[11px] text-deck-ink-muted">Si cambia una columna en D1, TypeScript avisa al instante en toda la app.</p>
        </div>
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-deck-ice-strong bg-deck-ice/65 p-3">
        <svg viewBox="0 0 72 56" className="h-12 w-16 shrink-0" aria-hidden="true">
          <rect x="6" y="10" width="26" height="36" rx="5" className="fill-deck-ink" />
          <rect x="40" y="10" width="26" height="36" rx="5" className="fill-deck-pop/20 stroke-deck-pop" strokeWidth="2" />
          <line x1="36" y1="6" x2="36" y2="50" className="stroke-deck-cobalt" strokeWidth="3" />
        </svg>
        <div>
          <p className="text-xs font-bold text-deck-ink">Orden SQL separada del dato</p>
          <p className="text-[11px] text-deck-ink-muted">Aunque alguien escriba código malicioso en un campo, D1 solo lo lee como texto.</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. Lámina 10 — Zod v4: Escáner aduanero de paquetes                        */
/* -------------------------------------------------------------------------- */
export function ZodScannerGraphic(): JSX.Element {
  const reduce = useReducedMotion();

  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-deck-ice-strong bg-deck-ice/70 p-3.5 sm:flex-row">
      <svg viewBox="0 0 210 82" className="h-20 w-48 shrink-0" aria-hidden="true">
        {/* Cinta transportadora */}
        <rect x="8" y="60" width="194" height="10" rx="5" className="fill-deck-ink/20" />
        {/* Arco escáner Zod */}
        <rect x="82" y="8" width="46" height="58" rx="8" className="fill-deck-cobalt" />
        {!reduce && (
          <motion.line
            x1="88"
            x2="122"
            animate={{ y1: [18, 52, 18], y2: [18, 52, 18] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="stroke-deck-sky"
            strokeWidth="3"
          />
        )}
        {/* Paquete entrando */}
        <rect x="20" y="28" width="38" height="28" rx="5" className="fill-deck-white stroke-deck-cobalt" strokeWidth="2" />
        <text x="39" y="46" textAnchor="middle" className="fill-deck-ink font-mono text-[10px] font-bold">
          JSON
        </text>
        {/* Paquete aprobado saliendo */}
        <rect x="150" y="28" width="38" height="28" rx="5" className="fill-deck-sky" />
        <path d="M161 42 L167 48 L178 36" fill="none" className="stroke-deck-ink" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <div>
        <p className="font-mono text-[10px] font-bold text-deck-cobalt uppercase">
          ¿Qué hace Zod v4?
        </p>
        <p className="mt-1 text-xs font-bold text-deck-ink">
          Escáner de rayos X en la puerta de entrada de cada API
        </p>
        <p className="mt-1 text-[11px] text-deck-ink-muted">
          Antes de procesar una moto, cliente o venta, revisa tipo por tipo (correo válido, precio positivo, fecha ISO). Si falta algo, devuelve un mensaje claro sin romper el sistema.
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 9. Lámina 11 — Better Auth + JWT: Manilla Web vs Pase Digital 1h           */
/* -------------------------------------------------------------------------- */
export function AuthPassesGraphic(): JSX.Element {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div className="flex items-center gap-3 rounded-xl border border-deck-ice-strong bg-deck-ice/65 p-3">
        <svg viewBox="0 0 68 52" className="h-12 w-16 shrink-0" aria-hidden="true">
          <rect x="8" y="14" width="52" height="24" rx="12" className="fill-deck-cobalt" />
          <circle cx="22" cy="26" r="6" className="fill-deck-white" />
          <rect x="33" y="23" width="18" height="6" rx="3" className="fill-deck-sky" />
        </svg>
        <div>
          <p className="text-xs font-bold text-deck-ink">Better Auth = Manilla de ingreso</p>
          <p className="text-[11px] text-deck-ink-muted">Cookie segura para navegar el panel web sin volver a escribir clave por 7 días.</p>
        </div>
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-deck-pop/30 bg-deck-ice/65 p-3">
        <svg viewBox="0 0 68 52" className="h-12 w-16 shrink-0" aria-hidden="true">
          <rect x="10" y="8" width="48" height="36" rx="7" className="fill-deck-ink" />
          <rect x="16" y="15" width="16" height="14" rx="3" className="fill-deck-pop" />
          <rect x="36" y="17" width="16" height="4" rx="2" className="fill-deck-white" />
          <rect x="36" y="24" width="12" height="4" rx="2" className="fill-deck-sky" />
        </svg>
        <div>
          <p className="text-xs font-bold text-deck-ink">Bearer JWT = Pase digital de 1 hora</p>
          <p className="text-[11px] text-deck-ink-muted">Token firmado que viaja en cada petición REST o SOAP desde clientes API.</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10. Lámina 12 — Modelo ER: Diccionario visual rápido                       */
/* -------------------------------------------------------------------------- */
export function ErLegendStrip(): JSX.Element {
  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
      {[
        { badge: 'PK', titulo: 'Llave Primaria', texto: 'Como la cédula única que identifica cada fila sin repetirla.' },
        { badge: 'FK', titulo: 'Llave Foránea', texto: 'Puente que apunta a otra tabla (ej. qué cliente hizo la venta).' },
        { badge: '1:N', titulo: 'Uno a Muchos', texto: '1 motocicleta o cliente puede tener muchas ventas y citas.' },
      ].map((item) => (
        <div key={item.badge} className="flex items-center gap-2.5 rounded-xl border border-deck-ice-strong bg-deck-ice/60 px-3 py-2">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-deck-cobalt font-mono text-xs font-bold text-deck-white">
            {item.badge}
          </span>
          <div>
            <p className="text-[11px] font-bold text-deck-ink">{item.titulo}</p>
            <p className="text-[10px] leading-snug text-deck-ink-muted">{item.texto}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 11. Lámina 13 — RBAC: 3 Llaveros visuales de roles                         */
/* -------------------------------------------------------------------------- */
export function RbacKeyringsGraphic(): JSX.Element {
  const roles = [
    { nombre: 'Administrador', llaves: '10 de 10 llaves', desc: 'Control total + gestión de usuarios', color: 'bg-deck-cobalt text-deck-white', dot: 'bg-deck-sky' },
    { nombre: 'Vendedor', llaves: '5 de 10 llaves', desc: 'Catálogo, clientes y ventas SOAP', color: 'bg-deck-ice text-deck-ink border border-deck-ice-strong', dot: 'bg-deck-cobalt' },
    { nombre: 'Técnico', llaves: '3 de 10 llaves', desc: 'Catálogo y citas/taller SOAP', color: 'bg-deck-ice text-deck-ink border border-deck-ice-strong', dot: 'bg-deck-pop' },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      {roles.map((r) => (
        <div key={r.nombre} className={`flex items-center gap-3 rounded-xl p-3 ${r.color}`}>
          <svg viewBox="0 0 54 46" className="h-10 w-12 shrink-0" aria-hidden="true">
            <circle cx="16" cy="23" r="10" fill="none" className="stroke-current opacity-80" strokeWidth="3" />
            <path d="M26 23 H48 M40 23 V31 M46 23 V29" className="stroke-current" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className={`size-2 rounded-full ${r.dot}`} />
              <p className="text-xs font-bold">{r.nombre}</p>
            </div>
            <p className="font-mono text-[10px] font-bold opacity-85">{r.llaves}</p>
            <p className="truncate text-[10px] opacity-80">{r.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
