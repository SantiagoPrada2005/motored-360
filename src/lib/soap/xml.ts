import { XMLParser } from 'fast-xml-parser';
import { SyntaxValidator } from 'fast-xml-validator';
import { ErrorHttp } from '@/lib/security/errores';

const LIMITE_CUERPO_BYTES = 256 * 1024;

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  removeNSPrefix: true,
  parseTagValue: false,
  parseAttributeValue: false,
  trimValues: true,
  processEntities: false,
  ignoreDeclaration: true,
  ignorePiTags: true,
  maxNestedTags: 50,
});

export type NodoXml = Record<string, unknown>;

export interface SobreSoap {
  operacion: string;
  parametros: NodoXml;
}

export function esNodo(valor: unknown): valor is NodoXml {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor);
}

export function comoArray(valor: unknown): unknown[] {
  if (valor === undefined) {
    return [];
  }

  return Array.isArray(valor) ? valor : [valor];
}

export function escaparXml(valor: string): string {
  return valor
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function esTipoContenidoSoap(valor: string): boolean {
  const [tipo] = valor.split(';');
  const normalizado = tipo?.trim().toLowerCase();

  return (
    normalizado === 'text/xml' ||
    normalizado === 'application/xml' ||
    normalizado === 'application/soap+xml'
  );
}

function validarCuerpo(texto: string): void {
  if (texto.trim().length === 0) {
    throw new ErrorHttp(
      400,
      'El cuerpo de la solicitud SOAP está vacío.',
      'SOAP_CUERPO_VACIO',
    );
  }

  if (texto.length > LIMITE_CUERPO_BYTES) {
    throw new ErrorHttp(
      413,
      'El mensaje SOAP supera el tamaño máximo permitido.',
      'SOAP_CUERPO_EXCESIVO',
    );
  }

  if (/<!DOCTYPE/i.test(texto) || /<!ENTITY/i.test(texto)) {
    throw new ErrorHttp(
      400,
      'El mensaje SOAP contiene declaraciones XML no permitidas.',
      'SOAP_XML_NO_PERMITIDO',
    );
  }

  try {
    new SyntaxValidator({
      multipleRoots: false,
      docType: { maxEntityCount: 0, maxEntitySize: 0 },
    }).validate(texto);
  } catch {
    throw new ErrorHttp(
      400,
      'El XML de la solicitud no está bien formado.',
      'SOAP_XML_INVALIDO',
    );
  }
}

export async function leerSobreSoap(request: Request): Promise<SobreSoap> {
  const tipoContenido = request.headers.get('content-type') ?? '';

  if (!esTipoContenidoSoap(tipoContenido)) {
    throw new ErrorHttp(
      415,
      'El servicio SOAP solo acepta XML (text/xml o application/soap+xml).',
      'SOAP_CONTENT_TYPE_INVALIDO',
    );
  }

  const longitudDeclarada = Number(request.headers.get('content-length') ?? '0');

  if (Number.isFinite(longitudDeclarada) && longitudDeclarada > LIMITE_CUERPO_BYTES) {
    throw new ErrorHttp(
      413,
      'El mensaje SOAP supera el tamaño máximo permitido.',
      'SOAP_CUERPO_EXCESIVO',
    );
  }

  const texto = await request.text();
  validarCuerpo(texto);

  const resultado: unknown = parser.parse(texto);

  if (!esNodo(resultado)) {
    throw new ErrorHttp(400, 'El sobre SOAP no tiene una estructura válida.', 'SOAP_SOBRE_INVALIDO');
  }

  const sobre = resultado.Envelope;

  if (!esNodo(sobre)) {
    throw new ErrorHttp(
      400,
      'El mensaje debe incluir un elemento soap:Envelope.',
      'SOAP_SOBRE_INVALIDO',
    );
  }

  const cuerpo = sobre.Body;

  if (!esNodo(cuerpo)) {
    throw new ErrorHttp(
      400,
      'El mensaje debe incluir un elemento soap:Body con una operación.',
      'SOAP_SOBRE_INVALIDO',
    );
  }

  const claves = Object.keys(cuerpo).filter(
    (clave) => !clave.startsWith('@_') && clave !== '#text',
  );

  if (claves.length !== 1) {
    throw new ErrorHttp(
      400,
      'El cuerpo SOAP debe contener exactamente una operación.',
      'SOAP_OPERACION_INVALIDA',
    );
  }

  const [operacion] = claves;

  if (!operacion) {
    throw new ErrorHttp(400, 'No fue posible identificar la operación SOAP.', 'SOAP_OPERACION_INVALIDA');
  }

  const parametros = cuerpo[operacion];

  if (parametros === '' || parametros === undefined || parametros === null) {
    return { operacion, parametros: {} };
  }

  if (!esNodo(parametros)) {
    throw new ErrorHttp(
      400,
      'Los parámetros de la operación SOAP no tienen una estructura válida.',
      'SOAP_PARAMETROS_INVALIDOS',
    );
  }

  return { operacion, parametros };
}
