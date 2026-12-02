# Documentación Técnica — MOTORED 360

Bienvenido al centro de documentación de **MOTORED 360**. Esta carpeta está diseñada para que cualquier integrante del equipo —incluso si es su primera vez usando **Astro, React 19, Cloudflare Workers, Drizzle ORM, Tailwind CSS v4 o Zod v4**— pueda configurar su entorno y contribuir sin bloqueos.

---

## Ruta de lectura recomendada

Si acabas de unirte al repositorio, sigue este orden:

1. **[01. Inicio rápido y entorno local](./01-inicio-rapido.md)**
   Requisitos, instalación con `pnpm`, variables de entorno (`.dev.vars`), comandos diarios y solución de errores frecuentes.
2. **[02. Arquitectura y mapa de carpetas](./02-arquitectura-y-carpetas.md)**
   Cómo se organiza el repositorio (entregables universitarios + código fuente), arquitectura SOA y dónde va cada archivo.
3. **[03. Guía del stack: Astro 7, React 19, Tailwind v4 y Cloudflare](./03-guia-stack-astro-react-tailwind.md)**
   Qué hace cada tecnología, cuándo usar `.astro` vs `.tsx` y cómo leer bindings de Cloudflare Workers.
4. **[04. Base de datos con Cloudflare D1 y Drizzle ORM](./04-base-de-datos-drizzle-d1.md)**
   Cómo crear tablas, generar migraciones, hacer consultas seguras (anti-SQLi) y aprovechar el tipado automático.
5. **[05. Servicios Web REST, SOAP, WSDL y Zod v4](./05-servicios-rest-soap-y-zod.md)**
   Cómo construir los endpoints REST (JSON), los endpoints SOAP (XML + WSDL), validar entradas con Zod v4 y aplicar patrones de integración.
6. **[06. Seguridad, estándares y checklist antes de subir cambios](./06-seguridad-y-calidad.md)**
   Autenticación, roles, protección contra vulnerabilidades (RA3) y verificaciones obligatorias (`pnpm check` y `pnpm build`).

---

## Backlog del proyecto

El avance y las tareas pendientes por fase y módulo están en **[`TODO.md`](../TODO.md)**. Marca `[x]` al terminar y asígnate con `@usuario`.

---

## Reglas de oro del equipo (resumen rápido)

- **Usa siempre `pnpm`**: nunca ejecutes `npm install`, `yarn` ni `bun`.
- **Cero errores antes de hacer commit**: corre siempre `pnpm check` y `pnpm build`.
- **No subas secretos**: las claves van en `.dev.vars` (ignorado por Git), nunca en el código.
- **Respeta las capas**: los endpoints (`src/pages/api/`) validan y responden; la lógica de negocio vive en `src/lib/services/`.
