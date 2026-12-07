# Casos de prueba de seguridad

Detalle de los casos de la carpeta **Seguridad** de la colección Postman y su relación con la matriz de riesgos.

| ID | Amenaza (matriz) | Escenario | Petición | Validación esperada | Cubierto además por |
| :--- | :--- | :--- | :--- | :--- | :--- |
| SEG-01 | R-04 Acceso no autorizado | Petición REST privada sin `Authorization` | `GET /api/rest/usuarios` | `401`, `codigo = NO_AUTENTICADO` | `tests/seguridad/rbac.test.ts` |
| SEG-02 | R-04 / R-05 Escalada de privilegios | Vendedor intenta listar usuarios | `GET /api/rest/usuarios` con token de vendedor | `403`, `codigo = SIN_PERMISO` | `tests/seguridad/rbac.test.ts` |
| SEG-03 | R-07 Robo o reutilización de tokens | Bearer con estructura JWT falsa | `GET /api/rest/motocicletas` | `401`, `codigo = NO_AUTENTICADO` | `tests/seguridad/rbac.test.ts` |
| SEG-04 | R-12 Origen no confiable (y R-02 CSRF) | Mutación REST con `Origin` externo | `POST /api/rest/clientes` + `Origin: https://evil.example` | `403`, `codigo = ORIGEN_NO_PERMITIDO` | `src/middleware.ts` (`validarOrigen`) |
| SEG-05 | R-11 Duplicados / suplantación de identidad | Alta de cliente con identificación existente | `POST /api/rest/clientes` | `409`, `codigo = IDENTIFICACION_DUPLICADA` | `tests/dominio/clientes.test.ts` |
| SEG-06 | R-01 Inyección SQL | Filtro con `' OR 1=1 --` | `GET /api/rest/motocicletas?marca=...` | `200`, arreglo vacío | `tests/dominio/inventario.test.ts`, `tests/seguridad/entradas.test.ts` |
| SEG-07 | R-04 Acceso no autorizado | SOAP sin token | `POST /api/soap/ventas` | `500` + `NO_AUTENTICADO` | `tests/seguridad/rbac.test.ts` |
| SEG-08 | R-05 Escalada de privilegios | Técnico intenta registrar venta | `POST /api/soap/ventas` con token de técnico | `500` + `SIN_PERMISO` | `tests/seguridad/rbac.test.ts` |
| SEG-09 | — Validación de XML (no listada en la matriz) | `DOCTYPE` + `ENTITY` externo | `POST /api/soap/ventas` | `500` + `SOAP_XML_NO_PERMITIDO` | `tests/seguridad/entradas.test.ts`, `tests/soap/respuestas.test.ts` |
| SEG-10 | — Validación de contenido (no listada en la matriz) | JSON enviado a un endpoint SOAP | `POST /api/soap/ventas` con `Content-Type: application/json` | `500` + `SOAP_CONTENT_TYPE_INVALIDO` | `tests/seguridad/entradas.test.ts` |

## Resultado

- Casos automatizados: ejecutados con `pnpm test` (ver `../../09_PRUEBAS/evidencias/salida-pnpm-test.txt`).
- Casos Postman: definidos y listos para ejecución manual; el resultado esperado está codificado en los `pm.test` de cada petición.
