# 06. Seguridad, Estándares y Checklist de Calidad

Esta guía cubre tanto los requisitos de seguridad del sílabo (**RA3**) como las verificaciones técnicas obligatorias del stack.

---

## 1. Autenticación y Autorización (Módulo 5)

El sistema debe soportar autenticación mediante **JWT u OAuth2 / Better Auth** y control de acceso basado en roles (**RBAC**).

### Roles base sugeridos
| Rol | Permisos principales |
| :--- | :--- |
| `administrador` | Control total: usuarios, roles, catálogo de motos, clientes, ventas y mantenimiento. |
| `vendedor` | Consultar catálogo, gestionar clientes y registrar/consultar ventas. |
| `tecnico` | Consultar motocicletas, registrar citas, servicios y actualizar estado de mantenimiento. |

### Reglas de protección
- Todos los endpoints privados (tanto **REST** como **SOAP**) deben validar el token/sesión antes de ejecutar lógica de negocio.
- Si no hay credencial válida → responder `401 Unauthorized` (o `soap:Fault` con código `Client.Unauthorized`).
- Si el rol no tiene permiso → responder `403 Forbidden` (o `soap:Fault` con código `Client.Forbidden`).

### Implementación y entregables
- Flujo de autenticación, JWT Bearer y bootstrap del administrador: [`07_SEGURIDAD/autenticacion/README.md`](./entregables/07_SEGURIDAD/autenticacion/README.md).
- Matriz de roles y permisos: [`07_SEGURIDAD/autorizacion/matriz_roles.md`](./entregables/07_SEGURIDAD/autorizacion/matriz_roles.md).
- Matriz de riesgos RA3: [`07_SEGURIDAD/matriz_riesgos.md`](./entregables/07_SEGURIDAD/matriz_riesgos.md).

---

## 2. Prevención de vulnerabilidades (Matriz RA3)

| Amenaza | Cómo la prevenimos en este stack |
| :--- | :--- |
| **Inyección SQL** | Consultas 100% parametrizadas con **Drizzle ORM** + validación previa con **Zod v4**. |
| **CSRF** | Cookies `HttpOnly`, `SameSite=Lax/Strict`, verificación de origen en `middleware.ts` y uso de `Authorization: Bearer <token>` en clientes API. |
| **MITM** | HTTPS automático en Cloudflare Workers al desplegar (y documentar la limitación de HTTP en `localhost` para pruebas locales). |
| **Acceso no autorizado** | Middleware centralizado + guardias de rol en `src/lib/security/`. |
| **Exposición de datos** | Capturar excepciones en bloques `try/catch` y devolver mensajes genéricos al cliente; nunca filtrar errores internos de SQL, stack traces ni secretos. |

---

## 3. Estándares de código del equipo

Para mantener el proyecto limpio y fácil de evaluar:

1. **TypeScript estricto**: prohibido usar `any`. Usa tipos inferidos de Drizzle (`$inferSelect`) y Zod (`z.infer<typeof schema>`).
2. **Sin código obsoleto (`@deprecated`)**: usa siempre las APIs actuales de Astro 7, React 19 y Zod v4 (`z.email()`, `z.treeifyError()`).
3. **Sin archivos "cajón de sastre"**: evita crear archivos genéricos como `utils.ts` o `helpers.ts`; organiza por dominio en `src/lib/{auth,services,soap,integration,security}/`.
4. **Páginas delgadas**: mantén los archivos en `src/pages/` cortos (< 150 líneas) delegando la UI a `src/components/` y la lógica a `src/lib/services/`.
5. **Bindings modernos**: usa siempre `import { env } from 'cloudflare:workers'`.

---

## 4. Checklist obligatorio antes de hacer Pull Request

Antes de subir tus cambios a GitHub, verifica cada punto:

- [ ] Ejecuté `pnpm check` y obtuve **0 errors, 0 warnings, 0 hints**.
- [ ] Ejecuté `pnpm build` y la compilación finalizó sin errores.
- [ ] No dejé claves, tokens ni archivos `.dev.vars` en el commit.
- [ ] Si modifiqué tablas en `src/db/schema/`, generé la migración con `pnpm db:generate`.
- [ ] Probé mi endpoint en Postman / SoapUI (o navegador) tanto con casos válidos como con errores esperados (`400`, `401`, `403`, `404`).
