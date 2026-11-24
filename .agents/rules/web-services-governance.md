# Rule: Web Services, Security (RA3) & Integration Patterns Governance

**Código:** RUL-MTR-002  
**Proyecto:** MOTORED 360 — Servicios Web (INTEP · Semestre 6)  
**Ámbito:** Endpoints `src/pages/api/rest/**`, `src/pages/api/soap/**`, `src/lib/services/**`, `src/lib/integration/**` y `src/lib/security/**`.

---

## 1. Separación de Capas (SOA)

- **Endpoints (`src/pages/api/rest/` y `src/pages/api/soap/`)**: solo validan la petición (HTTP, Zod v4 o XML), verifican autenticación/autorización y serializan la respuesta (JSON o sobre SOAP XML).
- **Integración (`src/lib/integration/`)**: aloja los patrones **Fachada**, **Adaptador** (SOAP ↔ REST), **Mediador** y el **Orquestador** del flujo de venta.
- **Servicios de negocio (`src/lib/services/`)**: lógica pura de dominio reutilizable tanto desde REST como desde SOAP y desde Astro Actions.
- **Persistencia (`src/db/schema/`)**: exclusivamente Drizzle ORM sobre Cloudflare D1 con consultas parametrizadas.

---

## 2. Estándares REST (`src/pages/api/rest/`)

- Usar URIs orientadas a recursos en plural (`/api/rest/motocicletas`, `/api/rest/clientes`, `/api/rest/auth`).
- Usar métodos HTTP semánticos (`GET`, `POST`, `PUT`/`PATCH`, `DELETE`) y códigos de estado estándar (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`).
- Validar todos los cuerpos y parámetros con **Zod v4** (`z.email()`, `z.treeifyError()`).

---

## 3. Estándares SOAP y WSDL (`src/pages/api/soap/`)

- Exponer el contrato WSDL en `GET /api/soap/<servicio>?wsdl` con `Content-Type: application/xml; charset=utf-8`.
- Procesar peticiones `POST` con sobres `<soap:Envelope>` / `<soap:Body>` válidos y devolver siempre respuestas XML bien formadas.
- Ante errores de validación, autenticación o negocio, devolver un `<soap:Fault>` estructurado sin filtrar errores internos del servidor.

---

## 4. Seguridad Obligatoria (RA3)

- **Autenticación y RBAC:** proteger endpoints REST y operaciones SOAP según roles (`administrador`, `vendedor`, `tecnico`).
- **Anti-Inyección SQL:** prohibido concatenar SQL; usar exclusivamente consultas parametrizadas de Drizzle ORM.
- **Anti-CSRF y Secretos:** nunca commitear `.dev.vars` ni secretos; validar origen en operaciones con cookies y usar `Authorization: Bearer <token>` en APIs.
- **Manejo controlado de errores (RF13):** nunca exponer trazas de pila, consultas SQL ni detalles de infraestructura en respuestas HTTP/XML.
