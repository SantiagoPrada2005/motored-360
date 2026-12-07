# Evidencias de pruebas de seguridad (RA3)

Pruebas de autenticación, autorización, validación de origen y resistencia a inyección/XXE del módulo transversal de seguridad.

## Método

- Herramienta: **Postman**, mediante la carpeta **Seguridad** de [`../../09_PRUEBAS/coleccion_postman.json`](../../09_PRUEBAS/coleccion_postman.json).
- Evidencia: colección ejecutable + tabla de casos + respuestas esperadas en `respuestas_esperadas/`.
- Por decisión del equipo **no se levantó el servidor** para esta fase y **no se generaron capturas**. Los archivos de `respuestas_esperadas/` son el resultado esperado derivado del código (`respuestaErrorHttp`, `respuestaFault`, `rbac.ts` y `xml.ts`).

## Cómo reproducir

1. Migrar y sembrar la base local (ver `docs/entregables/09_PRUEBAS/pruebas_soap/README.md`).
2. Configurar `.dev.vars` y ejecutar `pnpm dev`.
3. Importar la colección Postman y ejecutar primero **REST · Autenticación**.
4. Ejecutar la carpeta **Seguridad** (y repetir las carpetas SOAP si se desea validar el Fault).

## Casos

| ID | Caso | Endpoint | Resultado esperado | Respuesta de referencia |
| :--- | :--- | :--- | :--- | :--- |
| SEG-01 | REST sin token | `GET /api/rest/usuarios` | `401` + `NO_AUTENTICADO` | `respuestas_esperadas/rest-401-sin-token.json` |
| SEG-02 | REST con rol incorrecto (vendedor) | `GET /api/rest/usuarios` | `403` + `SIN_PERMISO` | `respuestas_esperadas/rest-403-rol-incorrecto.json` |
| SEG-03 | REST con Bearer inválido | `GET /api/rest/motocicletas` | `401` + `NO_AUTENTICADO` | `respuestas_esperadas/rest-401-sin-token.json` |
| SEG-04 | REST con `Origin` ajeno | `POST /api/rest/clientes` | `403` + `ORIGEN_NO_PERMITIDO` | — |
| SEG-05 | Identificación duplicada | `POST /api/rest/clientes` | `409` + `IDENTIFICACION_DUPLICADA` | `respuestas_esperadas/rest-409-identificacion-duplicada.json` |
| SEG-06 | Inyección SQL en filtro | `GET /api/rest/motocicletas?marca=' OR 1=1 --` | `200` con arreglo vacío (no filtra todo) | — |
| SEG-07 | SOAP sin token | `POST /api/soap/ventas` | `500` + Fault `NO_AUTENTICADO` | `respuestas_esperadas/soap-401-sin-token.xml` |
| SEG-08 | SOAP con rol incorrecto (técnico) | `POST /api/soap/ventas` | `500` + Fault `SIN_PERMISO` | `respuestas_esperadas/soap-403-sin-permiso.xml` |
| SEG-09 | SOAP con XXE | `POST /api/soap/ventas` | `500` + Fault `SOAP_XML_NO_PERMITIDO` | `respuestas_esperadas/soap-xxe.xml` |
| SEG-10 | SOAP con `Content-Type` inválido | `POST /api/soap/ventas` | `500` + Fault `SOAP_CONTENT_TYPE_INVALIDO` | — |

## Notas

- Los Fault SOAP usan **HTTP 500** por diseño del contrato; el estado lógico (`401`, `403`, `409`, `400`) se lee en `<m:estadoHttp>`.
- Las pruebas automatizadas de RBAC e inyección/XXE están en `tests/seguridad/` y se ejecutan con `pnpm test`; esa salida es la evidencia ejecutada de esta carpeta.
