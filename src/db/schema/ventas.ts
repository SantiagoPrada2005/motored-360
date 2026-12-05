import { index, integer, real, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { clientes } from './clientes';
import { motocicletas } from './inventario';
import { user } from './seguridad';

export const ESTADOS_VENTA: readonly ['pendiente', 'confirmada', 'anulada'] = [
  'pendiente',
  'confirmada',
  'anulada',
];
export type EstadoVenta = (typeof ESTADOS_VENTA)[number];

export const ventas = sqliteTable(
  'ventas',
  {
    id: text('id').primaryKey(),
    clienteId: text('cliente_id')
      .notNull()
      .references(() => clientes.id, { onDelete: 'restrict' }),
    vendedorId: text('vendedor_id')
      .notNull()
      .references(() => user.id, { onDelete: 'restrict' }),
    fecha: integer('fecha', { mode: 'timestamp' }).notNull(),
    estado: text('estado', { enum: ESTADOS_VENTA }).notNull().default('pendiente'),
    total: real('total').notNull(),
    creadoEn: integer('creado_en', { mode: 'timestamp' }).notNull(),
    actualizadoEn: integer('actualizado_en', { mode: 'timestamp' }).notNull(),
  },
  (table) => [
    index('ventas_cliente_id_idx').on(table.clienteId),
    index('ventas_vendedor_id_idx').on(table.vendedorId),
    index('ventas_estado_idx').on(table.estado),
    index('ventas_fecha_idx').on(table.fecha),
  ],
);

export const detalleVenta = sqliteTable(
  'detalle_venta',
  {
    id: text('id').primaryKey(),
    ventaId: text('venta_id')
      .notNull()
      .references(() => ventas.id, { onDelete: 'cascade' }),
    motocicletaId: text('motocicleta_id')
      .notNull()
      .references(() => motocicletas.id, { onDelete: 'restrict' }),
    cantidad: integer('cantidad').notNull(),
    precioUnitario: real('precio_unitario').notNull(),
    subtotal: real('subtotal').notNull(),
  },
  (table) => [
    index('detalle_venta_venta_id_idx').on(table.ventaId),
    index('detalle_venta_motocicleta_id_idx').on(table.motocicletaId),
  ],
);

export type VentaSelect = typeof ventas.$inferSelect;
export type VentaInsert = typeof ventas.$inferInsert;
export type DetalleVentaSelect = typeof detalleVenta.$inferSelect;
export type DetalleVentaInsert = typeof detalleVenta.$inferInsert;
