import { and, eq, gt, gte, like, lte, ne, or, type SQL } from 'drizzle-orm';
import { getDb } from '@/db/client';
import {
  citas,
  detalleVenta,
  mantenimientos,
  motocicletas,
  type EstadoMotocicleta,
  type MotocicletaInsert,
  type MotocicletaSelect,
} from '@/db/schema';
import { ErrorHttp } from '@/lib/security/errores';

export interface FiltrosInventario {
  marca?: string | undefined;
  modelo?: string | undefined;
  estado?: EstadoMotocicleta | undefined;
  anio?: number | undefined;
  cilindraje?: number | undefined;
  precioMin?: number | undefined;
  precioMax?: number | undefined;
  disponible?: boolean | undefined;
}

export type DatosCrearMotocicleta = Pick<
  MotocicletaInsert,
  'marca' | 'modelo' | 'cilindraje' | 'anio' | 'precio' | 'existencias' | 'estado'
>;

export type DatosActualizarMotocicleta = {
  [Campo in keyof DatosCrearMotocicleta]?: DatosCrearMotocicleta[Campo] | undefined;
};

export async function listarMotocicletas(
  filtros: FiltrosInventario = {},
): Promise<MotocicletaSelect[]> {
  const condiciones: SQL[] = [];

  if (filtros.marca !== undefined) {
    condiciones.push(like(motocicletas.marca, `%${filtros.marca}%`));
  }

  if (filtros.modelo !== undefined) {
    condiciones.push(like(motocicletas.modelo, `%${filtros.modelo}%`));
  }

  if (filtros.estado !== undefined) {
    condiciones.push(eq(motocicletas.estado, filtros.estado));
  }

  if (filtros.anio !== undefined) {
    condiciones.push(eq(motocicletas.anio, filtros.anio));
  }

  if (filtros.cilindraje !== undefined) {
    condiciones.push(eq(motocicletas.cilindraje, filtros.cilindraje));
  }

  if (filtros.precioMin !== undefined) {
    condiciones.push(gte(motocicletas.precio, filtros.precioMin));
  }

  if (filtros.precioMax !== undefined) {
    condiciones.push(lte(motocicletas.precio, filtros.precioMax));
  }

  if (filtros.disponible === true) {
    condiciones.push(eq(motocicletas.estado, 'disponible'));
    condiciones.push(gt(motocicletas.existencias, 0));
  } else if (filtros.disponible === false) {
    const noDisponible = or(
      ne(motocicletas.estado, 'disponible'),
      lte(motocicletas.existencias, 0),
    );

    if (noDisponible) {
      condiciones.push(noDisponible);
    }
  }

  return getDb()
    .select()
    .from(motocicletas)
    .where(and(...condiciones))
    .orderBy(motocicletas.marca, motocicletas.modelo);
}

export async function obtenerMotocicleta(id: string): Promise<MotocicletaSelect | null> {
  const [moto] = await getDb()
    .select()
    .from(motocicletas)
    .where(eq(motocicletas.id, id))
    .limit(1);

  return moto ?? null;
}

export async function crearMotocicleta(
  datos: DatosCrearMotocicleta,
): Promise<MotocicletaSelect> {
  const ahora = new Date();

  const [creada] = await getDb()
    .insert(motocicletas)
    .values({
      id: crypto.randomUUID(),
      marca: datos.marca,
      modelo: datos.modelo,
      cilindraje: datos.cilindraje,
      anio: datos.anio,
      precio: datos.precio,
      existencias: datos.existencias ?? 0,
      estado: datos.estado ?? 'disponible',
      creadoEn: ahora,
      actualizadoEn: ahora,
    })
    .returning();

  if (!creada) {
    throw new ErrorHttp(500, 'No fue posible registrar la motocicleta.');
  }

  return creada;
}

export async function actualizarMotocicleta(
  id: string,
  datos: DatosActualizarMotocicleta,
): Promise<MotocicletaSelect> {
  const existente = await obtenerMotocicleta(id);

  if (!existente) {
    throw new ErrorHttp(404, 'Motocicleta no encontrada.', 'MOTOCICLETA_NO_ENCONTRADA');
  }

  const cambios: DatosActualizarMotocicleta & { actualizadoEn: Date } = {
    actualizadoEn: new Date(),
  };

  if (datos.marca !== undefined) {
    cambios.marca = datos.marca;
  }

  if (datos.modelo !== undefined) {
    cambios.modelo = datos.modelo;
  }

  if (datos.cilindraje !== undefined) {
    cambios.cilindraje = datos.cilindraje;
  }

  if (datos.anio !== undefined) {
    cambios.anio = datos.anio;
  }

  if (datos.precio !== undefined) {
    cambios.precio = datos.precio;
  }

  if (datos.existencias !== undefined) {
    cambios.existencias = datos.existencias;
  }

  if (datos.estado !== undefined) {
    cambios.estado = datos.estado;
  }

  const [actualizada] = await getDb()
    .update(motocicletas)
    .set(cambios)
    .where(eq(motocicletas.id, id))
    .returning();

  if (!actualizada) {
    throw new ErrorHttp(404, 'Motocicleta no encontrada.', 'MOTOCICLETA_NO_ENCONTRADA');
  }

  return actualizada;
}

export async function eliminarMotocicleta(id: string): Promise<void> {
  const db = getDb();
  const existente = await obtenerMotocicleta(id);

  if (!existente) {
    throw new ErrorHttp(404, 'Motocicleta no encontrada.', 'MOTOCICLETA_NO_ENCONTRADA');
  }

  const [detalle] = await db
    .select({ id: detalleVenta.id })
    .from(detalleVenta)
    .where(eq(detalleVenta.motocicletaId, id))
    .limit(1);

  const [cita] = await db
    .select({ id: citas.id })
    .from(citas)
    .where(eq(citas.motocicletaId, id))
    .limit(1);

  const [mantenimiento] = await db
    .select({ id: mantenimientos.id })
    .from(mantenimientos)
    .where(eq(mantenimientos.motocicletaId, id))
    .limit(1);

  if (detalle || cita || mantenimiento) {
    throw new ErrorHttp(
      409,
      'No se puede eliminar la motocicleta porque tiene ventas, citas o mantenimientos asociados.',
      'MOTOCICLETA_EN_USO',
    );
  }

  await db.delete(motocicletas).where(eq(motocicletas.id, id));
}

export async function descontarStock(
  id: string,
  cantidad: number,
): Promise<MotocicletaSelect> {
  if (!Number.isInteger(cantidad) || cantidad <= 0) {
    throw new ErrorHttp(
      400,
      'La cantidad debe ser un número entero mayor que cero.',
      'CANTIDAD_INVALIDA',
    );
  }

  const moto = await obtenerMotocicleta(id);

  if (!moto) {
    throw new ErrorHttp(404, 'Motocicleta no encontrada.', 'MOTOCICLETA_NO_ENCONTRADA');
  }

  if (moto.estado !== 'disponible') {
    throw new ErrorHttp(
      409,
      'La motocicleta seleccionada no se encuentra disponible en inventario.',
      'MOTOCICLETA_NO_DISPONIBLE',
    );
  }

  if (moto.existencias < cantidad) {
    throw new ErrorHttp(
      409,
      'No hay existencias suficientes para cubrir la cantidad solicitada.',
      'STOCK_INSUFICIENTE',
    );
  }

  const nuevasExistencias = moto.existencias - cantidad;

  const [actualizada] = await getDb()
    .update(motocicletas)
    .set({
      existencias: nuevasExistencias,
      estado: nuevasExistencias === 0 ? 'agotada' : moto.estado,
      actualizadoEn: new Date(),
    })
    .where(
      and(
        eq(motocicletas.id, id),
        eq(motocicletas.existencias, moto.existencias),
        eq(motocicletas.estado, 'disponible'),
      ),
    )
    .returning();

  if (!actualizada) {
    throw new ErrorHttp(
      409,
      'El inventario cambió durante la operación. Intenta nuevamente.',
      'STOCK_CONFLICTO',
    );
  }

  return actualizada;
}
