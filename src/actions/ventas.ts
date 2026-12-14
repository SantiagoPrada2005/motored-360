import { defineAction } from 'astro:actions';
import { z } from 'zod';
import { fachadaVentas } from '@/lib/integration/fabrica';
import { lanzarActionError } from '@/lib/security/action-error';
import { requerirRol } from '@/lib/security/rbac';
import { listarVentas, listarVentasPorCliente } from '@/lib/services/ventas';

const ROLES_VENTAS = ['administrador', 'vendedor'] as const;

const registrarVentaSchema = z.object({
  clienteId: z.string().trim().min(1, { error: 'Selecciona un cliente.' }),
  fechaCita: z.coerce.date({ error: 'Ingresa una fecha de alistamiento válida.' }).optional(),
  items: z
    .array(
      z.object({
        motocicletaId: z.string().trim().min(1, { error: 'Selecciona una motocicleta.' }),
        cantidad: z.number().int().positive({ error: 'La cantidad debe ser mayor que cero.' }),
      }),
    )
    .min(1, { error: 'Agrega al menos una motocicleta a la venta.' }),
});

export const ventas = {
  listar: defineAction({
    handler: async (_input, context) => {
      try {
        requerirRol(context.locals.usuario, ROLES_VENTAS);
        return await listarVentas();
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),

  registrar: defineAction({
    input: registrarVentaSchema,
    handler: async (input, context) => {
      try {
        const usuario = requerirRol(context.locals.usuario, ROLES_VENTAS);
        return await fachadaVentas.registrarVenta({
          clienteId: input.clienteId,
          vendedorId: usuario.id,
          fechaCita: input.fechaCita,
          items: input.items,
        });
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),

  consultar: defineAction({
    input: z.object({ id: z.string().trim().min(1) }),
    handler: async ({ id }, context) => {
      try {
        requerirRol(context.locals.usuario, ROLES_VENTAS);
        return await fachadaVentas.consultarVenta(id);
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),

  listarPorCliente: defineAction({
    input: z.object({ clienteId: z.string().trim().min(1) }),
    handler: async ({ clienteId }, context) => {
      try {
        requerirRol(context.locals.usuario, ROLES_VENTAS);
        return await listarVentasPorCliente(clienteId);
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),

  anular: defineAction({
    input: z.object({ id: z.string().trim().min(1) }),
    handler: async ({ id }, context) => {
      try {
        requerirRol(context.locals.usuario, ROLES_VENTAS);
        await fachadaVentas.anularVenta(id);
        return await fachadaVentas.consultarVenta(id);
      } catch (error) {
        lanzarActionError(error);
      }
    },
  }),
};
