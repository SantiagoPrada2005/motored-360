# Diagrama de secuencia: login

> Borrador general. Ajustar a `src/lib/auth` y al middleware reales.

```mermaid
sequenceDiagram
  participant C as Cliente
  participant A as /api/rest/auth
  participant S as Servicio de auth
  participant D as Base de datos
  participant R as Ruta protegida
  C->>A: POST credenciales
  A->>S: validar credenciales
  S->>D: buscar usuario
  D-->>S: usuario
  S-->>A: token / sesion
  A-->>C: 200 + token
  C->>R: peticion con credencial
  R->>R: middleware + RBAC por rol
  R-->>C: 200 o 401/403
```
