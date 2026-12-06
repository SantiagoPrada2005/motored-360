import type { APIRoute } from 'astro';
import { ErrorHttp, respuestaErrorHttp } from '@/lib/security/errores';
import { requerirRol } from '@/lib/security/rbac';
import { listarComprasCliente } from '@/lib/services/clientes';

const ROLES_CLIENTES = ['administrador', 'vendedor'] as const;

function obtenerId(params: Record<string, string | undefined>): string {
  const id = params.id;

  if (!id) {
    throw new ErrorHttp(400, 'Identificador de cliente inválido.', 'ID_INVALIDO');
  }

  return id;
}

export const GET: APIRoute = async ({ params, locals }) => {
  try {
    requerirRol(locals.usuario, ROLES_CLIENTES);
    const id = obtenerId(params);
    const compras = await listarComprasCliente(id);

    return Response.json({ ok: true, datos: compras }, { status: 200 });
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};
