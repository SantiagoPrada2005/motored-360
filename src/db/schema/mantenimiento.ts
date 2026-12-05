import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { clientes } from './clientes';
import { motocicletas } from './inventario';
import { user } from './seguridad';

export const ESTADOS_MANTENIMIENTO: readonly [
  'programada',
  'en_proceso',
  'finalizada',
  'cancelada',
] = ['programada', 'en_proceso', 'finalizada', 'cancelada'];
export type EstadoMantenimiento = (typeof ESTADOS_MANTENIMIENTO)[number];

export const citas = sqliteTable(
  'citas',
  {
    id: text('id').primaryKey(),
    clienteId: text('cliente_id')
      .notNull()
      .references(() => clientes.id, { onDelete: 'restrict' }),
    motocicletaId: text('motocicleta_id')
      .notNull()
      .references(() => motocicletas.id, { onDelete: 'restrict' }),
    tecnicoId: text('tecnico_id').references(() => user.id, { onDelete: 'set null' }),
    fechaProgramada: integer('fecha_programada', { mode: 'timestamp' }).notNull(),
    estado: text('estado', { enum: ESTADOS_MANTENIMIENTO }).notNull().default('programada'),
    observaciones: text('observaciones'),
    creadoEn: integer('creado_en', { mode: 'timestamp' }).notNull(),
    actualizadoEn: integer('actualizado_en', { mode: 'timestamp' }).notNull(),
  },
  (table) => [
    index('citas_cliente_id_idx').on(table.clienteId),
    index('citas_motocicleta_id_idx').on(table.motocicletaId),
    index('citas_tecnico_id_idx').on(table.tecnicoId),
    index('citas_fecha_programada_idx').on(table.fechaProgramada),
    index('citas_estado_idx').on(table.estado),
  ],
);

export const mantenimientos = sqliteTable(
  'mantenimientos',
  {
    id: text('id').primaryKey(),
    citaId: text('cita_id').references(() => citas.id, { onDelete: 'set null' }),
    motocicletaId: text('motocicleta_id')
      .notNull()
      .references(() => motocicletas.id, { onDelete: 'restrict' }),
    tecnicoId: text('tecnico_id')
      .notNull()
      .references(() => user.id, { onDelete: 'restrict' }),
    servicio: text('servicio').notNull(),
    fecha: integer('fecha', { mode: 'timestamp' }).notNull(),
    estado: text('estado', { enum: ESTADOS_MANTENIMIENTO }).notNull().default('finalizada'),
    observaciones: text('observaciones'),
    creadoEn: integer('creado_en', { mode: 'timestamp' }).notNull(),
    actualizadoEn: integer('actualizado_en', { mode: 'timestamp' }).notNull(),
  },
  (table) => [
    index('mantenimientos_cita_id_idx').on(table.citaId),
    index('mantenimientos_motocicleta_id_idx').on(table.motocicletaId),
    index('mantenimientos_tecnico_id_idx').on(table.tecnicoId),
    index('mantenimientos_fecha_idx').on(table.fecha),
    index('mantenimientos_estado_idx').on(table.estado),
  ],
);

export type CitaSelect = typeof citas.$inferSelect;
export type CitaInsert = typeof citas.$inferInsert;
export type MantenimientoSelect = typeof mantenimientos.$inferSelect;
export type MantenimientoInsert = typeof mantenimientos.$inferInsert;
