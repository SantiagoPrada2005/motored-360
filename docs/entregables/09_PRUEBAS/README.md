# Entregable 09 — Pruebas

Artefactos de la **Fase 8** de MOTORED 360: pruebas automatizadas de dominio, colección Postman REST + SOAP, pruebas SOAP en crudo, evidencias de ejecución y matriz de pruebas.

## Contenido

| Ruta | Descripción |
| :--- | :--- |
| `coleccion_postman.json` | Colección Postman v2.1 con 8 carpetas y 71 peticiones: autenticación, REST, SOAP y seguridad. |
| `pruebas_soap/` | README, sobres XML de solicitud y respuestas Fault esperadas de los servicios SOAP. |
| `matriz_pruebas.md` | Matriz legible de casos, resultados esperados y evidencia. |
| `matriz_pruebas.xlsx` | Misma matriz en formato Excel (entregable). |
| `evidencias/` | Salida real de `pnpm test` y notas de evidencia. |

## Pruebas automatizadas

Los tests viven en `tests/` y usan **Vitest** sobre una base SQLite temporal creada con las migraciones reales de `drizzle/migrations/`.

```bash
pnpm test          # ejecuta toda la suite
pnpm test:watch    # modo interactivo
pnpm test:integracion  # scripts de integración previos (tsx)
```

Cobertura:

- `tests/dominio/` — inventario/stock, ventas, clientes y mantenimiento.
- `tests/seguridad/` — RBAC, errores controlados, inyección SQL y XXE.
- `tests/soap/` — respuestas Fault, adaptador XML y operaciones no soportadas.
- `tests/postman/` — validación estructural de la colección Postman.

## Colección Postman

1. Importar `coleccion_postman.json`.
2. Verificar la variable `baseUrl` (`http://localhost:4321`).
3. Ejecutar **REST · Autenticación** primero: guarda `adminToken`, `vendedorToken` y `tecnicoToken`.
4. Ejecutar el resto de carpetas. Los flujos SOAP guardan `ventaSoapId` y `citaSoapId` para las peticiones dependientes.

La colección cubre casos exitosos y errores `400`, `401`, `403`, `404`, `409`, `413`, `415` y `500` (Fault SOAP).

## Evidencias

`evidencias/salida-pnpm-test.txt` contiene la salida real de la suite. Siguiendo la instrucción del equipo, **no se incluyen capturas de pantalla**; la evidencia es la salida de texto, la colección Postman y los XML de `pruebas_soap/`.
