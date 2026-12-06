# Entregable 04 · API REST (JSON) — MOTORED 360

Esta carpeta documenta los servicios **REST (JSON)** de MOTORED 360 implementados en la **Fase 3**: inventario de motocicletas y gestión de clientes.

## 1. Contenido del entregable

| Elemento | Ubicación | Descripción |
| :--- | :--- | :--- |
| Código de endpoints | `src/pages/api/rest/` | Rutas REST de inventario, clientes y seguridad. |
| Lógica de negocio | `src/lib/services/` | Servicios de dominio (`inventario.ts`, `clientes.ts`, `usuarios.ts`). |
| Documentación de endpoints | [`documentacion/README.md`](./documentacion/README.md) | Contratos, roles, filtros, ejemplos y códigos HTTP. |
| Carpeta de código fuente | `codigo_fuente/` | Reservada para copias o anexos del código si el docente lo exige. |

## 2. Módulos REST entregados

| Módulo | Recurso | Protocolo | Requisito |
| :--- | :--- | :--- | :--- |
| Gestión de motocicletas | `/api/rest/motocicletas` | REST · JSON | RF01 / RF03 |
| Gestión de clientes | `/api/rest/clientes` | REST · JSON | RF02 |

Ambos módulos siguen la arquitectura por capas del proyecto:

1. **Endpoint** (`src/pages/api/rest/...`): valida con Zod v4, autoriza con RBAC y serializa la respuesta.
2. **Servicio de dominio** (`src/lib/services/...`): aplica reglas de negocio y traduce errores a `ErrorHttp`.
3. **Persistencia** (`src/db/`): Drizzle ORM sobre Cloudflare D1 con consultas parametrizadas.

## 3. Autenticación

Todas las rutas de inventario y clientes requieren un **JWT Bearer** obtenido en `POST /api/rest/auth`:

```http
Authorization: Bearer <token>
```

- Sin token o con token inválido: `401 NO_AUTENTICADO`.
- Token válido con rol no autorizado: `403 SIN_PERMISO`.

## 4. Roles por módulo

| Módulo | Lectura | Escritura (`POST`, `PUT`, `PATCH`, `DELETE`) |
| :--- | :--- | :--- |
| Inventario | `administrador`, `vendedor`, `tecnico` | `administrador` |
| Clientes | `administrador`, `vendedor` | `administrador`, `vendedor` |

La fuente de verdad de la matriz rol → permiso es `src/lib/security/rbac.ts` y se documenta en [`07_SEGURIDAD/autorizacion/matriz_roles.md`](../07_SEGURIDAD/autorizacion/matriz_roles.md).

## 5. Enlaces relacionados

- Reglas de servicios web: [`.agents/rules/web-services-governance.md`](../../../.agents/rules/web-services-governance.md)
- Convenciones REST/SOAP y Zod v4: [`docs/05-servicios-rest-soap-y-zod.md`](../../05-servicios-rest-soap-y-zod.md)
- Base de datos y Drizzle: [`docs/04-base-de-datos-drizzle-d1.md`](../../04-base-de-datos-drizzle-d1.md)
- Seguridad y autenticación: [`07_SEGURIDAD/autenticacion/README.md`](../07_SEGURIDAD/autenticacion/README.md)
