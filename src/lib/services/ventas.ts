import { and, eq, gte, inArray, sql } from 'drizzle-orm';
import { getDb } from '@/db/client';
import {
  detalleVenta,
  motocicletas,
  ventas,
  type EstadoMotocicleta,
  type MotocicletaSelect,
} from '@/db/schema';
import { ErrorHttp } from '@/lib/security/errores';
import { obtenerCliente } from './clientes';

export interface ItemVentaEntrada {
  motocicletaId: string;
  cantidad: number;
}

export interface DatosRegistrarVenta {
  clienteId: string;
  items: ItemVentaEntrada[];
}

export type DetalleVentaDetallado = typeof detalleVenta.$inferSelect & {
  motocicleta: MotocicletaSelect | null;
};

export type VentaDetallada = typeof ventas.$inferSelect & {
  detalles: DetalleVentaDetallado[];
};

export type VentaResumen = typeof ventas.$inferSelect & {
  numeroItems: number;
};

export type VentaListadoItem = VentaResumen & {
  clienteNombre: string;
};

interface LineaVenta {
  id: string;
  moto: MotocicletaSelect;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

function redondear(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

async function revertirDescuento(lineas: LineaVenta[], momento: Date): Promise<void> {
  if (lineas.length === 0) {
    return;
  }

  const db = getDb();
  const consultas = lineas.map((linea) =>
    db
      .update(motocicletas)
      .set({
        existencias: sql`${motocicletas.existencias} + ${linea.cantidad}`,
        estado: sql<EstadoMotocicleta>`CASE WHEN ${motocicletas.estado} = 'agotada' THEN 'disponible' ELSE ${motocicletas.estado} END`,
        actualizadoEn: momento,
      })
      .where(eq(motocicletas.id, linea.moto.id)),
  );

  const [primera, ...resto] = consultas;

  if (!primera) {
    return;
  }

  await db.batch([primera, ...resto]);
}

export async function registrarVenta(
  datos: DatosRegistrarVenta,
  vendedorId: string,
): Promise<VentaDetallada> {
  if (datos.items.length === 0) {
    throw new ErrorHttp(
      400,
      'La venta debe incluir al menos una motocicleta.',
      'DETALLE_VACIO',
    );
  }

  const db = getDb();
  const cliente = await obtenerCliente(datos.clienteId);

  if (!cliente) {
    throw new ErrorHttp(404, 'Cliente no encontrado.', 'CLIENTE_NO_ENCONTRADO');
  }

  const ids = datos.items.map((item) => item.motocicletaId);
  const idsUnicos = new Set(ids);

  if (idsUnicos.size !== ids.length) {
    throw new ErrorHttp(
      400,
      'No se puede repetir la misma motocicleta en el detalle de la venta.',
      'DETALLE_DUPLICADO',
    );
  }

  const motos = await db
    .select()
    .from(motocicletas)
    .where(inArray(motocicletas.id, ids));

  const mapaMotos = new Map<string, MotocicletaSelect>();

  for (const moto of motos) {
    mapaMotos.set(moto.id, moto);
  }

  for (const item of datos.items) {
    const moto = mapaMotos.get(item.motocicletaId);

    if (!moto) {
      throw new ErrorHttp(
        404,
        `La motocicleta con identificador "${item.motocicletaId}" no existe.`,
        'MOTOCICLETA_NO_ENCONTRADA',
      );
    }

    if (moto.estado !== 'disponible') {
      throw new ErrorHttp(
        409,
        `La motocicleta ${moto.marca} ${moto.modelo} no se encuentra disponible.`,
        'MOTOCICLETA_NO_DISPONIBLE',
      );
    }

    if (moto.existencias < item.cantidad) {
      throw new ErrorHttp(
        409,
        `No hay existencias suficientes de ${moto.marca} ${moto.modelo} para cubrir la cantidad solicitada.`,
        'STOCK_INSUFICIENTE',
      );
    }
  }

  const ahora = new Date();
  const ventaId = crypto.randomUUID();

  const lineas: LineaVenta[] = datos.items.map((item) => {
    const moto = mapaMotos.get(item.motocicletaId);

    if (!moto) {
      throw new ErrorHttp(
        404,
        `La motocicleta con identificador "${item.motocicletaId}" no existe.`,
        'MOTOCICLETA_NO_ENCONTRADA',
      );
    }

    const precioUnitario = redondear(moto.precio);

    return {
      id: crypto.randomUUID(),
      moto,
      cantidad: item.cantidad,
      precioUnitario,
      subtotal: redondear(precioUnitario * item.cantidad),
    };
  });

  const total = redondear(lineas.reduce((acumulado, linea) => acumulado + linea.subtotal, 0));

  const actualizaciones = lineas.map((linea) =>
    db
      .update(motocicletas)
      .set({
        existencias: sql`${motocicletas.existencias} - ${linea.cantidad}`,
        estado: sql<EstadoMotocicleta>`CASE WHEN ${motocicletas.existencias} - ${linea.cantidad} = 0 THEN 'agotada' ELSE ${motocicletas.estado} END`,
        actualizadoEn: ahora,
      })
      .where(
        and(
          eq(motocicletas.id, linea.moto.id),
          eq(motocicletas.estado, 'disponible'),
          gte(motocicletas.existencias, linea.cantidad),
        ),
      )
      .returning({ id: motocicletas.id, existencias: motocicletas.existencias }),
  );

  const [primeraActualizacion, ...restoActualizaciones] = actualizaciones;

  if (!primeraActualizacion) {
    throw new ErrorHttp(
      400,
      'La venta debe incluir al menos una motocicleta.',
      'DETALLE_VACIO',
    );
  }

  const resultados = await db.batch([primeraActualizacion, ...restoActualizaciones]);
  const lineasActualizadas: LineaVenta[] = [];
  let huboConflicto = false;

  for (const [indice, filas] of resultados.entries()) {
    const linea = lineas[indice];

    if (!linea) {
      continue;
    }

    if (filas.length === 0) {
      huboConflicto = true;
    } else {
      lineasActualizadas.push(linea);
    }
  }

  if (huboConflicto) {
    await revertirDescuento(lineasActualizadas, new Date());

    throw new ErrorHttp(
      409,
      'El inventario cambió durante la operación. Intenta nuevamente.',
      'STOCK_CONFLICTO',
    );
  }

  const insertarVenta = db.insert(ventas).values({
    id: ventaId,
    clienteId: datos.clienteId,
    vendedorId,
    fecha: ahora,
    estado: 'confirmada',
    total,
    creadoEn: ahora,
    actualizadoEn: ahora,
  });

  const insertarDetalles = db.insert(detalleVenta).values(
    lineas.map((linea) => ({
      id: linea.id,
      ventaId,
      motocicletaId: linea.moto.id,
      cantidad: linea.cantidad,
      precioUnitario: linea.precioUnitario,
      subtotal: linea.subtotal,
    })),
  );

  try {
    await db.batch([insertarVenta, insertarDetalles]);
  } catch (error) {
    await revertirDescuento(lineas, new Date());
    console.error('No fue posible registrar la venta en D1:', error);

    throw new ErrorHttp(500, 'No fue posible registrar la venta.', 'VENTA_NO_REGISTRADA');
  }

  return {
    id: ventaId,
    clienteId: datos.clienteId,
    vendedorId,
    fecha: ahora,
    estado: 'confirmada',
    total,
    creadoEn: ahora,
    actualizadoEn: ahora,
    detalles: lineas.map((linea) => ({
      id: linea.id,
      ventaId,
      motocicletaId: linea.moto.id,
      cantidad: linea.cantidad,
      precioUnitario: linea.precioUnitario,
      subtotal: linea.subtotal,
      motocicleta: linea.moto,
    })),
  };
}

export async function consultarVenta(id: string): Promise<VentaDetallada> {
  const venta = await getDb().query.ventas.findFirst({
    where: eq(ventas.id, id),
    with: {
      detalles: {
        with: {
          motocicleta: true,
        },
      },
    },
  });

  if (!venta) {
    throw new ErrorHttp(404, 'Venta no encontrada.', 'VENTA_NO_ENCONTRADA');
  }

  return venta;
}

export async function listarVentasPorCliente(clienteId: string): Promise<VentaResumen[]> {
  const cliente = await obtenerCliente(clienteId);

  if (!cliente) {
    throw new ErrorHttp(404, 'Cliente no encontrado.', 'CLIENTE_NO_ENCONTRADO');
  }

  const filas = await getDb().query.ventas.findMany({
    where: eq(ventas.clienteId, clienteId),
    orderBy: (ventas, { desc }) => [desc(ventas.fecha)],
    with: {
      detalles: {
        columns: { id: true },
      },
    },
  });

  return filas.map((fila) => ({
    id: fila.id,
    clienteId: fila.clienteId,
    vendedorId: fila.vendedorId,
    fecha: fila.fecha,
    estado: fila.estado,
    total: fila.total,
    creadoEn: fila.creadoEn,
    actualizadoEn: fila.actualizadoEn,
    numeroItems: fila.detalles.length,
  }));
}

export async function listarVentas(limite = 25): Promise<VentaListadoItem[]> {
  const filas = await getDb().query.ventas.findMany({
    orderBy: (ventas, { desc }) => [desc(ventas.fecha)],
    limit: limite,
    with: {
      cliente: {
        columns: { nombre: true },
      },
      detalles: {
        columns: { id: true },
      },
    },
  });

  return filas.map((fila) => ({
    id: fila.id,
    clienteId: fila.clienteId,
    vendedorId: fila.vendedorId,
    fecha: fila.fecha,
    estado: fila.estado,
    total: fila.total,
    creadoEn: fila.creadoEn,
    actualizadoEn: fila.actualizadoEn,
    numeroItems: fila.detalles.length,
    clienteNombre: fila.cliente?.nombre ?? 'Cliente eliminado',
  }));
}

export async function anularVenta(id: string): Promise<VentaDetallada> {
  const db = getDb();
  const venta = await consultarVenta(id);

  if (venta.estado !== 'confirmada') {
    throw new ErrorHttp(
      409,
      'Solo es posible anular una venta en estado confirmada.',
      'VENTA_NO_ANULABLE',
    );
  }

  const ahora = new Date();
  const [anulada] = await db
    .update(ventas)
    .set({ estado: 'anulada', actualizadoEn: ahora })
    .where(and(eq(ventas.id, id), eq(ventas.estado, 'confirmada')))
    .returning({ id: ventas.id });

  if (!anulada) {
    throw new ErrorHttp(
      409,
      'La venta cambió de estado durante la operación. Intenta nuevamente.',
      'ESTADO_CONFLICTO',
    );
  }

  const consultas = venta.detalles.map((detalle) =>
    db
      .update(motocicletas)
      .set({
        existencias: sql`${motocicletas.existencias} + ${detalle.cantidad}`,
        estado: sql<EstadoMotocicleta>`CASE WHEN ${motocicletas.estado} = 'agotada' THEN 'disponible' ELSE ${motocicletas.estado} END`,
        actualizadoEn: ahora,
      })
      .where(eq(motocicletas.id, detalle.motocicletaId)),
  );

  const [primera, ...resto] = consultas;

  if (primera) {
    try {
      await db.batch([primera, ...resto]);
    } catch (error) {
      await db
        .update(ventas)
        .set({ estado: 'confirmada', actualizadoEn: new Date() })
        .where(eq(ventas.id, id));

      console.error('No fue posible reponer el inventario al anular la venta:', error);

      throw new ErrorHttp(500, 'No fue posible anular la venta.', 'VENTA_NO_ANULADA');
    }
  }

  return consultarVenta(id);
}
