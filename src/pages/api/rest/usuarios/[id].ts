import type { APIRoute } from 'astro';
import { z } from 'zod';
import { ROLES } from '@/db/schema';
import { ErrorHttp, respuestaErrorHttp } from '@/lib/security/errores';
import { requerirRol } from '@/lib/security/rbac';
import {
  actualizarUsuario,
  eliminarUsuario,
  obtenerUsuario,
} from '@/lib/services/usuarios';

const actualizarUsuarioSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, { error: 'El nombre debe tener al menos 2 caracteres.' })
      .max(120, { error: 'El nombre no debe superar 120 caracteres.' })
      .optional(),
    email: z.email({ error: 'Ingresa un correo electrónico válido.' }).optional(),
    rol: z.enum(ROLES, { error: 'El rol debe ser administrador, vendedor o tecnico.' }).optional(),
  })
  .refine(
    (datos) => datos.name !== undefined || datos.email !== undefined || datos.rol !== undefined,
    { error: 'Debes enviar al menos un campo para actualizar.' },
  );

function obtenerId(params: Record<string, string | undefined>): string {
  const id = params.id;

  if (!id) {
    throw new ErrorHttp(400, 'Identificador de usuario inválido.', 'ID_INVALIDO');
  }

  return id;
}

export const GET: APIRoute = async ({ params, locals }) => {
  try {
    requerirRol(locals.usuario, ['administrador']);
    const id = obtenerId(params);
    const usuario = await obtenerUsuario(id);

    if (!usuario) {
      throw new ErrorHttp(404, 'Usuario no encontrado.', 'USUARIO_NO_ENCONTRADO');
    }

    return Response.json({ ok: true, datos: usuario }, { status: 200 });
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};

export const PATCH: APIRoute = async ({ params, request, locals }) => {
  try {
    const administrador = requerirRol(locals.usuario, ['administrador']);
    const id = obtenerId(params);

    const body: unknown = await request.json().catch(() => null);
    const parsed = actualizarUsuarioSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { ok: false, error: 'Datos inválidos.', detalles: z.treeifyError(parsed.error) },
        { status: 400 },
      );
    }

    if (
      id === administrador.id &&
      parsed.data.rol !== undefined &&
      parsed.data.rol !== administrador.rol
    ) {
      throw new ErrorHttp(
        409,
        'No puedes cambiar tu propio rol de administrador.',
        'OPERACION_NO_PERMITIDA',
      );
    }

    const usuario = await actualizarUsuario(id, parsed.data);

    return Response.json({ ok: true, datos: usuario }, { status: 200 });
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};

export const DELETE: APIRoute = async ({ params, locals }) => {
  try {
    const administrador = requerirRol(locals.usuario, ['administrador']);
    const id = obtenerId(params);

    if (id === administrador.id) {
      throw new ErrorHttp(
        409,
        'No puedes eliminar tu propia cuenta.',
        'OPERACION_NO_PERMITIDA',
      );
    }

    await eliminarUsuario(id);

    return new Response(null, { status: 204 });
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};
