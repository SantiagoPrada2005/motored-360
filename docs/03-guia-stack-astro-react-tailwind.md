# 03. Guía del Stack: Astro 7, React 19, Tailwind v4 y Cloudflare

Si vienes de trabajar solo con HTML/CSS/JS tradicional, PHP o Express, esta guía te explica en términos sencillos cómo encaja cada pieza del stack.

---

## 1. Astro 7 (`output: 'server'`)

Astro es nuestro framework principal. En este proyecto está configurado en modo **SSR (Server-Side Rendering)**, lo que significa que cada página y cada endpoint se ejecuta en el servidor (Cloudflare Worker).

Un archivo `.astro` tiene dos partes:
1. **Frontmatter (`--- ... ---`)**: código TypeScript que corre **solo en el servidor** (puede leer la base de datos o validar la sesión).
2. **Plantilla HTML**: lo que se envía al navegador.

```astro
---
// Esto corre en el SERVIDOR (nunca llega al navegador del usuario)
import LayoutBase from '@/layouts/LayoutBase.astro';
const titulo = 'Catálogo de Motocicletas';
---

<LayoutBase title={titulo}>
  <h1 class="text-2xl font-semibold">{titulo}</h1>
</LayoutBase>
```

### ¿Cómo funcionan las rutas en Astro?
Todo archivo dentro de `src/pages/` se convierte automáticamente en una URL:
- `src/pages/index.astro` → `/`
- `src/pages/motocicletas.astro` → `/motocicletas`
- `src/pages/api/rest/motocicletas/index.ts` → `/api/rest/motocicletas`
- `src/pages/api/rest/motocicletas/[id].ts` → `/api/rest/motocicletas/123`

---

## 2. React 19 (Islas Interactivas)

Astro envía **0 KB de JavaScript** al navegador por defecto. Solo cuando una sección necesita interactividad real (formularios dinámicos, filtros en vivo, modales, estados con `useState`) creamos un componente **React (`.tsx`)**.

### Regla simple: ¿`.astro` o `.tsx`?
- **Usa `.astro`** para layouts, páginas, encabezados, tablas estáticas o contenido que viene directo del servidor.
- **Usa `.tsx` (React)** para formularios interactivos, buscadores en tiempo real, selectores y botones con estado complejo.
- **Nunca manipules el DOM a mano** con `document.createElement()` o `innerHTML`. Para eso existe React.

### Cómo montar un componente React dentro de Astro
Debes agregar una directiva `client:*` para indicar cuándo se hidrata:

```astro
---
import FormularioMoto from '@/components/motored/FormularioMoto';
---

<!-- Se hidrata inmediatamente al cargar la página -->
<FormularioMoto client:load />
```

Directivas más usadas:
- `client:load`: componentes críticos visibles arriba (formularios principales, menús).
- `client:visible`: componentes más abajo en la página (se cargan al hacer scroll).

---

## 3. Tailwind CSS v4

Usamos **Tailwind CSS v4** compilado directamente por Vite (`@tailwindcss/vite`). No existe `tailwind.config.js`; toda la configuración vive en CSS en `src/styles/global.css`.

```css
@import "tailwindcss";
```

### Buenas prácticas de diseño
- **Mobile-first**: diseña pensando primero en pantallas pequeñas y usa prefijos `sm:`, `md:`, `lg:` para escritorio.
- **Inputs en móvil**: usa siempre `text-base` (`16px`) en `<input>`, `<select>` y `<textarea>` para evitar que Safari en iOS haga zoom automático al escribir.
- **Iconos**: usa `lucide-react` (ya instalado) en lugar de pegar SVGs gigantes a mano:
  ```tsx
  import { Bike, Wrench, ShieldCheck } from 'lucide-react';
  ```

---

## 4. Cloudflare Workers y Bindings

Nuestra aplicación corre sobre **Cloudflare Workers** (en desarrollo local lo simula Wrangler automáticamente).

Para acceder a la base de datos (`DB`), al almacenamiento (`BUCKET_MULTIMEDIA`) o a variables de entorno (`JWT_SECRET`), importa siempre `env` desde `cloudflare:workers`:

```typescript
import { env } from 'cloudflare:workers';

// Base de datos D1
const d1 = env.DB;

// Variable de entorno / secreto
const secret = env.JWT_SECRET;
```

> **Prohibido:** No uses `Astro.locals.runtime.env` ni `context.locals.runtime`. En Astro + Cloudflare moderno el acceso oficial es siempre `import { env } from 'cloudflare:workers'`.

Si agregas un nuevo binding o variable en `wrangler.jsonc`, decláralo también en `src/env.d.ts` para tener autocompletado y validación de TypeScript.
