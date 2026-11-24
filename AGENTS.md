# AGENTS.md — Manual de Operación y Gobernanza para Agentes de IA

> **Proyecto:** MOTORED 360 — Plataforma Interoperable para la Gestión Comercial y Posventa de Motocicletas (INTEP · Semestre 6)  
> **Directorio Raíz:** [`/Users/santiago/proyectos/motored-360`](file:///Users/santiago/proyectos/motored-360)  
> **Ámbito:** Obligatorio para todos los agentes de IA y desarrolladores del equipo.

---

## 1. Misión del Proyecto (MOTORED 360)

MOTORED 360 es una plataforma basada en **Arquitectura Orientada a Servicios (SOA)** que integra los procesos comerciales y de posventa de una comercializadora de motocicletas mediante servicios **REST (JSON)** y **SOAP (XML + WSDL)**, seguridad (**JWT / Better Auth + RBAC**) e **interoperabilidad** con un cliente en otro lenguaje.

Módulos obligatorios:
1. **Gestión de motocicletas (Inventario — REST)**
2. **Gestión de clientes (REST)**
3. **Gestión de ventas (SOAP + WSDL)**
4. **Mantenimiento y posventa (SOAP + WSDL)**
5. **Seguridad y administración (REST / Transversal)**

*Referencia:* [`.agents/rules/product-alignment.md`](./.agents/rules/product-alignment.md) y [`.agents/rules/web-services-governance.md`](./.agents/rules/web-services-governance.md).

---

## 2. Stack Tecnológico Canónico (heredado de FlotaX)

| Capa | Tecnología |
| :--- | :--- |
| **Runtime & Despliegue** | Cloudflare Workers (`@astrojs/cloudflare`, bindings vía `cloudflare:workers`) |
| **Framework Fullstack** | Astro 7 (`output: 'server'`, endpoints REST/SOAP, Astro Actions) |
| **Islas Reactivas** | React 19 (`@astrojs/react`, prohibido DOM imperativo) |
| **Base de Datos & ORM** | Cloudflare D1 (SQLite) + Drizzle ORM (`$inferSelect` / `$inferInsert`) |
| **Almacenamiento** | Cloudflare R2 (`BUCKET_MULTIMEDIA`) |
| **Autenticación** | Better Auth + JWT / RBAC (`administrador`, `vendedor`, `tecnico`) |
| **Validación** | Zod v4 (`z.email()`, `z.treeifyError()`) |
| **Estilos** | Tailwind CSS v4 (`@tailwindcss/vite`, `src/styles/global.css`) |
| **Gestor de Paquetes** | `pnpm` exclusivo |

---

## 3. Reglas Bloqueantes (Zero-Tolerance Gates)

1. **Verificación obligatoria (`pnpm check` + `pnpm build`)**: Todo cambio debe finalizar con `0 errors, 0 warnings, 0 hints` en `pnpm check` y compilación limpia en `pnpm build`.
2. **Gestor exclusivo `pnpm`**: Prohibido usar `npm`, `npx`, `yarn` o `bun`.
3. **Cero código obsoleto y Zod 4**: Prohibido APIs `@deprecated` (`TS6385`, `TS6387`). Usar `z.email()` y `z.treeifyError()`.
4. **Bindings modernos de Cloudflare**: Importar siempre desde `cloudflare:workers` (`import { env } from 'cloudflare:workers'`). Prohibido `Astro.locals.runtime.env`.
5. **Islas React 19 vs Astro SSR**: Prohibido manipular el DOM de forma imperativa (`document.createElement`, `innerHTML`).
6. **Páginas delgadas (<150 LOC)**: Separar UI en `src/components/ui/` (Tier 1) y `src/components/motored/` (Tier 2), y lógica de negocio en `src/lib/services/`.
7. **Drizzle Schema-First & Anti-SQLi**: Tablas en `src/db/schema/` como fuente única de verdad, cero `any`, cero aserciones `as`, consultas 100% parametrizadas.
8. **Seguridad RA3 y Errores Controlados**: Proteger endpoints REST y operaciones SOAP con autenticación y roles; nunca filtrar errores internos ni secretos.

---

## 4. Directorio de Reglas (`.agents/rules/`) y Documentación (`docs/`)

- **Documentación para el equipo:** [`docs/README.md`](./docs/README.md)
- **Entregables universitarios:** [`entregables/README.md`](./entregables/README.md)
- **Reglas activas en `.agents/rules/`:**
  - `product-alignment.md` · `web-services-governance.md`
  - `astro-check.md` · `engines.md` · `no-deprecated-code.md`
  - `cloudflare-runtime-bindings.md` · `drizzle-d1.md` · `drizzle-end-to-end-type-safety.md` · `schema-first-typing.md`
  - `reactive-islands.md` · `page-architecture.md` · `tailwind-v4-styling-governance.md` · `mobile-input-governance.md`
  - `centralized-utilities.md` · `vite-dependency-bundling.md` · `ux-copywriting.md`
