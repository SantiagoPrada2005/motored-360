# 01. Inicio Rápido y Entorno Local

Esta guía te lleva desde clonar el repositorio hasta tener **MOTORED 360** corriendo en tu computador en menos de 5 minutos.

---

## 1. Requisitos previos

Asegúrate de tener instalado:

- **Node.js** `>= 20.x` (recomendado LTS `22.x`).
- **pnpm** `>= 10.x` (gestor de paquetes oficial del proyecto).
- **Git** y un editor como **VS Code** (con la extensión oficial de *Astro*).

Si no tienes `pnpm` instalado, actívalo con:

```bash
corepack enable
corepack prepare pnpm@latest --activate
```

> **Importante:** En este proyecto **NO se usa `npm` ni `yarn`**. Mezclar gestores rompe el archivo `pnpm-lock.yaml`.

---

## 2. Instalación paso a paso

1. **Clona el repositorio y entra a la carpeta:**

   ```bash
   git clone <url-del-repositorio>
   cd motored-360
   ```

2. **Instala las dependencias:**

   ```bash
   pnpm install
   ```

3. **Configura tus variables de entorno locales:**

   Copia el archivo de ejemplo `.dev.vars.example` a `.dev.vars`:

   ```bash
   cp .dev.vars.example .dev.vars
   ```

   Abre `.dev.vars` y coloca valores locales para `BETTER_AUTH_SECRET` y `JWT_SECRET`.
   *(El archivo `.dev.vars` está en `.gitignore`, así que nunca se subirá a GitHub.)*

4. **Inicia el servidor de desarrollo:**

   ```bash
   pnpm dev
   ```

   Abre en tu navegador: `http://localhost:4321`

---

## 3. Comandos que usarás todos los días

| Comando | ¿Para qué sirve? |
| :--- | :--- |
| `pnpm dev` | Levanta el servidor local con recarga en vivo (`--host`). |
| `pnpm check` | Revisa errores de TypeScript y Astro. **Debe quedar en 0 errores, 0 warnings y 0 hints.** |
| `pnpm build` | Compila el proyecto completo para Cloudflare Workers y valida que todo empaquete bien. |
| `pnpm db:generate` | Genera un archivo de migración SQL a partir de tus cambios en `src/db/schema/`. |
| `pnpm db:migrate:local` | Aplica las migraciones en tu base de datos local D1 (SQLite en `.wrangler/`). |
| `pnpm db:studio` | Abre una interfaz visual en el navegador para explorar las tablas y filas de tu DB local. |

---

## 4. Flujo de trabajo con Git en equipo

Para evitar pisarnos el código entre compañeros:

1. **Nunca trabajes directo en `main`.** Crea una rama por tarea o módulo:
   ```bash
   git checkout -b feat/rest-motocicletas
   ```
2. **Convención sugerida de ramas:**
   - `feat/<modulo>` — Nueva funcionalidad (ej. `feat/soap-ventas`, `feat/cliente-python`).
   - `fix/<detalle>` — Corrección de errores (ej. `fix/validacion-stock`).
   - `docs/<tema>` — Documentación o entregables (ej. `docs/diagrama-soa`).
3. **Antes de hacer `git push`**, ejecuta:
   ```bash
   pnpm check && pnpm build
   ```
4. Crea un **Pull Request** hacia `main` para que otro compañero lo revise.

---

## 5. Solución a problemas frecuentes

### Error `ERR_PNPM_IGNORED_BUILDS` al instalar
El proyecto ya incluye `pnpm-workspace.yaml` autorizando `esbuild` y `workerd`. Si agregas un paquete nuevo que requiera scripts de compilación, agrégalo en `pnpm-workspace.yaml` bajo `allowBuilds:` y vuelve a ejecutar `pnpm install`.

### Cambié una tabla pero no aparece en la base de datos local
Recuerda que Drizzle necesita dos pasos:
1. `pnpm db:generate` (crea el `.sql` en `drizzle/migrations/`).
2. `pnpm db:migrate:local` (ejecuta ese `.sql` en tu SQLite local de Wrangler).

### El puerto `4321` ya está ocupado
Astro cambiará automáticamente al siguiente puerto disponible (ej. `4322`) o puedes cerrar el proceso anterior con `Ctrl + C`.
