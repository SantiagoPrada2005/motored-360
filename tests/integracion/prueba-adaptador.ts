import assert from 'node:assert/strict';
import { datosVentaAXml, nodoAJson, xmlADatosVenta } from '../../src/lib/integration/adaptador';
import { leerSobreSoap } from '../../src/lib/soap/xml';

const original = {
  clienteId: 'C1',
  items: [
    { motocicletaId: 'M1', cantidad: 2 },
    { motocicletaId: 'M2', cantidad: 1 },
  ],
};

const xml = datosVentaAXml(original, 'urn:prueba');
const request = new Request('http://localhost/api/soap/ventas', {
  method: 'POST',
  headers: { 'content-type': 'text/xml; charset=utf-8' },
  body: xml,
});

const { operacion, parametros } = await leerSobreSoap(request);
assert.equal(operacion, 'RegistrarVenta');
assert.deepEqual(xmlADatosVenta(parametros), original);

const json = nodoAJson(parametros) as Record<string, unknown>;
assert.equal(json.clienteId, 'C1');

assert.throws(() => xmlADatosVenta({ clienteId: '', detalles: {} }), { codigo: 'DATOS_INVALIDOS' });

console.log('OK: adaptador XML <-> tipado <-> JSON');
