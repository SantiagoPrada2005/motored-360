import type { JSX } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  KeyRound,
  ShieldAlert,
  GitBranch,
  Wrench,
  Bike,
  Users,
  ReceiptText,
  CalendarClock,
  Lock,
} from 'lucide-react';
import { CAPAS_ARQUITECTURA, MODULOS_SISTEMA, PASOS_FLUJO_SOA } from './datosExposicion';

const SPRING_SOFT = { type: 'spring' as const, stiffness: 85, damping: 20 };

const ICONOS_PASOS = [KeyRound, ShieldAlert, GitBranch, Wrench] as const;
const ICONOS_MODULOS = [Bike, Users, ReceiptText, CalendarClock] as const;

export default function DeckSlidesMiddle(): JSX.Element {
  const reduce = useReducedMotion();

  return (
    <div className="flex flex-col gap-6">
      {/* FILA 4: SLIDE 06 (QUÉ LO DIFERENCIA - COBALT) + SLIDE 07 (CÓMO FUNCIONA - CREAM 4-COL) */}
      <div id="flujo" className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* SLIDE 06: QUÉ LO DIFERENCIA */}
        <motion.article
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={SPRING_SOFT}
          className="grid grid-cols-1 overflow-hidden rounded-[var(--radius-deck)] bg-deck-cobalt shadow-md shadow-deck-ink/10 sm:grid-cols-[1.05fr_0.95fr]"
        >
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
            <h2 className="font-deck-display text-4xl leading-[0.9] font-black tracking-tight text-deck-cream uppercase sm:text-5xl">
              QUÉ LO DIFERENCIA
            </h2>

            <div className="flex flex-col gap-4">
              <div>
                <h3 className="text-xs font-bold tracking-wide text-deck-cream uppercase">
                  Patrones de Integración Reales
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-deck-cream/85">
                  Implementa Fachada única, Adaptador bidireccional XML↔JSON y Orquestador de ventas
                  con compensación automática tipo Saga ante fallos.
                </p>
              </div>
              <div className="border-t border-deck-border-light pt-3">
                <h3 className="text-xs font-bold tracking-wide text-deck-cream uppercase">
                  Cliente Políglota en Python
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-deck-cream/85">
                  Aplicación externa (requests + zeep) que obtiene JWT y consume REST y WSDL reales
                  demostrando interoperabilidad entre lenguajes.
                </p>
              </div>
            </div>
          </div>

          {/* Panel derecho: Contrato XML + Orquestación real */}
          <div className="flex flex-col justify-between bg-deck-ink p-5 text-deck-cream sm:p-6">
            <div className="flex items-center justify-between border-b border-deck-border-light pb-3">
              <span className="font-mono text-[10px] font-semibold tracking-wider text-deck-cream/80 uppercase">
                Contrato SOAP + Python Zeep
              </span>
              <span className="rounded-full bg-deck-pop px-2 py-0.5 font-mono text-[10px] font-bold text-deck-white">
                XML
              </span>
            </div>

            <pre className="my-4 overflow-x-auto font-mono text-[11px] leading-relaxed text-deck-cream/90">
              <code>{`<soap:Envelope>
  <soap:Body>
    <m:RegistrarVenta>
      <m:clienteId>CLI-01</m:clienteId>
      <m:detalles>
        <m:item>
          <m:motocicletaId>MOTO-01</m:motocicletaId>
          <m:cantidad>1</m:cantidad>
        </m:item>
      </m:detalles>
    </m:RegistrarVenta>
  </soap:Body>
</soap:Envelope>`}</code>
            </pre>

            <div className="rounded-[var(--radius-control)] bg-deck-cobalt/30 px-3 py-2 font-mono text-[10px] text-deck-cream">
              main.py → /api/soap/ventas?wsdl
            </div>
          </div>
        </motion.article>

        {/* SLIDE 07: CÓMO FUNCIONA EL FLUJO SOA (4 COLUMNAS) */}
        <motion.article
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ ...SPRING_SOFT, delay: 0.08 }}
          className="flex flex-col justify-between gap-5 rounded-[var(--radius-deck)] bg-deck-cream p-6 shadow-md shadow-deck-ink/8 sm:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="font-deck-display text-4xl leading-[0.95] font-black tracking-tight text-deck-cobalt uppercase sm:text-5xl">
              CÓMO FUNCIONA EL FLUJO
            </h2>
            <span className="font-mono text-[11px] font-semibold text-deck-ink-muted">
              De la petición HTTP a D1
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
            {PASOS_FLUJO_SOA.map((paso, idx) => {
              const Icono = ICONOS_PASOS[idx] ?? KeyRound;
              return (
                <motion.div
                  key={paso.numero}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ ...SPRING_SOFT, delay: 0.06 * idx }}
                  className="flex flex-col justify-between gap-3 rounded-[var(--radius-card)] bg-deck-cream-soft p-3 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex h-24 flex-col justify-between rounded-[var(--radius-control)] bg-deck-cobalt p-3 text-deck-cream">
                      <div className="flex items-center justify-between">
                        <span className="font-deck-display text-2xl leading-none font-black">
                          {paso.numero}
                        </span>
                        <span className="grid size-7 place-items-center rounded-md bg-deck-pop text-deck-white">
                          <Icono className="size-4" aria-hidden="true" />
                        </span>
                      </div>
                      <span className="truncate font-mono text-[10px] text-deck-cream/85">
                        {paso.subtitulo}
                      </span>
                    </div>

                    <h3 className="mt-3 text-sm font-bold text-deck-ink">{paso.titulo}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-deck-ink-muted">
                      {paso.detalle}
                    </p>
                  </div>

                  <code className="truncate border-t border-deck-border pt-2 font-mono text-[10px] font-medium text-deck-cobalt">
                    {paso.protocolo}
                  </code>
                </motion.div>
              );
            })}
          </div>
        </motion.article>
      </div>

      {/* FILA 5: SLIDE 08 (CAPAS DEL STACK - COBALT 3-COL) + SLIDE 09 (MÓDULOS - CREAM 4-COL) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* SLIDE 08: CAPAS DEL STACK COMPLETO (3 TARJETAS CON MARCO CREMA) */}
        <motion.article
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={SPRING_SOFT}
          className="flex flex-col justify-between gap-5 rounded-[var(--radius-deck)] bg-deck-cobalt p-6 shadow-md shadow-deck-ink/10 sm:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="font-deck-display text-4xl leading-[0.95] font-black tracking-tight text-deck-cream uppercase sm:text-5xl">
              CAPAS DEL STACK
            </h2>
            <span className="font-mono text-[11px] text-deck-cream/80">
              Separación estricta de responsabilidades
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {CAPAS_ARQUITECTURA.map((capa) => (
              <div key={capa.codigo} className="flex flex-col gap-3">
                <div className="flex flex-col gap-2 rounded-[var(--radius-card)] bg-deck-cream p-4 text-deck-ink shadow-xs">
                  <span className="font-mono text-[10px] font-bold tracking-widest text-deck-cobalt uppercase">
                    {capa.codigo}
                  </span>
                  <ul className="flex flex-col gap-1.5">
                    {capa.piezas.map((pieza) => (
                      <li
                        key={pieza}
                        className="rounded-md bg-deck-white px-2.5 py-1.5 font-mono text-[11px] font-semibold text-deck-ink shadow-2xs"
                      >
                        {pieza}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-deck-cream">{capa.titulo}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-deck-cream/85">{capa.resumen}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.article>

        {/* SLIDE 09: MÓDULOS Y PROTOCOLOS (4 TARJETAS CON MARCO COBALT + SEGURIDAD) */}
        <motion.article
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ ...SPRING_SOFT, delay: 0.08 }}
          className="flex flex-col justify-between gap-5 rounded-[var(--radius-deck)] bg-deck-cream p-6 shadow-md shadow-deck-ink/8 sm:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="font-deck-display text-4xl leading-[0.95] font-black tracking-tight text-deck-cobalt uppercase sm:text-5xl">
              ECOSISTEMA DE MÓDULOS
            </h2>
            <span className="font-mono text-[11px] font-semibold text-deck-ink-muted">
              5 módulos obligatorios
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {MODULOS_SISTEMA.map((mod, idx) => {
              const Icono = ICONOS_MODULOS[idx] ?? Bike;
              return (
                <div key={mod.numero} className="flex flex-col gap-2.5">
                  <div className="flex aspect-square flex-col items-center justify-center gap-2 rounded-[var(--radius-card)] bg-deck-cobalt p-3 text-center text-deck-cream shadow-xs transition-transform duration-200 hover:-translate-y-0.5">
                    <span
                      className={
                        mod.protocolo === 'SOAP'
                          ? 'rounded-full bg-deck-pop px-2.5 py-0.5 font-mono text-[10px] font-bold text-deck-white'
                          : 'rounded-full bg-deck-cream px-2.5 py-0.5 font-mono text-[10px] font-bold text-deck-cobalt'
                      }
                    >
                      {mod.protocolo}
                    </span>
                    <Icono className="size-8 stroke-[1.75]" aria-hidden="true" />
                    <span className="font-deck-display text-lg leading-none font-black uppercase">
                      {mod.nombre}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <code className="truncate font-mono text-[10px] font-semibold text-deck-cobalt">
                      {mod.ruta}
                    </code>
                    <p className="text-[11px] leading-snug text-deck-ink-muted">{mod.roles}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Módulo 05 transversal */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-control)] bg-deck-ink px-4 py-3 text-deck-cream">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-md bg-deck-pop text-deck-white">
                <Lock className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold">
                  05 · Seguridad y Administración Transversal
                </p>
                <p className="font-mono text-[10px] text-deck-cream/80">
                  /api/rest/auth · /api/rest/usuarios · Better Auth + JWT + RBAC
                </p>
              </div>
            </div>
            <span className="rounded-full bg-deck-cobalt px-3 py-1 font-mono text-[10px] font-bold uppercase">
              RA3 Protegido
            </span>
          </div>
        </motion.article>
      </div>
    </div>
  );
}
