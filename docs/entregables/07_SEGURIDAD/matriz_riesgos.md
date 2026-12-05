# Matriz de riesgos de seguridad (RA3) — MOTORED 360

Matriz de amenazas del módulo transversal de seguridad y su mitigación en el stack Astro 7 + Cloudflare Workers + D1 + Better Auth.

Escala: probabilidad e impacto `1` (bajo) a `5` (alto); nivel = probabilidad × impacto.

| ID | Amenaza | Prob. | Impacto | Nivel | Mitigación implementada | Evidencia |
| :--- | :--- | :---: | :---: | :---: | :--- | :--- |
| R-01 | Inyección SQL en consultas de usuarios | 2 | 5 | 10 | Drizzle ORM con consultas parametrizadas; sin SQL crudo ni concatenación. | `src/lib/services/usuarios.ts` |
| R-02 | CSRF en mutaciones autenticadas por cookie | 3 | 4 | 12 | Cookies `HttpOnly` de Better Auth, validación de `Origin` en mutaciones `/api/rest/*` y uso preferente de `Authorization: Bearer`. | `src/middleware.ts` |
| R-03 | Interceptación de credenciales o tokens (MITM) | 2 | 5 | 10 | HTTPS automático en Cloudflare Workers; tokens con expiración de 1 hora; secretos fuera del repositorio. | `src/lib/auth/jwt.ts`, `.dev.vars.example` |
| R-04 | Acceso no autorizado a endpoints | 4 | 5 | 20 | Middleware resuelve identidad y guardas RBAC exigen rol en cada endpoint protegido. | `src/lib/security/rbac.ts`, `src/middleware.ts` |
| R-05 | Escalada de privilegios mediante auto-registro | 3 | 5 | 15 | `rol` declarado con `input: false` en Better Auth; solo el administrador lo asigna. | `src/lib/auth/index.ts` |
| R-06 | Exposición de datos internos en errores | 4 | 4 | 16 | `respuestaErrorHttp` devuelve mensajes curados; nunca SQL, trazas ni nombres de bindings. | `src/lib/security/errores.ts` |
| R-07 | Robo o reutilización de tokens | 3 | 4 | 12 | JWT firmados con HS256 y `exp` de 1 hora; el middleware recarga el usuario y valida el rol actual. | `src/lib/auth/jwt.ts`, `src/middleware.ts` |
| R-08 | Fuerza bruta contra el login | 3 | 4 | 12 | El login se reenvía al handler de Better Auth, que aplica rate limit; se mapea `429`. | `src/pages/api/rest/auth.ts` |
| R-09 | Fuga de secretos en el repositorio | 2 | 5 | 10 | `.dev.vars` ignorado por Git; secretos de producción con `wrangler secret put`. | `.gitignore`, `docs/entregables/07_SEGURIDAD/autenticacion/README.md` |
| R-10 | Borrado de usuarios con historial asociado | 3 | 3 | 9 | Verificación previa de ventas y mantenimientos; respuesta `409 USUARIO_EN_USO`; FKs `restrict`. | `src/lib/services/usuarios.ts` |
| R-11 | Correos duplicados o suplantación de cuenta | 3 | 3 | 9 | Normalización a minúsculas, verificación previa y restricción única de D1. | `src/lib/services/usuarios.ts` |
| R-12 | Origen no confiable consumiendo la API | 3 | 3 | 9 | Validación de `Origin` en mutaciones REST; CORS no habilitado por defecto. | `src/middleware.ts` |

## Riesgos residuales y fases posteriores

- **Rate limit distribuido**: Better Auth aplica su rate limit en el handler de login; una protección global por IP en el edge (WAF / reglas de Cloudflare) queda para la Fase 9.
- **Auditoría de accesos**: no se registra una bitácora persistente de intentos de login o cambios de rol. Queda para la Fase 8/9.
- **Rotación de secretos**: los secretos se configuran por entorno; la rotación periódica es una tarea operativa de despliegue.
- **Autenticación SOAP**: la reutilización de las guardas RBAC en operaciones SOAP se implementará en la Fase 4.
