import type { APIRoute } from 'astro';
import { z } from 'zod';
import { ESTADOS_MOTOCICLETA, ROLES } from '@/db/schema';
import { respuestaErrorHttp } from '@/lib/security/errores';
import { requerirRol } from '@/lib/security/rbac';
import { crearMotocicleta, listarMotocicletas } from '@/lib/services/inventario';

const filtrosSchema = z
  .object({
    marca: z
      .string()
      .trim()
      .min(1, { error: 'La marca del filtro no puede estar vacía.' })
      .max(80, { error: 'La marca del filtro no debe superar 80 caracteres.' })
      .optional(),
    modelo: z
      .string()
      .trim()
      .min(1, { error: 'El modelo del filtro no puede estar vacío.' })
      .max(120, { error: 'El modelo del filtro no debe superar 120 caracteres.' })
      .optional(),
    estado: z
      .enum(ESTADOS_MOTOCICLETA, {
        error: 'El estado debe ser disponible, agotada o inactiva.',
      })
      .optional(),
    anio: z.coerce
      .number()
      .int()
      .min(1900, { error: 'El año debe ser mayor o igual a 1900.' })
      .max(2100, { error: 'El año debe ser menor o igual a 2100.' })
      .optional(),
    cilindraje: z.coerce
      .number()
      .int()
      .positive({ error: 'El cilindraje debe ser mayor que cero.' })
      .optional(),
    precioMin: z.coerce
      .number()
      .nonnegative({ error: 'El precio mínimo no puede ser negativo.' })
      .optional(),
    precioMax: z.coerce
      .number()
      .nonnegative({ error: 'El precio máximo no puede ser negativo.' })
      .optional(),
    disponible: z
      .enum(['true', 'false'], { error: 'El filtro disponible debe ser true o false.' })
      .transform((valor) => valor === 'true')
      .optional(),
  })
  .refine(
    (datos) =>
      datos.precioMin === undefined ||
      datos.precioMax === undefined ||
      datos.precioMin <= datos.precioMax,
    { error: 'El precio mínimo no puede ser mayor que el precio máximo.' },
  );

const crearMotocicletaSchema = z.object({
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
    .min(0, { error: 'Las existencias no pueden ser negativas.' })
    .optional(),
  estado: z
    .enum(ESTADOS_MOTOCICLETA, {
      error: 'El estado debe ser disponible, agotada o inactiva.',
    })
    .optional(),
});

export const GET: APIRoute = async ({ locals, url }) => {
  try {
    requerirRol(locals.usuario, ROLES);

    const parsed = filtrosSchema.safeParse(Object.fromEntries(url.searchParams));

    if (!parsed.success) {
      return Response.json(
        { ok: false, error: 'Filtros inválidos.', detalles: z.treeifyError(parsed.error) },
        { status: 400 },
      );
    }

    const motocicletas = await listarMotocicletas(parsed.data);

    return Response.json({ ok: true, datos: motocicletas }, { status: 200 });
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    requerirRol(locals.usuario, ['administrador', 'vendedor']);

    const body: unknown = await request.json().catch(() => null);
    const parsed = crearMotocicletaSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { ok: false, error: 'Datos inválidos.', detalles: z.treeifyError(parsed.error) },
        { status: 400 },
      );
    }

    const motocicleta = await crearMotocicleta(parsed.data);

    return Response.json({ ok: true, datos: motocicleta }, { status: 201 });
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};
