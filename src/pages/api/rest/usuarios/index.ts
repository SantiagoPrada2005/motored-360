import type { APIRoute } from 'astro';
import { z } from 'zod';
import { ROLES } from '@/db/schema';
import { respuestaErrorHttp } from '@/lib/security/errores';
import { requerirRol } from '@/lib/security/rbac';
import { crearUsuario, listarUsuarios } from '@/lib/services/usuarios';

const crearUsuarioSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: 'El nombre debe tener al menos 2 caracteres.' })
    .max(120, { error: 'El nombre no debe superar 120 caracteres.' }),
  email: z.email({ error: 'Ingresa un correo electrónico válido.' }),
  password: z
    .string()
    .min(8, { error: 'La contraseña debe tener al menos 8 caracteres.' })
    .max(128, { error: 'La contraseña no debe superar 128 caracteres.' }),
  rol: z.enum(ROLES, { error: 'El rol debe ser administrador, vendedor o tecnico.' }),
});

export const GET: APIRoute = async ({ locals }) => {
  try {
    requerirRol(locals.usuario, ['administrador']);
    const usuarios = await listarUsuarios();

    return Response.json({ ok: true, datos: usuarios }, { status: 200 });
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    requerirRol(locals.usuario, ['administrador']);

    const body: unknown = await request.json().catch(() => null);
    const parsed = crearUsuarioSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { ok: false, error: 'Datos inválidos.', detalles: z.treeifyError(parsed.error) },
        { status: 400 },
      );
    }

    const usuario = await crearUsuario(parsed.data);

    return Response.json({ ok: true, datos: usuario }, { status: 201 });
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};
