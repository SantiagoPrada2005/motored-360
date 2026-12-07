import { defineAction } from 'astro:actions';
import { z } from 'zod';
import { ESTADOS_MANTENIMIENTO } from '@/db/schema';
import { lanzarActionError } from '@/lib/security/action-error';
import { requerirRol } from '@/lib/security/rbac';
import {
  actualizarEstado,
  agendarCita,
  consultarHistorial,
  registrarServicio,
} from '@/lib/services/mantenimiento';

const ROLES_MANTENIMIENTO = ['administrador', 'tecnico'] as const;

const agendarCitaSchema = z.object({
  clienteId: z.string().trim().min(1, { error: 'Selecciona un cliente.' }),
  motocicletaId: z.string().trim().min(1, { error: 'Selecciona una motocicleta.' }),
  fechaProgramada: z.coerce.date({ error: 'Ingresa una fecha programada válida.' }),
  observaciones: z
    .string()
    .trim()
    .max(500, { error: 'Las observaciones no deben superar 500 caracteres.' })
    .optional(),
});

const registrarServicioSchema = z.object({
  motocicletaId: z.string().trim().min(1, { error: 'Selecciona una motocicleta.' }),
  servicio: z
    .string()
    .trim()
    .min(3, { error: 'Describe el servicio realizado (mínimo 3 caracteres).' })
    .max(240, { error: 'La descripción no debe superar 240 caracteres.' }),
  fecha: z.coerce.date({ error: 'Ingresa una fecha válida.' }),
  citaId: z.string().trim().min(1).optional(),
  observaciones: z
    .string()
    .trim()
    .max(500, { error: 'Las observaciones no deben superar 500 caracteres.' })
    .optional(),
});

const actualizarEstadoSchema = z.object({
  tipo: z.enum(['cita', 'mantenimiento']),
  id: z.string().trim().min(1, { error: 'El identificador es obligatorio.' }),
  estado: z.enum(ESTADOS_MANTENIMIENTO, { error: 'Estado de mantenimiento inválido.' }),
});

export const mantenimiento = {
  agendarCita: defineAction({
    input: agendarCitaSchema,
    handler: async (input, context) => {
      try {
        const usuario = requerirRol(context.locals.usuario, ROLES_MANTENIMIENTO);
        return await agendarCita(input, usuario.id);
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),

  registrarServicio: defineAction({
    input: registrarServicioSchema,
    handler: async (input, context) => {
      try {
        const usuario = requerirRol(context.locals.usuario, ROLES_MANTENIMIENTO);
        return await registrarServicio(input, usuario.id);
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),

  actualizarEstado: defineAction({
    input: actualizarEstadoSchema,
    handler: async (input, context) => {
      try {
        requerirRol(context.locals.usuario, ROLES_MANTENIMIENTO);
        return await actualizarEstado(input);
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),

  consultarHistorial: defineAction({
    input: z.object({
      clienteId: z.string().trim().min(1, { error: 'Selecciona un cliente.' }),
      motocicletaId: z.string().trim().min(1).optional(),
    }),
    handler: async ({ clienteId, motocicletaId }, context) => {
      try {
        requerirRol(context.locals.usuario, ROLES_MANTENIMIENTO);
        return await consultarHistorial(clienteId, motocicletaId);
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),
};
