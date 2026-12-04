import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const clientes = sqliteTable(
  'clientes',
  {
    id: text('id').primaryKey(),
    nombre: text('nombre').notNull(),
    identificacion: text('identificacion').notNull().unique(),
    correo: text('correo').notNull(),
    telefono: text('telefono').notNull(),
    direccion: text('direccion'),
    creadoEn: integer('creado_en', { mode: 'timestamp' }).notNull(),
    actualizadoEn: integer('actualizado_en', { mode: 'timestamp' }).notNull(),
  },
  (table) => [
    index('clientes_correo_idx').on(table.correo),
    index('clientes_nombre_idx').on(table.nombre),
  ],
);

export type ClienteSelect = typeof clientes.$inferSelect;
export type ClienteInsert = typeof clientes.$inferInsert;
