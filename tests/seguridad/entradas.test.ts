import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { crearCliente, listarClientes } from '@/lib/services/clientes';
import { escaparXml, leerSobreSoap } from '@/lib/soap/xml';
import { crearBaseDatosPrueba, type BaseDatosPrueba } from '../ayudas/base-datos';
import { usarDb } from '../ayudas/cliente-prueba';
import { IDS, sembrarBase } from '../ayudas/datos';

let base: BaseDatosPrueba;

beforeEach(async () => {
  base = await crearBaseDatosPrueba();
  usarDb(base.db);
  await sembrarBase(base.db);
});

afterEach(() => {
  base.cerrar();
});

function solicitud(cuerpo: string, tipoContenido = 'text/xml; charset=utf-8'): Request {
  return new Request('http://localhost/api/soap/ventas', {
    method: 'POST',
    headers: { 'content-type': tipoContenido },
    body: cuerpo,
  });
}

function sobreConCuerpo(cuerpo: string): string {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">',
    '<soap:Body>',
    cuerpo,
    '</soap:Body>',
    '</soap:Envelope>',
  ].join('');
}

const OPERACION_VALIDA =
  '<m:RegistrarVenta xmlns:m="http://motored360.local/soap/ventas">' +
  '<m:clienteId>CLI-1001</m:clienteId>' +
  '<m:detalles>' +
  '<m:item><m:motocicletaId>MOTO-001</m:motocicletaId><m:cantidad>1</m:cantidad></m:item>' +
  '</m:detalles>' +
  '</m:RegistrarVenta>';

describe('entradas SOAP y datos maliciosos', () => {
  it('lee un sobre SOAP válido y extrae la operación', async () => {
    const { operacion, parametros } = await leerSobreSoap(
      solicitud(sobreConCuerpo(OPERACION_VALIDA)),
    );

    expect(operacion).toBe('RegistrarVenta');
    expect(parametros.clienteId).toBe('CLI-1001');
  });

  it('rechaza declaraciones DOCTYPE (XXE)', async () => {
    const xml =
      '<?xml version="1.0"?><!DOCTYPE foo [<!ENTITY xxe SYSTEM "file:///etc/passwd">]>' +
      sobreConCuerpo('<m:ConsultarVenta>&xxe;</m:ConsultarVenta>');

    await expect(leerSobreSoap(solicitud(xml))).rejects.toMatchObject({
      estado: 400,
      codigo: 'SOAP_XML_NO_PERMITIDO',
    });
  });

  it('rechaza declaraciones ENTITY', async () => {
    const xml = `<?xml version="1.0"?><!ENTITY xxe SYSTEM "file:///etc/passwd">${sobreConCuerpo(
      '<m:ConsultarVenta>1</m:ConsultarVenta>',
    )}`;

    await expect(leerSobreSoap(solicitud(xml))).rejects.toMatchObject({
      estado: 400,
      codigo: 'SOAP_XML_NO_PERMITIDO',
    });
  });

  it('rechaza XML mal formado', async () => {
    const xml =
      '<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">' +
      '<soap:Body><m:RegistrarVenta>';

    await expect(leerSobreSoap(solicitud(xml))).rejects.toMatchObject({
      estado: 400,
      codigo: 'SOAP_XML_INVALIDO',
    });
  });

  it('rechaza un sobre sin Body', async () => {
    const xml =
      '<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"></soap:Envelope>';

    await expect(leerSobreSoap(solicitud(xml))).rejects.toMatchObject({
      estado: 400,
      codigo: 'SOAP_SOBRE_INVALIDO',
    });
  });

  it('rechaza un Body con más de una operación', async () => {
    const xml = sobreConCuerpo(
      '<m:ConsultarVenta xmlns:m="urn:uno">1</m:ConsultarVenta>' +
        '<m:AnularVenta xmlns:m="urn:dos">2</m:AnularVenta>',
    );

    await expect(leerSobreSoap(solicitud(xml))).rejects.toMatchObject({
      estado: 400,
      codigo: 'SOAP_OPERACION_INVALIDA',
    });
  });

  it('rechaza un cuerpo vacío', async () => {
    await expect(leerSobreSoap(solicitud(''))).rejects.toMatchObject({
      estado: 400,
      codigo: 'SOAP_CUERPO_VACIO',
    });
  });

  it('rechaza un content-type que no es XML', async () => {
    await expect(
      leerSobreSoap(solicitud(sobreConCuerpo(OPERACION_VALIDA), 'application/json')),
    ).rejects.toMatchObject({
      estado: 415,
      codigo: 'SOAP_CONTENT_TYPE_INVALIDO',
    });
  });

  it('rechaza cuerpos que superan el límite permitido', async () => {
    const cuerpo = 'x'.repeat(256 * 1024 + 1);

    await expect(leerSobreSoap(solicitud(cuerpo))).rejects.toMatchObject({
      estado: 413,
      codigo: 'SOAP_CUERPO_EXCESIVO',
    });
  });

  it('escapa los caracteres reservados de XML', () => {
    expect(escaparXml('<a href="x">Tom & Jerry\'s</a>')).toBe(
      '&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&apos;s&lt;/a&gt;',
    );
  });

  it('almacena una carga de inyección SQL como texto literal', async () => {
    const carga = "'; DROP TABLE clientes; --";

    const cliente = await crearCliente({
      nombre: carga,
      identificacion: '1999999999',
      correo: 'inyeccion@example.com',
      telefono: '3009999999',
      direccion: null,
    });

    expect(cliente.nombre).toBe(carga);

    const clientes = await listarClientes();
    expect(clientes).toHaveLength(4);
    expect(clientes.some((registro) => registro.id === IDS.clienteAna)).toBe(true);
  });
});
