# Matriz de roles y permisos — MOTORED 360

Esta matriz define el control de acceso basado en roles (RBAC) del módulo transversal de seguridad. La fuente de verdad en código es `src/lib/security/rbac.ts`.

## 1. Roles

| Rol | Propósito |
| :--- | :--- |
| `administrador` | Control total del sistema: usuarios, inventario, clientes, ventas y mantenimiento. |
| `vendedor` | Consulta de catálogo, gestión de clientes y registro/consulta de ventas. |
| `tecnico` | Consulta de catálogo y registro/actualización de citas, servicios y mantenimiento. |

## 2. Matriz rol → permiso

| Permiso | `administrador` | `vendedor` | `tecnico` |
| :--- | :---: | :---: | :---: |
| `usuarios:leer` | Sí | No | No |
| `usuarios:escribir` | Sí | No | No |
| `inventario:leer` | Sí | Sí | Sí |
| `inventario:escribir` | Sí | No | No |
| `clientes:leer` | Sí | Sí | No |
| `clientes:escribir` | Sí | Sí | No |
| `ventas:leer` | Sí | Sí | No |
| `ventas:escribir` | Sí | Sí | No |
| `mantenimiento:leer` | Sí | No | Sí |
| `mantenimiento:escribir` | Sí | No | Sí |

## 3. Guardas reutilizables

Las guardas son independientes del protocolo: REST las usa para serializar JSON y SOAP podrá reutilizarlas para responder un `soap:Fault` en la Fase 4.

```ts
import { requerirRol } from '@/lib/security/rbac';

const usuario = requerirRol(locals.usuario, ['administrador']);
```

| Función | Comportamiento |
| :--- | :--- |
| `requerirAutenticacion(usuario)` | Lanza `401 NO_AUTENTICADO` si no hay usuario. |
| `requerirRol(usuario, roles)` | Lanza `401` si no hay sesión y `403 SIN_PERMISO` si el rol no está permitido. |
| `tienePermiso(rol, permiso)` | Consulta pura de la matriz para lógica de dominio. |

## 4. Endpoints protegidos en la Fase 2

| Método | Endpoint | Guarda | Roles permitidos |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/rest/auth` | Público | — |
| `GET` | `/api/rest/health` | Público | — |
| `GET` | `/api/rest/usuarios` | `requerirRol` | `administrador` |
| `POST` | `/api/rest/usuarios` | `requerirRol` | `administrador` |
| `GET` | `/api/rest/usuarios/[id]` | `requerirRol` | `administrador` |
| `PATCH` | `/api/rest/usuarios/[id]` | `requerirRol` | `administrador` |
| `DELETE` | `/api/rest/usuarios/[id]` | `requerirRol` | `administrador` |

Los endpoints de inventario, clientes, ventas y mantenimiento aplicarán esta misma matriz en las fases 3 y 4.

## 5. Reglas adicionales

- Un administrador no puede eliminar su propia cuenta (`409 OPERACION_NO_PERMITIDA`).
- Un administrador no puede quitarse su propio rol de administrador (`409 OPERACION_NO_PERMITIDA`).
- Un usuario con ventas o mantenimientos asociados no puede eliminarse (`409 USUARIO_EN_USO`).
- El campo `rol` no es aceptado en el auto-registro de Better Auth (`input: false`); solo un administrador lo asigna mediante el CRUD.
