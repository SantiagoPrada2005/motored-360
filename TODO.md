# TODO — MOTORED 360

> Backlog vivo del proyecto. Marca `[x]` al terminar y agrega `@responsable` a cada tarea tomada.
> Estado auditado contra el repositorio el **2026-12-02** (commit `733c47c`).

**Leyenda:** `[x]` hecho · `[~]` parcial · `[ ]` pendiente · 🔒 bloquea a otras tareas

## Definición de "hecho" (aplica a TODA tarea)

- [ ] `pnpm check` → `0 errors, 0 warnings, 0 hints`
- [ ] `pnpm build` limpio
- [ ] Capas respetadas: endpoint (valida + autoriza + serializa) → `src/lib/services/` (negocio) → Drizzle
- [ ] Entrada validada con Zod v4 (REST) o parser XML + `soap:Fault` (SOAP)
- [ ] Protegido por rol y sin filtrar errores internos (RA3)
- [ ] Evidencia agregada al entregable correspondiente (`docs/entregables/`)

---

## Fase 0 · Fundaciones ✅ (parcial)

- [x] Proyecto Astro 7 + Cloudflare Workers + React 19 + Tailwind v4
- [x] Bindings declarados en `wrangler.jsonc` (`DB`, `SESSION`, `BUCKET_MULTIMEDIA`)
- [x] Scripts `db:*` y `deploy` en `package.json`
- [x] Layout base, componentes UI Tier 1 (`Button`, `Card`, `Badge`, `Navbar`) y demo de inicio
- [x] `GET /api/rest/health`
- [x] Documentación del equipo (`docs/01..06`) y reglas `.agents/rules/`
- [ ] Crear `.dev.vars.example` (`BETTER_AUTH_SECRET`, etc.) y verificar `.gitignore`
- [ ] Utilidades centralizadas: respuesta JSON de error estándar (`src/lib/http/`) y helper de `soap:Fault`

## Fase 1 · Modelo de datos 🔒

> Bloquea todo lo demás. Fuente única de verdad: `src/db/schema/`.

- [ ] Diseñar el MER (motocicletas, marcas/modelos, clientes, ventas, detalle_venta, mantenimientos, citas, usuarios/roles) → `02_DISENO/modelo_entidad_relacion.png`
- [ ] `src/db/schema/inventario.ts` (marca, modelo, cilindraje, año, precio, stock, estado)
- [ ] `src/db/schema/clientes.ts` (identificación única, contacto)
- [ ] `src/db/schema/ventas.ts` (venta + detalle, FK a cliente/moto/vendedor)
- [ ] `src/db/schema/mantenimiento.ts` (citas, servicios, estado, observaciones, técnico)
- [ ] Tablas de Better Auth (user, session, account, verification) + campo `rol`
- [ ] Exportar todo en `src/db/schema/index.ts` y tipos `$inferSelect` / `$inferInsert`
- [ ] `pnpm db:generate` + `pnpm db:migrate:local`
- [ ] Seed de datos de prueba → `03_BASE_DATOS/datos_prueba.sql`
- [ ] Exportar DDL → `03_BASE_DATOS/motored360.sql`
- [ ] Diccionario de datos → `02_DISENO/diccionario_datos.pdf`

## Fase 2 · Seguridad y administración (transversal) 🔒

- [ ] Configurar Better Auth en `src/lib/auth/` (D1 + Drizzle adapter, plugin JWT/bearer)
- [ ] Montar handler `src/pages/api/auth/[...all].ts`
- [ ] Middleware (`src/middleware.ts`): resolver sesión/JWT y exponer `locals.usuario`
- [ ] `src/lib/security/rbac.ts`: matriz rol → permisos y guardas `requerirRol()` reutilizables en REST y SOAP
- [ ] CRUD de usuarios (solo `administrador`) → `/api/rest/usuarios`
- [ ] Endpoint `/api/rest/auth` (login → token Bearer) para el cliente externo
- [ ] Matriz de roles → `07_SEGURIDAD/autorizacion/`
- [ ] Matriz de riesgos → `07_SEGURIDAD/matriz_riesgos.xlsx`

## Fase 3 · Servicios REST (JSON)

### Inventario — `/api/rest/motocicletas`
- [ ] Esquemas Zod (crear / actualizar / filtros)
- [ ] `src/lib/services/inventario.ts` (listar con filtros, obtener, crear, actualizar, eliminar, `descontarStock`)
- [ ] Endpoints `GET`, `POST`, `GET /[id]`, `PUT/PATCH /[id]`, `DELETE /[id]` con códigos 200/201/400/401/403/404/409
- [ ] Roles: lectura (todos), escritura (`administrador`)
- [ ] (Opcional) Imagen de moto en R2 (`BUCKET_MULTIMEDIA`)

### Clientes — `/api/rest/clientes`
- [ ] Esquemas Zod (`z.email()`, identificación única)
- [ ] `src/lib/services/clientes.ts` (CRUD + historial de compras)
- [ ] Endpoints CRUD + `GET /[id]/compras`
- [ ] Roles: `administrador`, `vendedor`

- [ ] Documentación REST (endpoints, ejemplos, códigos) → `04_API_REST/documentacion/` + `README.md`

## Fase 4 · Servicios SOAP (XML + WSDL)

- [ ] `src/lib/soap/`: parser de `soap:Envelope`, serializador de respuesta y `soap:Fault`
- [ ] Autenticación en SOAP (header `Authorization: Bearer` o `wsse:Security`) usando la misma guarda RBAC

### Ventas — `/api/soap/ventas`
- [ ] Contrato `ventas.wsdl` servido en `GET ?wsdl`
- [ ] Operaciones: `RegistrarVenta`, `ConsultarVenta`, `ListarVentasPorCliente`, `AnularVenta`
- [ ] Reglas: validar cliente + existencias, descontar inventario en **transacción/batch D1**
- [ ] Roles: `vendedor`, `administrador`

### Mantenimiento y posventa — `/api/soap/mantenimiento`
- [ ] Contrato `mantenimiento.wsdl` servido en `GET ?wsdl`
- [ ] Operaciones: `AgendarCita`, `RegistrarServicio`, `ActualizarEstado`, `ConsultarHistorial`
- [ ] Roles: `tecnico`, `administrador`

- [ ] WSDL + ejemplos de request/response → `05_API_SOAP/servicio.wsdl`, `ejemplos_xml/`, `README.md`

## Fase 5 · Integración (patrones)

- [ ] **Fachada** (`src/lib/integration/fachada-ventas.ts`): punto único que coordina clientes + inventario + ventas
- [ ] **Adaptador** SOAP ↔ servicios de dominio (XML → objetos tipados → XML)
- [ ] **Orquestador** del flujo de venta (validar → reservar stock → registrar → confirmar / compensar)
- [ ] Diagramas de secuencia (venta, mantenimiento, login) → `02_DISENO/diagramas_secuencia/` y `08_INTEGRACION/diagramas/`
- [ ] Documentar cada patrón → `08_INTEGRACION/patron_fachada/`, `patron_adaptador/`, `orquestacion/`

## Fase 6 · Interfaz web (Astro + islas React)

- [ ] Login y layout autenticado por rol
- [ ] Pantallas: inventario, clientes, ventas, mantenimiento, usuarios (páginas < 150 LOC, componentes Tier 2 en `src/components/motored/`)
- [ ] Astro Actions que reutilicen `src/lib/services/`

## Fase 7 · Cliente interoperable (otro lenguaje)

- [ ] Elegir lenguaje (sugerido: Python con `requests` + `zeep`)
- [ ] Login → token Bearer
- [ ] Consumir REST (motocicletas, clientes)
- [ ] Consumir SOAP (registrar venta, agendar cita) desde el WSDL
- [ ] Código → `06_APLICACION_CLIENTE/codigo_fuente/`, configuración y `README.md`

## Fase 8 · Pruebas y evidencias

- [ ] Tests de servicios de dominio en `tests/` (stock, venta, RBAC)
- [ ] Colección Postman (REST + SOAP, con casos 401/403/409) → `09_PRUEBAS/coleccion_postman.json`
- [ ] Pruebas SOAP (SoapUI o Postman) → `09_PRUEBAS/pruebas_soap/`
- [ ] Pruebas de seguridad (sin token, rol incorrecto, inyección) → `07_SEGURIDAD/evidencias_pruebas/`
- [ ] Matriz de pruebas → `09_PRUEBAS/matriz_pruebas.xlsx` + capturas en `evidencias/`

## Fase 9 · Análisis, despliegue y cierre

- [ ] Planteamiento del problema, requerimientos y casos de uso → `01_ANALISIS/`
- [ ] Diagrama de arquitectura SOA → `01_ANALISIS/arquitectura_SOA.png`
- [ ] Contratos de servicios → `02_DISENO/contratos_servicios/`
- [ ] Migraciones remotas (`pnpm db:migrate:remote`) + secretos en Cloudflare + `pnpm deploy`
- [ ] Actualizar `estado` de módulos en `/api/rest/health`
- [ ] Bitácora, actas, autoevaluación y coevaluación → `10_BITACORA/`

---

## Orden recomendado

```
Fase 1 (schema) → Fase 2 (auth/RBAC) → Fase 3 (REST) → Fase 4 (SOAP) → Fase 5 (integración)
                                              ↘ Fase 6 (UI) y Fase 7 (cliente) en paralelo
Fase 8 (pruebas) acompaña cada fase · Fases 0/9 (documentación) en paralelo desde el inicio
```
