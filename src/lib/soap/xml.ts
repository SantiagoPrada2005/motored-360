import { ErrorHttp } from '@/lib/security/errores';

export const NS_SOAP = 'http://schemas.xmlsoap.org/soap/envelope/';

export interface SolicitudSoap {
  operacion: string;
  parametros: Record<string, string>;
}

const REEMPLAZOS_XML: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
};

export function escaparXml(valor: string): string {
  return valor.replace(/[&<>"']/g, (caracter) => REEMPLAZOS_XML[caracter] ?? caracter);
}

function quitarPrefijo(nombre: string): string {
  const posicion = nombre.indexOf(':');
  return posicion === -1 ? nombre : nombre.slice(posicion + 1);
}

function desescaparXml(valor: string): string {
  return valor
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&');
}

/**
 * Lee un soap:Envelope y devuelve la operación del Body y sus parámetros simples.
 * Rechaza DOCTYPE y ENTITY para evitar ataques XXE y de expansión de entidades.
 */
export function leerSolicitudSoap(xml: string): SolicitudSoap {
  if (/<!DOCTYPE|<!ENTITY/i.test(xml)) {
    throw new ErrorHttp(400, 'El mensaje SOAP contiene construcciones no permitidas.', 'XML_NO_PERMITIDO');
  }

  const cuerpo = /<(?:\w+:)?Body\b[^>]*>([\s\S]*?)<\/(?:\w+:)?Body>/i.exec(xml);
  if (!cuerpo?.[1]) {
    throw new ErrorHttp(400, 'El sobre SOAP no contiene un Body válido.', 'SOAP_INVALIDO');
  }

  const operacion = /<((?:\w+:)?\w+)\b[^>]*?(?:\/>|>([\s\S]*?)<\/\1>)/.exec(cuerpo[1].trim());
  if (!operacion?.[1]) {
    throw new ErrorHttp(400, 'No se encontró una operación SOAP en el Body.', 'SOAP_SIN_OPERACION');
  }

  const parametros: Record<string, string> = {};
  const contenido = operacion[2] ?? '';
  const patronParametro = /<((?:\w+:)?\w+)\b[^>]*>([^<]*)<\/\1>/g;

  for (const coincidencia of contenido.matchAll(patronParametro)) {
    const nombre = coincidencia[1];
    const valor = coincidencia[2];
    if (nombre !== undefined && valor !== undefined) {
      parametros[quitarPrefijo(nombre)] = desescaparXml(valor.trim());
    }
  }

  return { operacion: quitarPrefijo(operacion[1]), parametros };
}

export function envolverSoap(cuerpoXml: string, namespace: string): string {
  return (
    '<?xml version="1.0" encoding="UTF-8"?>' +
    `<soap:Envelope xmlns:soap="${NS_SOAP}" xmlns:m="${escaparXml(namespace)}">` +
    `<soap:Body>${cuerpoXml}</soap:Body>` +
    '</soap:Envelope>'
  );
}

export function respuestaSoap(cuerpoXml: string, namespace: string, estado = 200): Response {
  return new Response(envolverSoap(cuerpoXml, namespace), {
    status: estado,
    headers: { 'Content-Type': 'text/xml; charset=utf-8' },
  });
}
const TIPOS_SOAP = ['text/xml', 'application/soap+xml'];
const MAX_CARACTERES_SOAP = 100_000;

export async function leerCuerpoSoap(request: Request): Promise<string> {
  const tipo = (request.headers.get('content-type')?.split(';')[0] ?? '').trim().toLowerCase();

  if (!TIPOS_SOAP.includes(tipo)) {
    throw new ErrorHttp(415, 'El Content-Type debe ser text/xml o application/soap+xml.', 'TIPO_NO_SOPORTADO');
  }

  const texto = await request.text();

  if (texto.length > MAX_CARACTERES_SOAP) {
    throw new ErrorHttp(413, 'El mensaje SOAP supera el tamaño permitido.', 'MENSAJE_MUY_GRANDE');
  }

  return texto;
}