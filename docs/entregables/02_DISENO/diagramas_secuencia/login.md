# Diagrama de secuencia: login

```mermaid
sequenceDiagram
  participant C as Cliente
  participant A as POST /api/rest/auth
  participant B as Better Auth (/api/auth/sign-in/email)
  participant J as auth/jwt
  C->>A: email + password (JSON)
  A->>A: validar con Zod
  alt datos invalidos
    A-->>C: 400 Datos invalidos
  else datos validos
    A->>B: sign-in/email
    alt demasiados intentos
      A-->>C: 429 DEMASIADOS_INTENTOS
    else credenciales incorrectas
      A-->>C: 401 CREDENCIALES_INVALIDAS
    else login correcto
      B-->>A: user (id, name, email, rol)
      A->>A: construirUsuarioSesion (valida el rol)
      alt rol no valido
        A-->>C: 401 ROL_INVALIDO
      else rol valido
        A->>J: firmarToken(usuario)
        J-->>A: token JWT
        A-->>C: 200 token, tipo Bearer, expiraEn, usuario
      end
    end
  end
```

## Peticion autenticada (middleware)

```mermaid
sequenceDiagram
  participant C as Cliente
  participant M as middleware.ts
  participant J as auth/jwt
  participant D as Base de datos (user)
  participant R as Ruta (REST o SOAP)
  C->>M: peticion con Authorization: Bearer token
  M->>M: validar origen (solo /api/rest con POST, PUT, PATCH, DELETE)
  alt origen distinto
    M-->>C: 403 ORIGEN_NO_PERMITIDO
  else origen valido
    M->>J: verificarToken(token)
    J-->>M: payload (sub)
    M->>D: buscar usuario por id
    D-->>M: id, name, email, rol
    M->>M: locals.usuario = usuario
    M->>R: next()
    R->>R: verificar rol permitido para la operacion
    alt sin sesion
      R-->>C: 401
    else rol no permitido
      R-->>C: 403
    else autorizado
      R-->>C: 200 respuesta
    end
  end
```

Si no hay Bearer, el middleware intenta la sesion por cookie (Better Auth). Si no hay credenciales o fallan, `locals.usuario` queda en `null` y la ruta responde 401.
