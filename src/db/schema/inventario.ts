import { index, integer, real, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const ESTADOS_MOTOCICLETA: readonly ['disponible', 'agotada', 'inactiva'] = [
  'disponible',
  'agotada',
  'inactiva',
];
export type EstadoMotocicleta = (typeof ESTADOS_MOTOCICLETA)[number];

export const motocicletas = sqliteTable(
  'motocicletas',
  {
    id: text('id').primaryKey(),
    marca: text('marca').notNull(),
    modelo: text('modelo').notNull(),
    cilindraje: integer('cilindraje').notNull(),
    anio: integer('anio').notNull(),
    precio: real('precio').notNull(),
    existencias: integer('existencias').notNull().default(0),
    estado: text('estado', { enum: ESTADOS_MOTOCICLETA }).notNull().default('disponible'),
    creadoEn: integer('creado_en', { mode: 'timestamp' }).notNull(),
    actualizadoEn: integer('actualizado_en', { mode: 'timestamp' }).notNull(),
  },
  (table) => [
    index('motocicletas_marca_idx').on(table.marca),
    index('motocicletas_modelo_idx').on(table.modelo),
    index('motocicletas_estado_idx').on(table.estado),
  ],
);

export type MotocicletaSelect = typeof motocicletas.$inferSelect;
export type MotocicletaInsert = typeof motocicletas.$inferInsert;
