import { ZodError } from 'zod';
import { ErrorHttp } from '@/lib/security/errores';
import { escaparXml } from './xml';

const NAMESPACES = {
  ventas: 'http://motored360.local/soap/ventas',
  mantenimiento: 'http://motored360.local/soap/mantenimiento',
} as const;

const SOAP_NAMESPACE = 'http://schemas.xmlsoap.org/soap/envelope/';

export type ServicioSoap = keyof typeof NAMESPACES;

interface DetalleFault {
  codigo: string;
  estadoHttp: number;
  mensaje: string;
}

function detalleFault(error: unknown): DetalleFault {
  if (error instanceof ErrorHttp) {
    return {
      codigo: error.codigo,
      estadoHttp: error.estado,
      mensaje: error.message,
    };
  }

  if (error instanceof ZodError) {
    const [problema] = error.issues;
    const ruta =
      problema && problema.path.length > 0
        ? ` (${problema.path.map((segmento) => String(segmento)).join('.')})`
        : '';

    return {
      codigo: 'SOAP_DATOS_INVALIDOS',
      estadoHttp: 400,
      mensaje: `${problema?.message ?? 'Los datos enviados no son válidos.'}${ruta}`,
    };
  }

  console.error('Error SOAP no controlado:', error);

  return {
    codigo: 'SOAP_ERROR_INTERNO',
    estadoHttp: 500,
    mensaje: 'Ocurrió un error inesperado. Intenta nuevamente.',
  };
}

function respuestaXml(xml: string): Response {
  return new Response(xml, {
    status: 200,
    headers: {
      'content-type': 'text/xml; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

export function respuestaSoap(servicio: ServicioSoap, contenido: string): Response {
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<soap:Envelope xmlns:soap="${SOAP_NAMESPACE}" xmlns:m="${NAMESPACES[servicio]}">`,
    '<soap:Body>',
    contenido,
    '</soap:Body>',
    '</soap:Envelope>',
  ].join('');

  return respuestaXml(xml);
}

export function respuestaFault(servicio: ServicioSoap, error: unknown): Response {
  const detalle = detalleFault(error);
  const faultcode = detalle.estadoHttp >= 500 ? 'soap:Server' : 'soap:Client';

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<soap:Envelope xmlns:soap="${SOAP_NAMESPACE}" xmlns:m="${NAMESPACES[servicio]}">`,
    '<soap:Body>',
    '<soap:Fault>',
    `<faultcode>${faultcode}</faultcode>`,
    `<faultstring>${escaparXml(detalle.mensaje)}</faultstring>`,
    '<detail>',
    '<m:error>',
    `<m:codigo>${escaparXml(detalle.codigo)}</m:codigo>`,
    `<m:estadoHttp>${detalle.estadoHttp}</m:estadoHttp>`,
    '</m:error>',
    '</detail>',
    '</soap:Fault>',
    '</soap:Body>',
    '</soap:Envelope>',
  ].join('');

  return new Response(xml, {
    status: 500,
    headers: {
      'content-type': 'text/xml; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}
