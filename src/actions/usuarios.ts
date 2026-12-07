import { defineAction } from 'astro:actions';
import { z } from 'zod';
import { ROLES } from '@/db/schema';
import { lanzarActionError } from '@/lib/security/action-error';
import { requerirRol } from '@/lib/security/rbac';
import {
  actualizarUsuario,
  crearUsuario,
  eliminarUsuario,
  listarUsuarios,
} from '@/lib/services/usuarios';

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

const actualizarUsuarioSchema = z.object({
  id: z.string().trim().min(1, { error: 'El identificador es obligatorio.' }),
  name: z.string().trim().min(2).max(120).optional(),
  email: z.email({ error: 'Ingresa un correo electrónico válido.' }).optional(),
  rol: z.enum(ROLES).optional(),
});

export const usuarios = {
  listar: defineAction({
    handler: async (_input, context) => {
      try {
        requerirRol(context.locals.usuario, ['administrador']);
        return await listarUsuarios();
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),

  crear: defineAction({
    input: crearUsuarioSchema,
    handler: async (input, context) => {
      try {
        requerirRol(context.locals.usuario, ['administrador']);
        return await crearUsuario(input);
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),

  actualizar: defineAction({
    input: actualizarUsuarioSchema,
    handler: async ({ id, ...datos }, context) => {
      try {
        requerirRol(context.locals.usuario, ['administrador']);
        return await actualizarUsuario(id, datos);
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),

  eliminar: defineAction({
    input: z.object({ id: z.string().trim().min(1) }),
    handler: async ({ id }, context) => {
      try {
        requerirRol(context.locals.usuario, ['administrador']);
        return await eliminarUsuario(id);
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),
};
