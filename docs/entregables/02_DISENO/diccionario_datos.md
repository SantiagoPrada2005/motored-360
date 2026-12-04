# Diccionario de Datos — MOTORED 360

Fuente de verdad: `src/db/schema/`. Tipos SQLite usados por Cloudflare D1.

Convenciones:

- `integer` con modo `timestamp` almacena segundos epoch.
- `integer` con modo `boolean` almacena `0` o `1`.
- `text` con enum representa un valor restringido a nivel de TypeScript y Zod.
- `PK`: clave primaria. `FK`: clave foranea. `UK`: restriccion unica.

## Enums del dominio

| Enum | Valores |
| :--- | :--- |
| `ESTADOS_MOTOCICLETA` | `disponible`, `agotada`, `inactiva` |
| `ESTADOS_VENTA` | `pendiente`, `confirmada`, `anulada` |
| `ESTADOS_MANTENIMIENTO` | `programada`, `en_proceso`, `finalizada`, `cancelada` |
| `ROLES` | `administrador`, `vendedor`, `tecnico` |

## `user`

| Columna | Tipo | Nulo | Default | Restriccion | Descripcion |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK | Identificador del usuario. |
| `name` | text | No | — | — | Nombre completo. |
| `email` | text | No | — | UK | Correo de acceso. |
| `email_verified` | integer (boolean) | No | `false` | — | Indica si el correo fue verificado. |
| `image` | text | Si | — | — | URL de imagen de perfil. |
| `rol` | text | No | `vendedor` | Enum `ROLES` | Rol RBAC del usuario. |
| `created_at` | integer (timestamp) | No | — | — | Fecha de creacion. |
| `updated_at` | integer (timestamp) | No | — | — | Fecha de actualizacion. |

## `session`

| Columna | Tipo | Nulo | Default | Restriccion | Descripcion |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK | Identificador de la sesion. |
| `expires_at` | integer (timestamp) | No | — | — | Fecha de expiracion. |
| `token` | text | No | — | UK | Token de sesion. |
| `created_at` | integer (timestamp) | No | — | — | Fecha de creacion. |
| `updated_at` | integer (timestamp) | No | — | — | Fecha de actualizacion. |
| `ip_address` | text | Si | — | — | IP de origen. |
| `user_agent` | text | Si | — | — | Navegador o cliente. |
| `user_id` | text | No | — | FK `user.id` (cascade) | Usuario dueno de la sesion. |

## `account`

| Columna | Tipo | Nulo | Default | Restriccion | Descripcion |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK | Identificador de la cuenta. |
| `account_id` | text | No | — | Indice compuesto | Identificador de la cuenta en el proveedor. |
| `provider_id` | text | No | — | Indice compuesto | Proveedor (`credential`, OAuth, etc.). |
| `user_id` | text | No | — | FK `user.id` (cascade) | Usuario dueno de la cuenta. |
| `access_token` | text | Si | — | — | Token de acceso OAuth. |
| `refresh_token` | text | Si | — | — | Token de refresco OAuth. |
| `id_token` | text | Si | — | — | Token de identidad OIDC. |
| `access_token_expires_at` | integer (timestamp) | Si | — | — | Expiracion del access token. |
| `refresh_token_expires_at` | integer (timestamp) | Si | — | — | Expiracion del refresh token. |
| `scope` | text | Si | — | — | Permisos OAuth. |
| `password` | text | Si | — | — | Hash de contrasena para credenciales. |
| `created_at` | integer (timestamp) | No | — | — | Fecha de creacion. |
| `updated_at` | integer (timestamp) | No | — | — | Fecha de actualizacion. |

## `verification`

| Columna | Tipo | Nulo | Default | Restriccion | Descripcion |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK | Identificador del registro. |
| `identifier` | text | No | — | Indice | Identificador del proceso (correo, telefono, etc.). |
| `value` | text | No | — | — | Valor o token de verificacion. |
| `expires_at` | integer (timestamp) | No | — | — | Fecha de expiracion. |
| `created_at` | integer (timestamp) | No | — | — | Fecha de creacion. |
| `updated_at` | integer (timestamp) | No | — | — | Fecha de actualizacion. |

## `clientes`

| Columna | Tipo | Nulo | Default | Restriccion | Descripcion |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK | Identificador del cliente. |
| `nombre` | text | No | — | Indice | Nombre completo. |
| `identificacion` | text | No | — | UK | Documento de identidad unico. |
| `correo` | text | No | — | Indice | Correo electronico de contacto. |
| `telefono` | text | No | — | — | Telefono de contacto. |
| `direccion` | text | Si | — | — | Direccion fisica. |
| `creado_en` | integer (timestamp) | No | — | — | Fecha de creacion. |
| `actualizado_en` | integer (timestamp) | No | — | — | Fecha de actualizacion. |

## `motocicletas`

| Columna | Tipo | Nulo | Default | Restriccion | Descripcion |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK | Identificador de la motocicleta. |
| `marca` | text | No | — | Indice | Marca comercial. |
| `modelo` | text | No | — | Indice | Modelo comercial. |
| `cilindraje` | integer | No | — | — | Cilindraje en centimetros cubicos. |
| `anio` | integer | No | — | — | Ano del modelo. |
| `precio` | real | No | — | — | Precio de venta. |
| `existencias` | integer | No | `0` | — | Unidades disponibles. |
| `estado` | text | No | `disponible` | Enum `ESTADOS_MOTOCICLETA` | Disponibilidad comercial. |
| `creado_en` | integer (timestamp) | No | — | — | Fecha de creacion. |
| `actualizado_en` | integer (timestamp) | No | — | — | Fecha de actualizacion. |

## `ventas`

| Columna | Tipo | Nulo | Default | Restriccion | Descripcion |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK | Identificador de la venta. |
| `cliente_id` | text | No | — | FK `clientes.id` (restrict), indice | Cliente comprador. |
| `vendedor_id` | text | No | — | FK `user.id` (restrict), indice | Usuario vendedor. |
| `fecha` | integer (timestamp) | No | — | Indice | Fecha de la venta. |
| `estado` | text | No | `pendiente` | Enum `ESTADOS_VENTA`, indice | Estado de la venta. |
| `total` | real | No | — | — | Total de la venta. |
| `creado_en` | integer (timestamp) | No | — | — | Fecha de creacion del registro. |
| `actualizado_en` | integer (timestamp) | No | — | — | Fecha de actualizacion. |

## `detalle_venta`

| Columna | Tipo | Nulo | Default | Restriccion | Descripcion |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK | Identificador de la linea. |
| `venta_id` | text | No | — | FK `ventas.id` (cascade), indice | Venta a la que pertenece. |
| `motocicleta_id` | text | No | — | FK `motocicletas.id` (restrict), indice | Motocicleta vendida. |
| `cantidad` | integer | No | — | — | Unidades vendidas. |
| `precio_unitario` | real | No | — | — | Precio historico unitario. |
| `subtotal` | real | No | — | — | Resultado de cantidad por precio unitario. |

## `citas`

| Columna | Tipo | Nulo | Default | Restriccion | Descripcion |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK | Identificador de la cita. |
| `cliente_id` | text | No | — | FK `clientes.id` (restrict), indice | Cliente que agenda. |
| `motocicleta_id` | text | No | — | FK `motocicletas.id` (restrict), indice | Motocicleta atendida. |
| `tecnico_id` | text | Si | — | FK `user.id` (set null), indice | Tecnico asignado. |
| `fecha_programada` | integer (timestamp) | No | — | Indice | Fecha y hora de la cita. |
| `estado` | text | No | `programada` | Enum `ESTADOS_MANTENIMIENTO`, indice | Estado de la cita. |
| `observaciones` | text | Si | — | — | Notas de la cita. |
| `creado_en` | integer (timestamp) | No | — | — | Fecha de creacion. |
| `actualizado_en` | integer (timestamp) | No | — | — | Fecha de actualizacion. |

## `mantenimientos`

| Columna | Tipo | Nulo | Default | Restriccion | Descripcion |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | text | No | — | PK | Identificador del mantenimiento. |
| `cita_id` | text | Si | — | FK `citas.id` (set null), indice | Cita de origen, si existe. |
| `motocicleta_id` | text | No | — | FK `motocicletas.id` (restrict), indice | Motocicleta atendida. |
| `tecnico_id` | text | No | — | FK `user.id` (restrict), indice | Tecnico que realizo el servicio. |
| `servicio` | text | No | — | — | Descripcion del servicio realizado. |
| `fecha` | integer (timestamp) | No | — | Indice | Fecha de realizacion. |
| `estado` | text | No | `finalizada` | Enum `ESTADOS_MANTENIMIENTO`, indice | Estado del mantenimiento. |
| `observaciones` | text | Si | — | — | Notas del servicio. |
| `creado_en` | integer (timestamp) | No | — | — | Fecha de creacion. |
| `actualizado_en` | integer (timestamp) | No | — | — | Fecha de actualizacion. |

## Relaciones

| Origen | Destino | Cardinalidad | Regla |
| :--- | :--- | :--- | :--- |
| `user` | `session` | 1:N | `session.user_id` cascade. |
| `user` | `account` | 1:N | `account.user_id` cascade. |
| `user` | `ventas` | 1:N | `ventas.vendedor_id` restrict. |
| `user` | `citas` | 1:N | `citas.tecnico_id` set null. |
| `user` | `mantenimientos` | 1:N | `mantenimientos.tecnico_id` restrict. |
| `clientes` | `ventas` | 1:N | `ventas.cliente_id` restrict. |
| `clientes` | `citas` | 1:N | `citas.cliente_id` restrict. |
| `ventas` | `detalle_venta` | 1:N | `detalle_venta.venta_id` cascade. |
| `motocicletas` | `detalle_venta` | 1:N | `detalle_venta.motocicleta_id` restrict. |
| `motocicletas` | `citas` | 1:N | `citas.motocicleta_id` restrict. |
| `motocicletas` | `mantenimientos` | 1:N | `mantenimientos.motocicleta_id` restrict. |
| `citas` | `mantenimientos` | 1:N | `mantenimientos.cita_id` set null. |
