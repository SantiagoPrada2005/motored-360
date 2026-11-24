# 04. Base de Datos con Cloudflare D1 y Drizzle ORM

En MOTORED 360 usamos **Cloudflare D1** (SQLite en el edge) junto con **Drizzle ORM**.

¿Por qué Drizzle?
- Te da **autocompletado exacto** de tablas y columnas en TypeScript.
- Todas las consultas se generan **parametrizadas**, lo que previene ataques de **Inyección SQL** (requisito clave de seguridad RA3).
- Tus tablas en `src/db/schema/` son la **única fuente de verdad** para los tipos de datos.

---

## 1. Cómo definir una tabla

Crea un archivo por dominio en `src/db/schema/`, por ejemplo `src/db/schema/motocicletas.ts`:

```typescript
import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

export const motocicletas = sqliteTable('motocicletas', {
  id: text('id').primaryKey(),
  marca: text('marca').notNull(),
  modelo: text('modelo').notNull(),
  cilindraje: integer('cilindraje').notNull(),
  anio: integer('anio').notNull(),
  precio: real('precio').notNull(),
  existencias: integer('existencias').notNull().default(0),
  disponible: integer('disponible', { mode: 'boolean' }).notNull().default(true),
  creadoEn: integer('creado_en', { mode: 'timestamp' }).notNull(),
});

// Tipos derivados automáticamente (no crees interfaces duplicadas a mano)
export type Motocicleta = typeof motocicletas.$inferSelect;
export type NuevaMotocicleta = typeof motocicletas.$inferInsert;
```

Luego re-exporta la tabla en `src/db/schema/index.ts`:

```typescript
export * from './motocicletas';
```

---

## 2. Cómo generar y aplicar migraciones

Cada vez que crees o modifiques una tabla en `src/db/schema/`:

```bash
# 1. Genera el archivo SQL en drizzle/migrations/
pnpm db:generate

# 2. Aplica la migración en tu base de datos local D1
pnpm db:migrate:local
```

Para inspeccionar visualmente tus datos locales:

```bash
pnpm db:studio
```

> **Tip para entregables universitarios (`entregables/03_BASE_DATOS/`):** Los archivos `.sql` que genera `drizzle-kit` en `drizzle/migrations/` te sirven como base exacta para construir `entregables/03_BASE_DATOS/motored360.sql`.

---

## 3. Cómo consultar la base de datos en un servicio

Crea una función helper (por ejemplo en `src/db/client.ts`) o instancia Drizzle directamente con `env.DB`:

```typescript
import { env } from 'cloudflare:workers';
import { drizzle } from 'drizzle-orm/d1';
import { eq } from 'drizzle-orm';
import * as schema from '@/db/schema';

export function getDb() {
  return drizzle(env.DB, { schema });
}

// Ejemplo: buscar motocicleta por ID (consulta parametrizada segura)
export async function obtenerMotocicletaPorId(id: string) {
  const db = getDb();
  const [moto] = await db
    .select()
    .from(schema.motocicletas)
    .where(eq(schema.motocicletas.id, id))
    .limit(1);

  return moto ?? null;
}
```

### Reglas importantes de Drizzle
- **Nunca concatenes strings en SQL** (`SELECT * FROM ... WHERE id = '${id}'`). Usa siempre operadores de Drizzle (`eq`, `and`, `gt`, `desc`).
- **Nunca uses `as any` ni aserciones `as Tipo`** para silenciar errores de TypeScript; ajusta el esquema o la consulta.
- **Integridad en ventas (RF05 y RF06):** Antes de confirmar una venta, verifica existencias (`existencias >= cantidad`) y descuenta el inventario de forma atómica (`db.batch([...])` en D1).
