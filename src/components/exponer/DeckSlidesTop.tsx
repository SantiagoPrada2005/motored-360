import type { JSX } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Layers, ShieldCheck, ArrowRight, Globe, Database, Cpu } from 'lucide-react';
import { PILARES_TECNICOS } from './datosExposicion';
import { MotoArtwork } from './MotoArtwork';

const SPRING_SOFT = { type: 'spring' as const, stiffness: 85, damping: 20 };

export default function DeckSlidesTop(): JSX.Element {
  const reduce = useReducedMotion();

  return (
    <div className="flex flex-col gap-6">
      {/* SLIDE 01: HERO FULL-WIDTH (Cobalt + Concrete Parapet + Giant Display) */}
      <motion.section
        id="introduccion"
        aria-labelledby="slide-hero-titulo"
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-[var(--radius-deck)] bg-deck-cobalt shadow-xl shadow-deck-ink/15"
      >
        {/* Franja inferior tipo concreto arquitectónico (fiel a la composición de referencia) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-deck-concrete-dark via-deck-concrete/90 to-deck-concrete/75 sm:h-36"
        />

        <div className="relative z-10 flex min-h-[430px] flex-col justify-between p-6 sm:min-h-[520px] sm:p-10">
          {/* Fila superior: intro corta izquierda + badge derecha */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <p className="max-w-[26ch] text-xs font-medium leading-relaxed text-deck-cream/90 sm:text-sm">
              Plataforma interoperable comercial y posventa para concesionarios de motocicletas.
            </p>
            <span className="inline-flex items-center gap-2 rounded-full bg-deck-ink/25 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-deck-cream backdrop-blur-xs">
              <span className="size-2 rounded-full bg-deck-pop" aria-hidden="true" />
              INTEP · SEMESTRE 6 · SOA
            </span>
          </div>

          {/* Título monumental detrás del gráfico de motocicleta */}
          <div className="relative my-4 flex items-center justify-center py-4 sm:py-6">
            <h1
              id="slide-hero-titulo"
              className="select-none text-center font-deck-display text-[clamp(4.2rem,14vw,11.5rem)] leading-[0.86] font-black tracking-tight text-deck-cream uppercase"
            >
              MOTORED 360
            </h1>

            <motion.div
              initial={reduce ? false : { opacity: 0, x: 36, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ ...SPRING_SOFT, delay: 0.15 }}
              className="pointer-events-none relative -mt-12 w-full max-w-[360px] sm:-mt-20 sm:max-w-[460px] lg:-mt-24 lg:max-w-[520px]"
            >
              <MotoArtwork variant="hero" className="h-auto w-full drop-shadow-2xl" />
            </motion.div>
          </div>

          {/* Barra inferior del Hero */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <p className="font-deck-display text-3xl leading-none font-black tracking-tight text-deck-cream uppercase sm:text-5xl">
              EXPOSICIÓN DEL STACK
            </p>
            <p className="font-mono text-xs font-medium text-deck-cream/90 sm:text-sm">
              Cloudflare Workers · Astro 7 | motored360.innovaweb.pro
            </p>
          </div>
        </div>
      </motion.section>

      {/* FILA 2: SLIDE 02 (CREAM) + SLIDE 03 (COBALT) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* SLIDE 02: QUÉ RESUELVE EL PROYECTO */}
        <motion.article
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={SPRING_SOFT}
          className="flex flex-col justify-between overflow-hidden rounded-[var(--radius-deck)] bg-deck-cream p-6 shadow-md shadow-deck-ink/8 sm:p-8"
        >
          <div className="mx-auto flex max-w-md flex-col items-center text-center">
            <h2 className="font-deck-display text-4xl leading-[0.95] font-black tracking-tight text-deck-cobalt uppercase sm:text-5xl">
              QUÉ RESUELVE EL PROYECTO
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-deck-ink-muted">
              Conecta en una sola plataforma interoperable las áreas que antes vivían aisladas:
              catálogo de motos, cartera de clientes, ventas transaccionales y taller posventa.
            </p>
          </div>

          {/* Franja visual inferior horizontal (inspirada en flat-lay de Slide 2) */}
          <div className="mt-7 rounded-[var(--radius-card)] bg-deck-concrete/15 p-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Inventario', proto: 'REST', color: 'bg-deck-white text-deck-ink' },
                { label: 'Clientes', proto: 'REST', color: 'bg-deck-ink text-deck-cream' },
                { label: 'Ventas', proto: 'SOAP', color: 'bg-deck-pop text-deck-white' },
                { label: 'Posventa', proto: 'SOAP', color: 'bg-deck-cobalt text-deck-cream' },
              ].map((bloque) => (
                <div
                  key={bloque.label}
                  className="flex flex-col items-center justify-between gap-2 rounded-[var(--radius-control)] bg-deck-cream-soft p-3 text-center shadow-xs transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider ${bloque.color}`}
                  >
                    {bloque.proto}
                  </span>
                  <span className="font-deck-display text-lg font-extrabold tracking-tight text-deck-ink uppercase">
                    {bloque.label}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-center font-mono text-[11px] text-deck-ink-muted">
              Un solo núcleo de negocio · Persistencia compartida en Cloudflare D1
            </p>
          </div>
        </motion.article>

        {/* SLIDE 03: CONOCE MOTORED 360 (SPLIT IZQUIERDA TEXTO / DERECHA DIAGRAMA VERTICAL) */}
        <motion.article
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ ...SPRING_SOFT, delay: 0.08 }}
          className="grid grid-cols-1 overflow-hidden rounded-[var(--radius-deck)] bg-deck-cobalt shadow-md shadow-deck-ink/10 sm:grid-cols-[1.05fr_0.95fr]"
        >
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
            <div className="flex flex-col gap-3">
              <p className="text-xs leading-relaxed text-deck-cream/90 sm:text-sm">
                Diseñado bajo Arquitectura Orientada a Servicios (SOA) para operar desde el Edge de
                Cloudflare y comunicarse con aplicaciones web y clientes externos en otro lenguaje.
              </p>
              <div className="flex flex-wrap gap-1.5">
                <span className="rounded-full bg-deck-cream/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-deck-cream">
                  Astro 7 SSR
                </span>
                <span className="rounded-full bg-deck-cream/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-deck-cream">
                  REST + SOAP
                </span>
              </div>
            </div>

            <div>
              <h2 className="font-deck-display text-5xl leading-[0.9] font-black tracking-tight text-deck-cream uppercase sm:text-6xl">
                CONOCE LA PLATAFORMA
              </h2>
              <p className="mt-3 font-mono text-xs text-deck-cream/80">
                Desplegada en Cloudflare Workers · Baja latencia global
              </p>
            </div>
          </div>

          {/* Marco vertical derecho: Topología real de capas */}
          <div className="flex flex-col justify-between bg-deck-cream-soft p-5 sm:p-6">
            <p className="font-mono text-[10px] font-bold tracking-widest text-deck-cobalt uppercase">
              Topología Edge
            </p>

            <div className="my-3 flex flex-col gap-2">
              {[
                { icono: Globe, titulo: 'Clientes', sub: 'Web React 19 · Python Zeep' },
                { icono: ShieldCheck, titulo: 'Middleware', sub: 'Better Auth · JWT · Origin' },
                { icono: Layers, titulo: 'Servicios SOA', sub: '/api/rest/* · /api/soap/*' },
                { icono: Cpu, titulo: 'Integración', sub: 'Fachada · Adaptador · Saga' },
                { icono: Database, titulo: 'Persistencia', sub: 'D1 SQLite · KV · R2' },
              ].map((capa, idx) => {
                const Icono = capa.icono;
                return (
                  <div
                    key={capa.titulo}
                    className="flex items-center gap-3 rounded-[var(--radius-control)] border border-deck-border bg-deck-white px-3 py-2 shadow-2xs"
                  >
                    <span className="grid size-7 shrink-0 place-items-center rounded-md bg-deck-cobalt text-deck-cream">
                      <Icono className="size-3.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-deck-ink">{capa.titulo}</p>
                      <p className="truncate font-mono text-[10px] text-deck-ink-muted">{capa.sub}</p>
                    </div>
                    <span className="font-mono text-[10px] font-bold text-deck-cobalt">
                      0{idx + 1}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-deck-border pt-2 font-mono text-[10px] text-deck-ink-muted">
              <span>src/worker.ts</span>
              <ArrowRight className="size-3 text-deck-cobalt" aria-hidden="true" />
            </div>
          </div>
        </motion.article>
      </div>

      {/* FILA 3: SLIDE 04 (TRES PILARES - CREAM) + SLIDE 05 (ESPECIFICACIONES - COBALT) */}
      <div id="pilares" className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* SLIDE 04: TRES PILARES TÉCNICOS */}
        <motion.article
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={SPRING_SOFT}
          className="grid grid-cols-1 overflow-hidden rounded-[var(--radius-deck)] bg-deck-cream shadow-md shadow-deck-ink/8 sm:grid-cols-[0.82fr_1.18fr]"
        >
          {/* Columna visual izquierda: Matriz RBAC */}
          <div className="flex flex-col justify-between bg-deck-cobalt p-5 text-deck-cream sm:p-6">
            <div>
              <span className="inline-block rounded-full bg-deck-pop px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-deck-white uppercase">
                Seguridad RA3
              </span>
              <h3 className="mt-3 font-deck-display text-2xl leading-none font-black uppercase">
                Matriz de Roles
              </h3>
            </div>

            <div className="my-4 flex flex-col gap-2">
              {[
                { rol: 'administrador', alcance: 'Control total · 10 permisos' },
                { rol: 'vendedor', alcance: 'Clientes + Ventas SOAP' },
                { rol: 'tecnico', alcance: 'Taller + Mantenimiento SOAP' },
              ].map((item) => (
                <div
                  key={item.rol}
                  className="rounded-[var(--radius-control)] border border-deck-border-light bg-deck-cobalt-deep/70 p-2.5"
                >
                  <p className="font-mono text-xs font-bold text-deck-cream">{item.rol}</p>
                  <p className="mt-0.5 text-[11px] text-deck-cream/80">{item.alcance}</p>
                </div>
              ))}
            </div>

            <p className="font-mono text-[10px] text-deck-cream/75">
              src/lib/security/rbac.ts
            </p>
          </div>

          {/* Columna derecha: Lista numerada 01 - 02 - 03 */}
          <div className="flex flex-col justify-center gap-5 p-6 sm:p-8">
            <h2 className="font-deck-display text-4xl leading-[0.95] font-black tracking-tight text-deck-cobalt uppercase sm:text-5xl">
              TRES PILARES TÉCNICOS
            </h2>

            <ol className="flex flex-col gap-4">
              {PILARES_TECNICOS.map((pilar) => (
                <li key={pilar.numero} className="flex items-start gap-3.5">
                  <span className="font-deck-display text-3xl leading-none font-black text-deck-cobalt">
                    {pilar.numero}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="text-sm font-bold text-deck-ink">{pilar.titulo}</h3>
                    <p className="text-xs leading-relaxed text-deck-ink-muted">
                      {pilar.descripcion}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </motion.article>

        {/* SLIDE 05: ARQUITECTURA Y ESPECIFICACIONES */}
        <motion.article
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ ...SPRING_SOFT, delay: 0.08 }}
          className="relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-deck)] bg-deck-cobalt p-6 shadow-md shadow-deck-ink/10 sm:p-8"
        >
          <h2 className="text-center font-deck-display text-4xl leading-[0.9] font-black tracking-tight text-deck-cream uppercase sm:text-5xl">
            STACK Y ESPECIFICACIONES
          </h2>

          <motion.div
            initial={reduce ? false : { scale: 0.94, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ ...SPRING_SOFT, delay: 0.1 }}
            className="mx-auto my-3 w-full max-w-[330px]"
          >
            <MotoArtwork variant="emblem" className="h-auto w-full drop-shadow-xl" />
          </motion.div>

          <div className="grid grid-cols-1 gap-4 border-t border-deck-border-light pt-4 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-bold tracking-wide text-deck-cream uppercase">
                Frontend &amp; Runtime
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-deck-cream/85">
                Astro 7 (output: server), islas React 19, Tailwind CSS v4 y ejecución nativa en
                Cloudflare Workers.
              </p>
            </div>
            <div className="sm:text-right">
              <h3 className="text-xs font-bold tracking-wide text-deck-cream uppercase">
                Datos &amp; Contratos
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-deck-cream/85">
                Drizzle ORM sobre D1 (10 tablas), R2 multimedia, sesiones KV, Zod v4 y
                fast-xml-parser.
              </p>
            </div>
          </div>
        </motion.article>
      </div>
    </div>
  );
}
