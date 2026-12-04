# 04. Base de Datos con Cloudflare D1 y Drizzle ORM

En MOTORED 360 usamos **Cloudflare D1** (SQLite en el edge) junto con **Drizzle ORM**.

¿Por qué Drizzle?

- Da autocompletado exacto de tablas y columnas en TypeScript.
- Todas las consultas se generan parametrizadas, lo que previene inyección SQL (RA3).
- Las tablas en `src/db/schema/` son la única fuente de verdad del modelo de datos.

---

## 1. Organización del esquema

```text
src/db/schema/
├── inventario.ts      # motocicletas
├── clientes.ts        # clientes
├── ventas.ts          # ventas + detalle_venta
├── mantenimiento.ts   # citas + mantenimientos
├── seguridad.ts       # user, session, account, verification (Better Auth)
├── relations.ts       # relaciones Drizzle entre tablas
└── index.ts           # punto de entrada y re-exportaciones
```

`drizzle.config.ts` apunta a `src/db/schema/index.ts`. `drizzle-kit` lee ese archivo y genera las migraciones en `drizzle/migrations/`.

Convenciones:

- Propiedades TypeScript en `camelCase`; columnas SQL en `snake_case`.
- IDs `text` generados por la aplicación (por ejemplo, `crypto.randomUUID()`).
- Fechas con `integer(..., { mode: 'timestamp' })` (segundos epoch, tipo `Date` en TypeScript).
- Booleanos con `integer(..., { mode: 'boolean' })`.
- Enums con `text(..., { enum: [...] })` y una tupla canónica exportada.
- Tercer parámetro de `sqliteTable` siempre como arreglo (`(table) => [...]`), nunca como objeto: la forma de objeto está deprecada en Drizzle.

---

## 2. Tablas del dominio

### 2.1 `motocicletas` (`inventario.ts`)

| Columna | Tipo | Nulo | Default | Restricción |
| :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK |
| `marca` | text | No | — | Índice |
| `modelo` | text | No | — | Índice |
| `cilindraje` | integer | No | — | — |
| `anio` | integer | No | — | — |
| `precio` | real | No | — | — |
| `existencias` | integer | No | `0` | — |
| `estado` | text | No | `disponible` | Enum `ESTADOS_MOTOCICLETA`, índice |
| `creadoEn` / `creado_en` | integer (timestamp) | No | — | — |
| `actualizadoEn` / `actualizado_en` | integer (timestamp) | No | — | — |

Enum `ESTADOS_MOTOCICLETA`: `disponible`, `agotada`, `inactiva`.

Tipos exportados: `MotocicletaSelect`, `MotocicletaInsert`, `EstadoMotocicleta`.

### 2.2 `clientes` (`clientes.ts`)

| Columna | Tipo | Nulo | Default | Restricción |
| :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK |
| `nombre` | text | No | — | Índice |
| `identificacion` | text | No | — | Único |
| `correo` | text | No | — | Índice |
| `telefono` | text | No | — | — |
| `direccion` | text | Sí | — | — |
| `creadoEn` / `creado_en` | integer (timestamp) | No | — | — |
| `actualizadoEn` / `actualizado_en` | integer (timestamp) | No | — | — |

Tipos exportados: `ClienteSelect`, `ClienteInsert`.

### 2.3 `ventas` y `detalle_venta` (`ventas.ts`)

`ventas`:

| Columna | Tipo | Nulo | Default | Restricción |
| :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK |
| `clienteId` / `cliente_id` | text | No | — | FK `clientes.id` (restrict), índice |
| `vendedorId` / `vendedor_id` | text | No | — | FK `user.id` (restrict), índice |
| `fecha` | integer (timestamp) | No | — | Índice |
| `estado` | text | No | `pendiente` | Enum `ESTADOS_VENTA`, índice |
| `total` | real | No | — | — |
| `creadoEn` / `creado_en` | integer (timestamp) | No | — | — |
| `actualizadoEn` / `actualizado_en` | integer (timestamp) | No | — | — |

Enum `ESTADOS_VENTA`: `pendiente`, `confirmada`, `anulada`.

`detalle_venta`:

| Columna | Tipo | Nulo | Default | Restricción |
| :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK |
| `ventaId` / `venta_id` | text | No | — | FK `ventas.id` (cascade), índice |
| `motocicletaId` / `motocicleta_id` | text | No | — | FK `motocicletas.id` (restrict), índice |
| `cantidad` | integer | No | — | — |
| `precioUnitario` / `precio_unitario` | real | No | — | — |
| `subtotal` | real | No | — | — |

Tipos exportados: `VentaSelect`, `VentaInsert`, `DetalleVentaSelect`, `DetalleVentaInsert`, `EstadoVenta`.

### 2.4 `citas` y `mantenimientos` (`mantenimiento.ts`)

`citas`:

| Columna | Tipo | Nulo | Default | Restricción |
| :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK |
| `clienteId` / `cliente_id` | text | No | — | FK `clientes.id` (restrict), índice |
| `motocicletaId` / `motocicleta_id` | text | No | — | FK `motocicletas.id` (restrict), índice |
| `tecnicoId` / `tecnico_id` | text | Sí | — | FK `user.id` (set null), índice |
| `fechaProgramada` / `fecha_programada` | integer (timestamp) | No | — | Índice |
| `estado` | text | No | `programada` | Enum `ESTADOS_MANTENIMIENTO`, índice |
| `observaciones` | text | Sí | — | — |
| `creadoEn` / `creado_en` | integer (timestamp) | No | — | — |
| `actualizadoEn` / `actualizado_en` | integer (timestamp) | No | — | — |

`mantenimientos`:

| Columna | Tipo | Nulo | Default | Restricción |
| :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK |
| `citaId` / `cita_id` | text | Sí | — | FK `citas.id` (set null), índice |
| `motocicletaId` / `motocicleta_id` | text | No | — | FK `motocicletas.id` (restrict), índice |
| `tecnicoId` / `tecnico_id` | text | No | — | FK `user.id` (restrict), índice |
| `servicio` | text | No | — | — |
| `fecha` | integer (timestamp) | No | — | Índice |
| `estado` | text | No | `finalizada` | Enum `ESTADOS_MANTENIMIENTO`, índice |
| `observaciones` | text | Sí | — | — |
| `creadoEn` / `creado_en` | integer (timestamp) | No | — | — |
| `actualizadoEn` / `actualizado_en` | integer (timestamp) | No | — | — |

Enum `ESTADOS_MANTENIMIENTO`: `programada`, `en_proceso`, `finalizada`, `cancelada`.

Tipos exportados: `CitaSelect`, `CitaInsert`, `MantenimientoSelect`, `MantenimientoInsert`, `EstadoMantenimiento`.

---

## 3. Tablas de seguridad y Better Auth (`seguridad.ts`)

### 3.1 `user`

| Columna | Tipo | Nulo | Default | Restricción |
| :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK |
| `name` | text | No | — | — |
| `email` | text | No | — | Único |
| `emailVerified` / `email_verified` | integer (boolean) | No | `false` | — |
| `image` | text | Sí | — | — |
| `rol` | text | No | `vendedor` | Enum `ROLES` |
| `createdAt` / `created_at` | integer (timestamp) | No | — | — |
| `updatedAt` / `updated_at` | integer (timestamp) | No | — | — |

Enum `ROLES`: `administrador`, `vendedor`, `tecnico`.

> El campo `rol` debe declararse también en la configuración de Better Auth (`user.additionalFields`) durante la Fase 2 para que el framework lo lea y escriba. El esquema de base de datos ya lo soporta.

### 3.2 `session`

| Columna | Tipo | Nulo | Default | Restricción |
| :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK |
| `expiresAt` / `expires_at` | integer (timestamp) | No | — | — |
| `token` | text | No | — | Único |
| `createdAt` / `created_at` | integer (timestamp) | No | — | — |
| `updatedAt` / `updated_at` | integer (timestamp) | No | — | — |
| `ipAddress` / `ip_address` | text | Sí | — | — |
| `userAgent` / `user_agent` | text | Sí | — | — |
| `userId` / `user_id` | text | No | — | FK `user.id` (cascade), índice |

### 3.3 `account`

| Columna | Tipo | Nulo | Default | Restricción |
| :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK |
| `accountId` / `account_id` | text | No | — | Índice compuesto |
| `providerId` / `provider_id` | text | No | — | Índice compuesto |
| `userId` / `user_id` | text | No | — | FK `user.id` (cascade), índice |
| `accessToken` / `access_token` | text | Sí | — | — |
| `refreshToken` / `refresh_token` | text | Sí | — | — |
| `idToken` / `id_token` | text | Sí | — | — |
| `accessTokenExpiresAt` / `access_token_expires_at` | integer (timestamp) | Sí | — | — |
| `refreshTokenExpiresAt` / `refresh_token_expires_at` | integer (timestamp) | Sí | — | — |
| `scope` | text | Sí | — | — |
| `password` | text | Sí | — | Hash de contraseña |
| `createdAt` / `created_at` | integer (timestamp) | No | — | — |
| `updatedAt` / `updated_at` | integer (timestamp) | No | — | — |

### 3.4 `verification`

| Columna | Tipo | Nulo | Default | Restricción |
| :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK |
| `identifier` | text | No | — | Índice |
| `value` | text | No | — | — |
| `expiresAt` / `expires_at` | integer (timestamp) | No | — | — |
| `createdAt` / `created_at` | integer (timestamp) | No | — | — |
| `updatedAt` / `updated_at` | integer (timestamp) | No | — | — |

Tipos exportados: `UserSelect`, `UserInsert`, `SessionSelect`, `SessionInsert`, `AccountSelect`, `AccountInsert`, `VerificationSelect`, `VerificationInsert`, `Rol`.

---

## 4. Relaciones

Las relaciones viven en `src/db/schema/relations.ts` para evitar imports circulares y habilitar la Relational Queries API de Drizzle (`db.query.*`).

| Origen | Destino | Cardinalidad | Regla |
| :--- | :--- | :--- | :--- |
| `user` | `session` | 1:N | cascade |
| `user` | `account` | 1:N | cascade |
| `user` | `ventas` | 1:N | restrict |
| `user` | `citas` | 1:N | set null |
| `user` | `mantenimientos` | 1:N | restrict |
| `clientes` | `ventas` | 1:N | restrict |
| `clientes` | `citas` | 1:N | restrict |
| `ventas` | `detalle_venta` | 1:N | cascade |
| `motocicletas` | `detalle_venta` | 1:N | restrict |
| `motocicletas` | `citas` | 1:N | restrict |
| `motocicletas` | `mantenimientos` | 1:N | restrict |
| `citas` | `mantenimientos` | 1:N | set null |

---

## 5. Tipos inferidos

Cada tabla exporta sus tipos derivados. No se crean interfaces paralelas.

```typescript
export type MotocicletaSelect = typeof motocicletas.$inferSelect;
export type MotocicletaInsert = typeof motocicletas.$inferInsert;
```

Los servicios y componentes deben consumir estos tipos:

```typescript
import type { MotocicletaSelect, ClienteSelect } from '@/db/schema';

interface Props {
  moto: MotocicletaSelect;
  cliente: Pick<ClienteSelect, 'id' | 'nombre' | 'correo'>;
}
```

---

## 6. Cómo generar y aplicar migraciones

Cada vez que se cree o modifique una tabla en `src/db/schema/`:

```bash
# 1. Genera el archivo SQL en drizzle/migrations/
pnpm db:generate --name nombre_de_la_migracion

# 2. Aplica la migración en la base de datos local D1
pnpm db:migrate:local
```

Verificación rápida:

```bash
pnpm exec wrangler d1 execute motored360-db --local --command "SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name;"
pnpm exec wrangler d1 execute motored360-db --local --command "PRAGMA foreign_key_check;"
```

Para inspeccionar visualmente los datos locales:

```bash
pnpm db:studio
```

> Los archivos SQL generados en `drizzle/migrations/` son la base de `docs/entregables/03_BASE_DATOS/motored360.sql`.

---

## 7. Cómo consultar la base de datos en un servicio

Crea una función helper (por ejemplo en `src/db/client.ts`) o instancia Drizzle directamente con `env.DB`:

```typescript
import { env } from 'cloudflare:workers';
import { drizzle } from 'drizzle-orm/d1';
import { eq } from 'drizzle-orm';
import * as schema from '@/db/schema';

export function getDb() {
  return drizzle(env.DB, { schema });
}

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

Con relaciones:

```typescript
const venta = await db.query.ventas.findFirst({
  where: eq(schema.ventas.id, ventaId),
  with: {
    cliente: true,
    vendedor: true,
    detalles: {
      with: { motocicleta: true },
    },
  },
});
```

Reglas importantes:

- Nunca concatenes strings en SQL. Usa operadores de Drizzle (`eq`, `and`, `gt`, `desc`).
- Nunca uses `as any` ni aserciones `as Tipo` para silenciar errores.
- Verifica la nulabilidad de `findFirst()` antes de acceder a propiedades.

---

## 8. Integridad en ventas

Antes de confirmar una venta:

1. Verificar que el cliente exista.
2. Verificar que la motocicleta esté `disponible` y que `existencias >= cantidad`.
3. Registrar la venta y su detalle.
4. Descontar existencias de forma atómica con `db.batch([...])`.
5. Si el stock llega a cero, actualizar `estado` a `agotada`.
6. Si un paso falla, no dejar la venta confirmada ni el stock descontado.

La tabla `detalle_venta` conserva el `precioUnitario` histórico para que el total no cambie si el precio del catálogo se actualiza después.
