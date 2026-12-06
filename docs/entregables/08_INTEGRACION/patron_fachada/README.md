# Patron Fachada

## Problema
Registrar una venta toca varios servicios (ventas, inventario, mantenimiento, clientes). Si la ruta SOAP los llamara directamente, conoceria todos sus detalles y repetiria la logica.

## Solucion
`src/lib/integration/fachada.ts` ofrece un unico punto de entrada. La operacion `RegistrarVenta` de `src/lib/soap/ventas.ts` llama solo a `fachadaVentas.registrarVenta(...)`; la fachada delega en el orquestador.

## Ubicacion en el codigo
- `src/lib/integration/fachada.ts`
- `src/lib/integration/fabrica.ts` (conecta los servicios reales)
- `src/lib/soap/ventas.ts` (consumidor)

## Diagrama
Ver `../diagramas/venta.md`.
