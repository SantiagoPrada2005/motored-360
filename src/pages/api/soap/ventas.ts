import type { APIRoute } from 'astro';
import ventasWsdl from '@/lib/soap/contratos/ventas.wsdl?raw';
import { requerirSesionSoap } from '@/lib/soap/autenticacion';
import { respuestaFault, respuestaSoap } from '@/lib/soap/respuesta';
import { ejecutarOperacionVenta } from '@/lib/soap/ventas';
import { leerSobreSoap } from '@/lib/soap/xml';
import { ErrorHttp } from '@/lib/security/errores';

const ROLES_VENTAS = ['vendedor', 'administrador'] as const;

export const GET: APIRoute = ({ url }) => {
  if (!url.searchParams.has('wsdl')) {
    return respuestaFault(
      'ventas',
      new ErrorHttp(
        400,
        'Agrega ?wsdl a la ruta para obtener el contrato del servicio de ventas.',
        'WSDL_REQUERIDO',
      ),
    );
  }

  return new Response(ventasWsdl, {
    status: 200,
    headers: {
      'content-type': 'application/xml; charset=utf-8',
      'cache-control': 'public, max-age=300',
    },
  });
};

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const usuario = requerirSesionSoap(request, locals.usuario, ROLES_VENTAS);
    const { operacion, parametros } = await leerSobreSoap(request);
    const contenido = await ejecutarOperacionVenta(operacion, parametros, usuario);

    return respuestaSoap('ventas', contenido);
  } catch (error) {
    return respuestaFault('ventas', error);
  }
};
