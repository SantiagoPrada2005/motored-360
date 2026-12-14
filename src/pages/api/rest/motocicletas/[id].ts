import type { APIRoute } from 'astro';
import { z } from 'zod';
import { ESTADOS_MOTOCICLETA, ROLES } from '@/db/schema';
import { ErrorHttp, respuestaErrorHttp } from '@/lib/security/errores';
import { requerirRol } from '@/lib/security/rbac';
import {
  actualizarMotocicleta,
  eliminarMotocicleta,
  obtenerMotocicleta,
} from '@/lib/services/inventario';

const reemplazoMotocicletaSchema = z.object({
  marca: z
    .string()
    .trim()
    .min(1, { error: 'La marca es obligatoria.' })
    .max(80, { error: 'La marca no debe superar 80 caracteres.' }),
  modelo: z
    .string()
    .trim()
    .min(1, { error: 'El modelo es obligatorio.' })
    .max(120, { error: 'El modelo no debe superar 120 caracteres.' }),
  cilindraje: z
    .number()
    .int()
    .positive({ error: 'El cilindraje debe ser un número entero mayor que cero.' }),
  anio: z
    .number()
    .int()
    .min(1900, { error: 'El año debe ser mayor o igual a 1900.' })
    .max(2100, { error: 'El año debe ser menor o igual a 2100.' }),
  precio: z.number().positive({ error: 'El precio debe ser mayor que cero.' }),
  existencias: z
    .number()
    .int()
    .min(0, { error: 'Las existencias no pueden ser negativas.' }),
  estado: z.enum(ESTADOS_MOTOCICLETA, {
    error: 'El estado debe ser disponible, agotada o inactiva.',
  }),
});

const actualizarMotocicletaSchema = z
  .object({
    marca: z
      .string()
      .trim()
      .min(1, { error: 'La marca es obligatoria.' })
      .max(80, { error: 'La marca no debe superar 80 caracteres.' })
      .optional(),
    modelo: z
      .string()
      .trim()
      .min(1, { error: 'El modelo es obligatorio.' })
      .max(120, { error: 'El modelo no debe superar 120 caracteres.' })
      .optional(),
    cilindraje: z
      .number()
      .int()
      .positive({ error: 'El cilindraje debe ser un número entero mayor que cero.' })
      .optional(),
    anio: z
      .number()
      .int()
      .min(1900, { error: 'El año debe ser mayor o igual a 1900.' })
      .max(2100, { error: 'El año debe ser menor o igual a 2100.' })
      .optional(),
    precio: z.number().positive({ error: 'El precio debe ser mayor que cero.' }).optional(),
    existencias: z
      .number()
      .int()
      .min(0, { error: 'Las existencias no pueden ser negativas.' })
      .optional(),
    estado: z
      .enum(ESTADOS_MOTOCICLETA, {
        error: 'El estado debe ser disponible, agotada o inactiva.',
      })
      .optional(),
  })
  .refine(
    (datos) =>
      datos.marca !== undefined ||
      datos.modelo !== undefined ||
      datos.cilindraje !== undefined ||
      datos.anio !== undefined ||
      datos.precio !== undefined ||
      datos.existencias !== undefined ||
      datos.estado !== undefined,
    { error: 'Debes enviar al menos un campo para actualizar.' },
  );

function obtenerId(params: Record<string, string | undefined>): string {
  const id = params.id;

  if (!id) {
    throw new ErrorHttp(400, 'Identificador de motocicleta inválido.', 'ID_INVALIDO');
  }

  return id;
}

export const GET: APIRoute = async ({ params, locals }) => {
  try {
    requerirRol(locals.usuario, ROLES);
    const id = obtenerId(params);
    const motocicleta = await obtenerMotocicleta(id);

    if (!motocicleta) {
      throw new ErrorHttp(404, 'Motocicleta no encontrada.', 'MOTOCICLETA_NO_ENCONTRADA');
    }

    return Response.json({ ok: true, datos: motocicleta }, { status: 200 });
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};

export const PUT: APIRoute = async ({ params, request, locals }) => {
  try {
    requerirRol(locals.usuario, ['administrador', 'vendedor']);
    const id = obtenerId(params);

    const body: unknown = await request.json().catch(() => null);
    const parsed = reemplazoMotocicletaSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { ok: false, error: 'Datos inválidos.', detalles: z.treeifyError(parsed.error) },
        { status: 400 },
      );
    }

    const motocicleta = await actualizarMotocicleta(id, parsed.data);

    return Response.json({ ok: true, datos: motocicleta }, { status: 200 });
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};

export const PATCH: APIRoute = async ({ params, request, locals }) => {
  try {
    requerirRol(locals.usuario, ['administrador', 'vendedor']);
    const id = obtenerId(params);

    const body: unknown = await request.json().catch(() => null);
    const parsed = actualizarMotocicletaSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { ok: false, error: 'Datos inválidos.', detalles: z.treeifyError(parsed.error) },
        { status: 400 },
      );
    }

    const motocicleta = await actualizarMotocicleta(id, parsed.data);

    return Response.json({ ok: true, datos: motocicleta }, { status: 200 });
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};

export const DELETE: APIRoute = async ({ params, locals }) => {
  try {
    requerirRol(locals.usuario, ['administrador', 'vendedor']);
    const id = obtenerId(params);

    await eliminarMotocicleta(id);

    return new Response(null, { status: 204 });
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};
