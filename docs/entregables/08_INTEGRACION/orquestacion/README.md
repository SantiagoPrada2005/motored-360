# Orquestacion del flujo de venta

## Problema
Una venta implica varios pasos que deben ser consistentes: si uno falla, no pueden quedar datos a medias.

## Solucion
`src/lib/integration/orquestador-venta.ts` ejecuta los pasos y, ante un fallo, compensa en orden inverso.

## Pasos
1. `registrarVenta` (servicio de ventas): valida cliente y stock, descuenta inventario y deja la venta confirmada.
2. `agendarCita` por cada motocicleta de la venta (alistamiento).

## Compensacion
| Falla en | Se deshace |
|---|---|
| Registro de venta | Nada (el servicio es transaccional) |
| Agendar cita | Citas ya creadas (cancelar con `actualizarEstado`) y `anularVenta` (devuelve stock) |

## Errores
- 404: cliente o motocicleta no encontrados
- 409: stock insuficiente o conflicto de estado
- 500: error inesperado

## Decisiones
- El tecnico de la cita es el id del vendedor que registra la venta (la firma de `agendarCita` exige `tecnicoId`); un tecnico puede reasignarla luego.

## Pruebas
`tests/integracion/prueba-orquestador.ts` (4 escenarios): `pnpm tsx tests/integracion/prueba-orquestador.ts`
