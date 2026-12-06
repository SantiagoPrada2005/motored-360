import type { APIRoute } from 'astro';
import { ErrorHttp } from '@/lib/security/errores';
import { requerirRol } from '@/lib/security/rbac';
import { leerCuerpoSoap, leerSolicitudSoap, respuestaSoap, respuestaSoapFault } from '@/lib/soap';

const NAMESPACE = 'http://motored360.local/soap/ventas';

export const GET: APIRoute = async ({ url }) => {
  if (!url.searchParams.has('wsdl')) {
    return Response.json({ ok: false, error: 'Usa ?wsdl para ver el contrato.' }, { status: 400 });
  }

  const wsdl =
    '<?xml version="1.0" encoding="UTF-8"?>' +
    `<definitions xmlns="http://schemas.xmlsoap.org/wsdl/" targetNamespace="${NAMESPACE}" name="VentasService">` +
    '<!-- Contrato provisional: se completa con las operaciones reales -->' +
    '</definitions>';

  return new Response(wsdl, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    requerirRol(locals.usuario, ['administrador', 'vendedor']);

    const solicitud = leerSolicitudSoap(await leerCuerpoSoap(request));

    if (solicitud.operacion !== 'Ping') {
      throw new ErrorHttp(400, `Operación no soportada: ${solicitud.operacion}`, 'OPERACION_INVALIDA');
    }

    return respuestaSoap('<m:PingResponse><m:estado>OK</m:estado></m:PingResponse>', NAMESPACE);
  } catch (error) {
    return respuestaSoapFault(error);
  }
};