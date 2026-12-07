# Evidencias de pruebas — Fase 8

| Archivo | Origen | Descripción |
| :--- | :--- | :--- |
| `salida-pnpm-test.txt` | `pnpm test` | Salida real de Vitest: archivos, casos y resultado. |
| `registrar-venta-respuesta.xml` | Prueba manual SOAP | Respuesta de ejemplo de `RegistrarVenta` (artefacto previo conservado). |

## Nota sobre capturas

Por indicación del equipo, **no se generaron capturas de pantalla**. Las evidencias son:

- Salida textual de la suite automatizada.
- Colección Postman ejecutable (`../coleccion_postman.json`).
- Sobres XML de solicitud y Fault esperados (`../pruebas_soap/`).
- Matriz de pruebas (`../matriz_pruebas.xlsx`).

## Reproducción

```bash
pnpm test
```

La suite no necesita servidor ni conexión a Cloudflare: crea una base SQLite temporal, aplica las migraciones de `drizzle/migrations/` y ejecuta los servicios de dominio reales.
