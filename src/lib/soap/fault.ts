import { ErrorHttp } from '@/lib/security/errores';
import { escaparXml } from './xml';

const NS_SOAP = 'http://schemas.xmlsoap.org/soap/envelope/';

function codigoFault(estado: number): string {
  if (estado === 401) return 'Client.Unauthorized';
  if (estado === 403) return 'Client.Forbidden';
  if (estado >= 400 && estado < 500) return 'Client';
  return 'Server';
}

/**
 * Convierte cualquier error en un soap:Fault. Los errores no controlados
 * devuelven un mensaje genérico: nunca se filtran trazas ni detalles internos.
 */
export function respuestaSoapFault(error: unknown): Response {
  const controlado = error instanceof ErrorHttp;
  const estado = controlado ? error.estado : 500;
  const mensaje = controlado ? error.message : 'Ocurrió un error inesperado. Intenta nuevamente.';

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>' +
    `<soap:Envelope xmlns:soap="${NS_SOAP}">` +
    '<soap:Body><soap:Fault>' +
    `<faultcode>${codigoFault(estado)}</faultcode>` +
    `<faultstring>${escaparXml(mensaje)}</faultstring>` +
    '</soap:Fault></soap:Body></soap:Envelope>';

  return new Response(xml, {
    status: estado,
    headers: { 'Content-Type': 'text/xml; charset=utf-8' },
  });
}