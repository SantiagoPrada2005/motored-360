import { describe, expect, it } from 'vitest';
import {
  datosVentaAXml,
  nodoAJson,
  xmlADatosVenta,
} from '@/lib/integration/adaptador';
import { leerSobreSoap } from '@/lib/soap/xml';

const ORIGINAL = {
  clienteId: 'C1',
  items: [
    { motocicletaId: 'M1', cantidad: 2 },
    { motocicletaId: 'M2', cantidad: 1 },
  ],
};

describe('adaptador XML ↔ tipado ↔ JSON', () => {
  it('hace round-trip de una venta entre XML y el modelo tipado', async () => {
    const xml = datosVentaAXml(ORIGINAL, 'urn:prueba');
    const solicitud = new Request('http://localhost/api/soap/ventas', {
      method: 'POST',
      headers: { 'content-type': 'text/xml; charset=utf-8' },
      body: xml,
    });

    const { operacion, parametros } = await leerSobreSoap(solicitud);

    expect(operacion).toBe('RegistrarVenta');
    expect(xmlADatosVenta(parametros)).toEqual(ORIGINAL);
    expect(nodoAJson(parametros)).toMatchObject({ clienteId: 'C1' });
  });

  it('rechaza parámetros de venta inválidos', () => {
    expect(() => xmlADatosVenta({ clienteId: '', detalles: {} })).toThrow(
      expect.objectContaining({ codigo: 'DATOS_INVALIDOS' }),
    );
  });
});
