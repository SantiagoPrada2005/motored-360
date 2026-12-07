# Pruebas SOAP — MOTORED 360

Pruebas de los servicios SOAP de **ventas** y **mantenimiento** con **Postman** (herramienta elegida por el equipo). Los sobres XML crudos se conservan en `solicitudes/` para poder copiarlos a Postman, a `curl` o a cualquier cliente SOAP sin reconstruirlos a mano.

## 1. Requisitos

1. Dependencias instaladas con `pnpm install`.
2. Base D1 local migrada y sembrada:

   ```bash
   pnpm db:migrate:local
   pnpm exec wrangler d1 execute motored360-db --local --file=docs/entregables/03_BASE_DATOS/datos_prueba.sql
   ```

3. Variables locales en `.dev.vars` (copiar de `.dev.vars.example`):

   ```dotenv
   BETTER_AUTH_SECRET="<secreto-local-de-32-caracteres>"
   BETTER_AUTH_URL="http://localhost:4321"
   JWT_SECRET="<secreto-jwt-local-de-32-caracteres>"
   ```

4. Servidor local: `pnpm dev` (escucha en `http://localhost:4321`).

## 2. Cómo ejecutar

1. Importar `../coleccion_postman.json` en Postman.
2. Ejecutar primero la carpeta **REST · Autenticación** para obtener `vendedorToken` y `tecnicoToken`.
3. Ejecutar **SOAP · Ventas** y **SOAP · Mantenimiento** en orden. Algunas peticiones guardan identificadores en variables de colección (`ventaSoapId`, `citaSoapId`) que las siguientes reutilizan.

También se puede ejecutar solo una petición: copiar el contenido de `solicitudes/<archivo>.xml` en el cuerpo, usar `Content-Type: text/xml; charset=utf-8` y añadir `Authorization: Bearer <token>`.

## 3. Contratos WSDL

| Servicio | URL |
| :--- | :--- |
| Ventas | `GET http://localhost:4321/api/soap/ventas?wsdl` |
| Mantenimiento | `GET http://localhost:4321/api/soap/mantenimiento?wsdl` |

## 4. Casos incluidos

| Archivo | Operación | Rol requerido | Resultado esperado |
| :--- | :--- | :--- | :--- |
| `solicitudes/ventas-registrar.xml` | `RegistrarVenta` | vendedor / administrador | `200`, `<m:estado>confirmada</m:estado>` |
| `solicitudes/ventas-registrar-sin-stock.xml` | `RegistrarVenta` con `MOTO-003` agotada | vendedor / administrador | `500`, `MOTOCICLETA_NO_DISPONIBLE` |
| `solicitudes/ventas-consultar.xml` | `ConsultarVenta` | vendedor / administrador | `200`, `<m:ConsultarVentaResponse>` |
| `solicitudes/ventas-anular.xml` | `AnularVenta` sobre venta confirmada | vendedor / administrador | `200`, `<m:estado>anulada</m:estado>` |
| `solicitudes/mantenimiento-agendar-cita.xml` | `AgendarCita` | técnico / administrador | `200`, `<m:estado>programada</m:estado>` |
| `solicitudes/mantenimiento-registrar-servicio.xml` | `RegistrarServicio` con `CIT-2026-001` | técnico / administrador | `200`, `<m:estado>finalizada</m:estado>` |
| `solicitudes/mantenimiento-registrar-servicio-incompatible.xml` | `RegistrarServicio` con moto distinta a la cita | técnico / administrador | `500`, `CITA_INCOMPATIBLE` |
| `solicitudes/mantenimiento-historial.xml` | `ConsultarHistorial` | técnico / administrador | `200`, `<m:ConsultarHistorialResponse>` |
| `solicitudes/soap-xxe.xml` | Intento de XXE (`DOCTYPE` + `ENTITY`) | vendedor / administrador | `500`, `SOAP_XML_NO_PERMITIDO` |
| `solicitudes/soap-malformado.xml` | XML incompleto | vendedor / administrador | `500`, `SOAP_XML_INVALIDO` |

## 5. Semántica de errores SOAP

- Los errores de negocio y de validación viajan como `soap:Fault` con **HTTP 500**.
- `faultcode` es `soap:Client` para errores 4xx y `soap:Server` para errores 5xx.
- El código de negocio se expone en `<m:codigo>` y el estado HTTP lógico en `<m:estadoHttp>`.
- La autenticación se evalúa antes de parsear el cuerpo: sin token el fault es `NO_AUTENTICADO`; con rol incorrecto es `SIN_PERMISO`.

Ejemplos en `respuestas_esperadas/`:

| Archivo | Caso |
| :--- | :--- |
| `ventas-fault-sin-token.xml` | Sin `Authorization` |
| `ventas-fault-sin-permiso.xml` | Token de técnico sobre ventas |
| `ventas-fault-sin-stock.xml` | Motocicleta agotada |
| `xxe-fault.xml` | `DOCTYPE`/`ENTITY` rechazado |

> Las respuestas de `respuestas_esperadas/` son el resultado esperado derivado de `src/lib/soap/respuesta.ts`; no son capturas de una ejecución. La evidencia ejecutable es la colección Postman.
