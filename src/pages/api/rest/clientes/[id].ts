import type { APIRoute } from 'astro';
import { z } from 'zod';
import { ErrorHttp, respuestaErrorHttp } from '@/lib/security/errores';
import { requerirRol } from '@/lib/security/rbac';
import {
  actualizarCliente,
  eliminarCliente,
  obtenerCliente,
} from '@/lib/services/clientes';

const ROLES_CLIENTES = ['administrador', 'vendedor'] as const;

const reemplazoClienteSchema = z.object({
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
    .nullable(),
});

const actualizarClienteSchema = z
  .object({
    nombre: z
      .string()
      .trim()
      .min(2, { error: 'El nombre debe tener al menos 2 caracteres.' })
      .max(120, { error: 'El nombre no debe superar 120 caracteres.' })
      .optional(),
    identificacion: z
      .string()
      .trim()
      .min(5, { error: 'La identificación debe tener al menos 5 caracteres.' })
      .max(30, { error: 'La identificación no debe superar 30 caracteres.' })
      .optional(),
    correo: z.email({ error: 'Ingresa un correo electrónico válido.' }).optional(),
    telefono: z
      .string()
      .trim()
      .min(7, { error: 'El teléfono debe tener al menos 7 caracteres.' })
      .max(20, { error: 'El teléfono no debe superar 20 caracteres.' })
      .optional(),
    direccion: z
      .string()
      .trim()
      .max(200, { error: 'La dirección no debe superar 200 caracteres.' })
      .nullable()
      .optional(),
  })
  .refine(
    (datos) =>
      datos.nombre !== undefined ||
      datos.identificacion !== undefined ||
      datos.correo !== undefined ||
      datos.telefono !== undefined ||
      datos.direccion !== undefined,
    { error: 'Debes enviar al menos un campo para actualizar.' },
  );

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
    const cliente = await obtenerCliente(id);

    if (!cliente) {
      throw new ErrorHttp(404, 'Cliente no encontrado.', 'CLIENTE_NO_ENCONTRADO');
    }

    return Response.json({ ok: true, datos: cliente }, { status: 200 });
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};

export const PUT: APIRoute = async ({ params, request, locals }) => {
  try {
    requerirRol(locals.usuario, ROLES_CLIENTES);
    const id = obtenerId(params);

    const body: unknown = await request.json().catch(() => null);
    const parsed = reemplazoClienteSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { ok: false, error: 'Datos inválidos.', detalles: z.treeifyError(parsed.error) },
        { status: 400 },
      );
    }

    const cliente = await actualizarCliente(id, parsed.data);

    return Response.json({ ok: true, datos: cliente }, { status: 200 });
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};

export const PATCH: APIRoute = async ({ params, request, locals }) => {
  try {
    requerirRol(locals.usuario, ROLES_CLIENTES);
    const id = obtenerId(params);

    const body: unknown = await request.json().catch(() => null);
    const parsed = actualizarClienteSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { ok: false, error: 'Datos inválidos.', detalles: z.treeifyError(parsed.error) },
        { status: 400 },
      );
    }

    const cliente = await actualizarCliente(id, parsed.data);

    return Response.json({ ok: true, datos: cliente }, { status: 200 });
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};

export const DELETE: APIRoute = async ({ params, locals }) => {
  try {
    requerirRol(locals.usuario, ROLES_CLIENTES);
    const id = obtenerId(params);

    await eliminarCliente(id);

    return new Response(null, { status: 204 });
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};
