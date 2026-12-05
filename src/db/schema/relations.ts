import { relations } from 'drizzle-orm';
import { clientes } from './clientes';
import { motocicletas } from './inventario';
import { citas, mantenimientos } from './mantenimiento';
import { account, session, user } from './seguridad';
import { detalleVenta, ventas } from './ventas';

export const motocicletasRelations = relations(motocicletas, ({ many }) => ({
  detallesVenta: many(detalleVenta),
  citas: many(citas),
  mantenimientos: many(mantenimientos),
}));

export const clientesRelations = relations(clientes, ({ many }) => ({
  ventas: many(ventas),
  citas: many(citas),
}));

export const ventasRelations = relations(ventas, ({ one, many }) => ({
  cliente: one(clientes, {
    fields: [ventas.clienteId],
    references: [clientes.id],
  }),
  vendedor: one(user, {
    fields: [ventas.vendedorId],
    references: [user.id],
    relationName: 'ventaVendedor',
  }),
  detalles: many(detalleVenta),
}));

export const detalleVentaRelations = relations(detalleVenta, ({ one }) => ({
  venta: one(ventas, {
    fields: [detalleVenta.ventaId],
    references: [ventas.id],
  }),
  motocicleta: one(motocicletas, {
    fields: [detalleVenta.motocicletaId],
    references: [motocicletas.id],
  }),
}));

export const citasRelations = relations(citas, ({ one, many }) => ({
  cliente: one(clientes, {
    fields: [citas.clienteId],
    references: [clientes.id],
  }),
  motocicleta: one(motocicletas, {
    fields: [citas.motocicletaId],
    references: [motocicletas.id],
  }),
  tecnico: one(user, {
    fields: [citas.tecnicoId],
    references: [user.id],
    relationName: 'citaTecnico',
  }),
  mantenimientos: many(mantenimientos),
}));

export const mantenimientosRelations = relations(mantenimientos, ({ one }) => ({
  cita: one(citas, {
    fields: [mantenimientos.citaId],
    references: [citas.id],
  }),
  motocicleta: one(motocicletas, {
    fields: [mantenimientos.motocicletaId],
    references: [motocicletas.id],
  }),
  tecnico: one(user, {
    fields: [mantenimientos.tecnicoId],
    references: [user.id],
    relationName: 'mantenimientoTecnico',
  }),
}));

export const userRelations = relations(user, ({ many }) => ({
  sesiones: many(session),
  cuentas: many(account),
  ventasVendidas: many(ventas, { relationName: 'ventaVendedor' }),
  citasAsignadas: many(citas, { relationName: 'citaTecnico' }),
  mantenimientosRealizados: many(mantenimientos, { relationName: 'mantenimientoTecnico' }),
}));

export const sessionRelations = relations(session, ({ one }) => ({
  usuario: one(user, {
    fields: [session.userId],
    references: [user.id],
  }),
}));

export const accountRelations = relations(account, ({ one }) => ({
  usuario: one(user, {
    fields: [account.userId],
    references: [user.id],
  }),
}));
