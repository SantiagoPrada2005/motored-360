import { defineAction } from 'astro:actions';
import { z } from 'zod';
import { ESTADOS_MOTOCICLETA, ROLES } from '@/db/schema';
import { lanzarActionError } from '@/lib/security/action-error';
import { requerirRol } from '@/lib/security/rbac';
import {
  actualizarMotocicleta,
  crearMotocicleta,
  eliminarMotocicleta,
  listarMotocicletas,
} from '@/lib/services/inventario';

const filtrosSchema = z
  .object({
    marca: z.string().trim().min(1).max(80).optional(),
    modelo: z.string().trim().min(1).max(120).optional(),
    estado: z.enum(ESTADOS_MOTOCICLETA).optional(),
    disponible: z.boolean().optional(),
  })
  .optional();

const crearSchema = z.object({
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
    .positive({ error: 'El cilindraje debe ser mayor que cero.' }),
  anio: z
    .number()
    .int()
    .min(1900, { error: 'El año debe ser mayor o igual a 1900.' })
    .max(2100, { error: 'El año debe ser menor o igual a 2100.' }),
  precio: z.number().positive({ error: 'El precio debe ser mayor que cero.' }),
  existencias: z.number().int().min(0, { error: 'Las existencias no pueden ser negativas.' }).optional(),
  estado: z.enum(ESTADOS_MOTOCICLETA).optional(),
});

const actualizarSchema = crearSchema.partial().extend({
  id: z.string().trim().min(1, { error: 'El identificador es obligatorio.' }),
});

const ROLES_ESCRITURA_INVENTARIO = ['administrador', 'vendedor'] as const;

export const inventario = {
  listar: defineAction({
    input: filtrosSchema,
    handler: async (input, context) => {
      try {
        requerirRol(context.locals.usuario, ROLES);
        return await listarMotocicletas(input ?? {});
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),

  crear: defineAction({
    input: crearSchema,
    handler: async (input, context) => {
      try {
        requerirRol(context.locals.usuario, ROLES_ESCRITURA_INVENTARIO);
        return await crearMotocicleta(input);
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),

  actualizar: defineAction({
    input: actualizarSchema,
    handler: async ({ id, ...datos }, context) => {
      try {
        requerirRol(context.locals.usuario, ROLES_ESCRITURA_INVENTARIO);
        return await actualizarMotocicleta(id, datos);
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),

  eliminar: defineAction({
    input: z.object({ id: z.string().trim().min(1) }),
    handler: async ({ id }, context) => {
      try {
        requerirRol(context.locals.usuario, ROLES_ESCRITURA_INVENTARIO);
        return await eliminarMotocicleta(id);
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),
};
