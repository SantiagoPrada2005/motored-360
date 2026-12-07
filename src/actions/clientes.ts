import { defineAction } from 'astro:actions';
import { z } from 'zod';
import { lanzarActionError } from '@/lib/security/action-error';
import { requerirRol } from '@/lib/security/rbac';
import {
  actualizarCliente,
  crearCliente,
  eliminarCliente,
  listarClientes,
  listarComprasCliente,
} from '@/lib/services/clientes';

const ROLES_CLIENTES = ['administrador', 'vendedor'] as const;

const crearSchema = z.object({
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

const actualizarSchema = crearSchema.partial().extend({
  id: z.string().trim().min(1, { error: 'El identificador es obligatorio.' }),
});

export const clientes = {
  listar: defineAction({
    handler: async (_input, context) => {
      try {
        requerirRol(context.locals.usuario, ROLES_CLIENTES);
        return await listarClientes();
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),

  crear: defineAction({
    input: crearSchema,
    handler: async (input, context) => {
      try {
        requerirRol(context.locals.usuario, ROLES_CLIENTES);
        return await crearCliente(input);
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),

  actualizar: defineAction({
    input: actualizarSchema,
    handler: async ({ id, ...datos }, context) => {
      try {
        requerirRol(context.locals.usuario, ROLES_CLIENTES);
        return await actualizarCliente(id, datos);
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),

  eliminar: defineAction({
    input: z.object({ id: z.string().trim().min(1) }),
    handler: async ({ id }, context) => {
      try {
        requerirRol(context.locals.usuario, ROLES_CLIENTES);
        return await eliminarCliente(id);
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),

  compras: defineAction({
    input: z.object({ clienteId: z.string().trim().min(1) }),
    handler: async ({ clienteId }, context) => {
      try {
        requerirRol(context.locals.usuario, ROLES_CLIENTES);
        return await listarComprasCliente(clienteId);
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),
};
