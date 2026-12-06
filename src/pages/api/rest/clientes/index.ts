import type { APIRoute } from 'astro';
import { z } from 'zod';
import { respuestaErrorHttp } from '@/lib/security/errores';
import { requerirRol } from '@/lib/security/rbac';
import { crearCliente, listarClientes } from '@/lib/services/clientes';

const ROLES_CLIENTES = ['administrador', 'vendedor'] as const;

const crearClienteSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(2, { error: 'El nombre debe tener al menos 2 caracteres.' })
    .max(120, { error: 'El nombre no debe superar 120 caracteres.' }),
  identificacion: z
    .string()
    .trim()
    .min(5, { error: 'La identificación debe tener al menos 5 caracteres.' })
    .max(30, { error: 'La identificación no debe superar 30 caracteres.' }),
  correo: z.email({ error: 'Ingresa un correo electrónico válido.' }),
  telefono: z
    .string()
    .trim()
    .min(7, { error: 'El teléfono debe tener al menos 7 caracteres.' })
    .max(20, { error: 'El teléfono no debe superar 20 caracteres.' }),
  direccion: z
    .string()
    .trim()
    .max(200, { error: 'La dirección no debe superar 200 caracteres.' })
    .nullish(),
});

export const GET: APIRoute = async ({ locals }) => {
  try {
    requerirRol(locals.usuario, ROLES_CLIENTES);
    const clientes = await listarClientes();

    return Response.json({ ok: true, datos: clientes }, { status: 200 });
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    requerirRol(locals.usuario, ROLES_CLIENTES);

    const body: unknown = await request.json().catch(() => null);
    const parsed = crearClienteSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { ok: false, error: 'Datos inválidos.', detalles: z.treeifyError(parsed.error) },
        { status: 400 },
      );
    }

    const cliente = await crearCliente(parsed.data);

    return Response.json({ ok: true, datos: cliente }, { status: 201 });
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};
