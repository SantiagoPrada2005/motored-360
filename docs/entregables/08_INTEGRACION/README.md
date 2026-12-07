# Patrón Adaptador

## Problema
Los clientes SOAP envían XML, pero la fachada trabaja con objetos tipados. Un cliente REST, además, espera JSON.

## Solución
`src/lib/integration/adaptador.ts` traduce en ambos sentidos:
- `xmlADatosVenta`: parámetros XML ya parseados → objeto tipado, validado con Zod.
- `datosVentaAXml`: objeto tipado → XML de petición SOAP.
- `nodoAJson`: nodo XML parseado → JSON plano para clientes REST.

El parseo seguro del XML (sin DOCTYPE/ENTITY, límite de tamaño) lo hace `src/lib/soap/xml.ts`.

## Ubicación en el código
- `src/lib/integration/adaptador.ts`
- Prueba: `tests/integracion/prueba-adaptador.ts`

## Ejemplo
Entrada: ver `../../05_API_SOAP/ejemplos_xml/registrar-venta-request.xml`.
Salida tipada:

```json
{ "clienteId": "C1", "items": [{ "motocicletaId": "M1", "cantidad": 2 }] }
```
