import type { APIRoute } from 'astro';
import mantenimientoWsdl from '@/lib/soap/contratos/mantenimiento.wsdl?raw';
import { requerirSesionSoap } from '@/lib/soap/autenticacion';
import { ejecutarOperacionMantenimiento } from '@/lib/soap/mantenimiento';
import { respuestaFault, respuestaSoap } from '@/lib/soap/respuesta';
import { leerSobreSoap } from '@/lib/soap/xml';
import { ErrorHttp } from '@/lib/security/errores';

const ROLES_MANTENIMIENTO = ['tecnico', 'administrador'] as const;

export const GET: APIRoute = ({ url }) => {
  if (!url.searchParams.has('wsdl')) {
    return respuestaFault(
      'mantenimiento',
      new ErrorHttp(
        400,
        'Agrega ?wsdl a la ruta para obtener el contrato del servicio de mantenimiento.',
        'WSDL_REQUERIDO',
      ),
    );
  }

  return new Response(mantenimientoWsdl, {
    status: 200,
    headers: {
      'content-type': 'application/xml; charset=utf-8',
      'cache-control': 'public, max-age=300',
    },
  });
};

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const usuario = requerirSesionSoap(request, locals.usuario, ROLES_MANTENIMIENTO);
    const { operacion, parametros } = await leerSobreSoap(request);
    const contenido = await ejecutarOperacionMantenimiento(operacion, parametros, usuario);

    return respuestaSoap('mantenimiento', contenido);
  } catch (error) {
    return respuestaFault('mantenimiento', error);
  }
};
