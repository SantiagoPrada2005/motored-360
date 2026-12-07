# MOTORED 360

Plataforma interoperable para la gestión comercial y posventa de motocicletas — Proyecto final integrador de Servicios Web (INTEP · Semestre 6).

**Despliegue en producción (Cloudflare Workers):** https://motored360.innovaweb.pro/

## Stack Tecnológico (Diseñado por Santiago Prada)

| Capa | Tecnología |
| :--- | :--- |
| **Runtime & Despliegue** | Cloudflare Workers (`@astrojs/cloudflare`, bindings vía `cloudflare:workers`) |
| **Framework Fullstack** | Astro 7 (`output: 'server'`, endpoints REST/SOAP, Astro Actions) |
| **Islas Interactivas** | React 19 (`@astrojs/react`) |
| **Base de Datos & ORM** | Cloudflare D1 (SQLite) + Drizzle ORM (`drizzle-orm`, `drizzle-kit`) |
| **Almacenamiento** | Cloudflare R2 (`BUCKET_MULTIMEDIA`) |
| **Autenticación** | Better Auth + JWT / RBAC |
| **Validación** | Zod v4 (`zod`) |
| **Estilos** | Tailwind CSS v4 (`@tailwindcss/vite`) |
| **Gestor de Paquetes** | `pnpm` |

## Estructura del Repositorio

```text
motored-360/
├── docs/                         # Guías paso a paso del stack para el equipo (empieza aquí)
├── drizzle/migrations/           # Migraciones SQL generadas por drizzle-kit
├── entregables/                  # Estructura oficial de entregables universitarios (01_ANALISIS a 10_BITACORA)
├── public/                       # Activos estáticos públicos
├── src/
│   ├── actions/                  # Astro Actions tipadas con Zod v4
│   ├── components/
│   │   ├── ui/                   # Tier 1: Primitivas UI agnósticas
│   │   └── motored/              # Tier 2: Componentes de dominio MOTORED 360
│   ├── db/schema/                # Esquemas Drizzle ORM (fuente única de verdad)
│   ├── layouts/                  # Layouts de Astro
│   ├── lib/
│   │   ├── auth/                 # Better Auth, sesiones y RBAC
│   │   ├── services/             # Lógica de negocio modular por dominio
│   │   ├── soap/                 # Generación/parsing XML SOAP y contratos WSDL
│   │   ├── integration/          # Fachada, Adaptador, Mediador y Orquestación
│   │   └── security/             # JWT, validación y control de acceso
│   ├── pages/
│   │   └── api/
│   │       ├── rest/             # Endpoints REST (JSON)
│   │       └── soap/             # Endpoints SOAP (XML + WSDL)
│   ├── styles/                   # Tailwind CSS v4
│   ├── env.d.ts                  # Tipos de Astro Locals y Cloudflare Bindings
│   ├── middleware.ts             # Middleware perimetral
│   └── worker.ts                 # Punto de entrada Cloudflare Worker
├── astro.config.mjs
├── drizzle.config.ts
├── package.json
├── tsconfig.json
└── wrangler.jsonc
```

## Documentación para el Equipo

Si es tu primera vez trabajando con este stack, comienza por **[docs/README.md](./docs/README.md)**:

1. [Inicio rápido y entorno local](./docs/01-inicio-rapido.md)
2. [Arquitectura y mapa de carpetas](./docs/02-arquitectura-y-carpetas.md)
3. [Guía del stack: Astro 7, React 19, Tailwind v4 y Cloudflare](./docs/03-guia-stack-astro-react-tailwind.md)
4. [Base de datos con Cloudflare D1 y Drizzle ORM](./docs/04-base-de-datos-drizzle-d1.md)
5. [Servicios Web REST, SOAP, WSDL y Zod v4](./docs/05-servicios-rest-soap-y-zod.md)
6. [Seguridad, estándares y checklist de calidad](./docs/06-seguridad-y-calidad.md)

## Comandos Principales

```bash
pnpm install
pnpm dev
pnpm check
pnpm build
pnpm db:generate
pnpm db:migrate:local
```
