# Autenticación y sesiones — MOTORED 360

Este documento describe la implementación del módulo transversal de seguridad (Fase 2): autenticación con **Better Auth**, sesiones por cookie, emisión de **JWT Bearer** para clientes externos y resolución de identidad en el middleware.

## 1. Componentes

| Archivo | Responsabilidad |
| :--- | :--- |
| `src/lib/auth/index.ts` | Configuración de Better Auth sobre Cloudflare D1 + Drizzle, email/password y plugin `bearer`. |
| `src/lib/auth/jwt.ts` | Firma y verificación JWT HS256 con `JWT_SECRET` usando los helpers de `better-auth/crypto`. |
| `src/lib/auth/session.ts` | Tipo `UsuarioSesion` derivado de Drizzle y validación del rol. |
| `src/pages/api/auth/[...all].ts` | Handler HTTP de Better Auth (`/api/auth/*`). |
| `src/pages/api/rest/auth.ts` | Login para clientes externos: valida credenciales y devuelve un JWT Bearer. |
| `src/middleware.ts` | Resuelve la identidad de cada petición y puebla `Astro.locals.usuario`. |
| `src/lib/security/rbac.ts` | Matriz rol → permisos y guardas `requerirRol()`. |

## 2. Variables de entorno

| Variable | Uso | Dónde se configura |
| :--- | :--- | :--- |
| `BETTER_AUTH_SECRET` | Firma de sesiones y cookies de Better Auth. | `.dev.vars` local / `wrangler secret put` en Cloudflare. |
| `BETTER_AUTH_URL` | URL pública base de la aplicación. Debe coincidir con el origen real. | `wrangler.jsonc` (`vars`) y `.dev.vars` local. |
| `JWT_SECRET` | Firma y verificación de los JWT HS256 de la API externa. | `.dev.vars` local / `wrangler secret put` en Cloudflare. |

`BETTER_AUTH_SECRET` y `JWT_SECRET` deben ser cadenas aleatorias de al menos 32 caracteres. Nunca se commitean: `.dev.vars` está en `.gitignore`.

## 3. Flujos de autenticación

### 3.1 Aplicación web (cookie de sesión)

La web usa las rutas nativas de Better Auth:

| Método | Ruta | Uso |
| :--- | :--- | :--- |
| `POST` | `/api/auth/sign-up/email` | Registro de usuario. |
| `POST` | `/api/auth/sign-in/email` | Inicio de sesión; establece cookie `HttpOnly`. |
| `POST` | `/api/auth/sign-out` | Cierre de sesión. |
| `GET` | `/api/auth/get-session` | Consulta de la sesión activa. |

El middleware resuelve estas cookies con `auth.api.getSession()` y expone el usuario en `locals.usuario`.

### 3.2 Cliente externo (JWT Bearer)

1. El cliente envía `POST /api/rest/auth` con `{ "email": "...", "password": "..." }`.
2. El endpoint reenvía la solicitud al handler interno de Better Auth para conservar validación, rate limit y registro de sesión.
3. Si las credenciales son válidas, se emite un JWT HS256 con duración de **1 hora** y se devuelve:

```json
{
  "ok": true,
  "token": "<jwt>",
  "tipo": "Bearer",
  "expiraEn": 3600,
  "usuario": {
    "id": "usr_123",
    "name": "Ana Pérez",
    "email": "ana@motored360.local",
    "rol": "administrador"
  }
}
```

4. El cliente usa el token en cada petición:

```http
Authorization: Bearer <jwt>
```

El JWT contiene `sub`, `email`, `nombre` y `rol`. El middleware **recarga el usuario por `sub`** en D1 en cada petición, de modo que un cambio de rol se refleja de inmediato y un usuario eliminado deja de autenticar.

## 4. Resolución en el middleware

`src/middleware.ts` aplica este orden:

1. Inicializa `locals.usuario = null`.
2. Omite activos estáticos y `/api/auth/*`.
3. Valida el header `Origin` en mutaciones bajo `/api/rest/*` cuando está presente; si no coincide con el origen de la petición, responde `403`.
4. Si llega `Authorization: Bearer` con formato JWT (tres segmentos), verifica la firma, carga el usuario por `sub` y puebla `locals.usuario`.
5. En caso contrario, resuelve la sesión con Better Auth; esto cubre cookies y el token de sesión aceptado por el plugin `bearer`.
6. Ante cualquier token inválido o ausente, deja `locals.usuario = null`. Las guardas RBAC deciden si la operación requiere `401` o `403`.

El middleware no bloquea páginas públicas ni `/api/rest/health`: solo resuelve identidad.

## 5. Bootstrap del primer administrador

Better Auth no permite que un usuario se asigne un rol por sí mismo (`rol` tiene `input: false`). Para crear el primer administrador:

1. Registrar el usuario:

```bash
curl -X POST http://localhost:4321/api/auth/sign-up/email \
  -H "Content-Type: application/json" \
  -d '{"name":"Administrador","email":"admin@motored360.local","password":"Cambiar123!"}'
```

2. Promoverlo en D1 local:

```bash
pnpm exec wrangler d1 execute motored360-db --local \
  --command "UPDATE user SET rol = 'administrador' WHERE email = 'admin@motored360.local';"
```

3. En Cloudflare, repetir con `--remote` y el mismo comando.

A partir de ahí, el administrador puede crear los demás usuarios con `POST /api/rest/usuarios`.

## 6. Ejemplos de uso

### 6.1 Login externo

```bash
curl -X POST http://localhost:4321/api/rest/auth \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@motored360.local","password":"Cambiar123!"}'
```

### 6.2 Listar usuarios (solo administrador)

```bash
curl http://localhost:4321/api/rest/usuarios \
  -H "Authorization: Bearer <jwt>"
```

### 6.3 Crear un usuario

```bash
curl -X POST http://localhost:4321/api/rest/usuarios \
  -H "Authorization: Bearer <jwt>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Vendedor Uno",
    "email": "vendedor1@motored360.local",
    "password": "Vendedor123!",
    "rol": "vendedor"
  }'
```

### 6.4 Actualizar un usuario

```bash
curl -X PATCH http://localhost:4321/api/rest/usuarios/<id> \
  -H "Authorization: Bearer <jwt>" \
  -H "Content-Type: application/json" \
  -d '{"rol":"tecnico"}'
```

### 6.5 Eliminar un usuario

```bash
curl -X DELETE http://localhost:4321/api/rest/usuarios/<id> \
  -H "Authorization: Bearer <jwt>"
```

## 7. Códigos de error de seguridad

| Código HTTP | Cuándo se devuelve |
| :--- | :--- |
| `400` | Cuerpo inválido según Zod v4. |
| `401` | Sin sesión, JWT inválido o credenciales incorrectas. |
| `403` | Rol sin permiso u origen no permitido. |
| `404` | Usuario inexistente. |
| `409` | Correo duplicado, usuario en uso, autoeliminación o autodegradación. |
| `429` | Rate limit de Better Auth en el login. |
| `500` | Error controlado; nunca expone SQL, trazas ni secretos. |

Los mensajes están en español y no revelan si un correo existe o si el fallo fue de contraseña.

## 8. Notas de despliegue

- En producción, `BETTER_AUTH_URL` debe ser la URL pública real (por ejemplo, `https://motored360.example.com`), no `http://localhost:4321`.
- Configurar los secretos con `pnpm exec wrangler secret put BETTER_AUTH_SECRET` y `pnpm exec wrangler secret put JWT_SECRET`.
- La matriz de permisos está en [`../autorizacion/matriz_roles.md`](../autorizacion/matriz_roles.md).
- La matriz de riesgos está en [`../matriz_riesgos.md`](../matriz_riesgos.md).
