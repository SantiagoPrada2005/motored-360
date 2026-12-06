import { and, eq, inArray, type SQL } from 'drizzle-orm';
import { getDb } from '@/db/client';
import {
  citas,
  detalleVenta,
  mantenimientos,
  ventas,
  type EstadoMantenimiento,
  type MotocicletaSelect,
} from '@/db/schema';
import { ErrorHttp } from '@/lib/security/errores';
import { obtenerCliente } from './clientes';
import { obtenerMotocicleta } from './inventario';

export type CitaDetallada = typeof citas.$inferSelect & {
  motocicleta: MotocicletaSelect | null;
};

export type MantenimientoDetallado = typeof mantenimientos.$inferSelect & {
  motocicleta: MotocicletaSelect | null;
};

export interface DatosAgendarCita {
  clienteId: string;
  motocicletaId: string;
  fechaProgramada: Date;
  observaciones?: string | undefined;
}

export interface DatosRegistrarServicio {
  motocicletaId: string;
  servicio: string;
  fecha: Date;
  citaId?: string | undefined;
  observaciones?: string | undefined;
}

export type TipoMantenimiento = 'cita' | 'mantenimiento';

export interface DatosActualizarEstado {
  tipo: TipoMantenimiento;
  id: string;
  estado: EstadoMantenimiento;
}

export interface ResultadoActualizarEstado {
  tipo: TipoMantenimiento;
  id: string;
  estado: EstadoMantenimiento;
  actualizadoEn: Date;
}

export interface HistorialMantenimiento {
  clienteId: string;
  citas: CitaDetallada[];
  mantenimientos: MantenimientoDetallado[];
}

function validarTransicion(
  actual: EstadoMantenimiento,
  nuevo: EstadoMantenimiento,
  recurso: string,
): void {
  if (actual === nuevo) {
    throw new ErrorHttp(
      409,
      `El ${recurso} ya se encuentra en estado ${nuevo}.`,
      'SIN_CAMBIOS',
    );
  }

  if (actual === 'finalizada' || actual === 'cancelada') {
    throw new ErrorHttp(
      409,
      `No es posible cambiar el estado de un ${recurso} ${actual}.`,
      'TRANSICION_INVALIDA',
    );
  }
}

export async function agendarCita(
  datos: DatosAgendarCita,
  tecnicoId: string,
): Promise<CitaDetallada> {
  const cliente = await obtenerCliente(datos.clienteId);

  if (!cliente) {
    throw new ErrorHttp(404, 'Cliente no encontrado.', 'CLIENTE_NO_ENCONTRADO');
  }

  const moto = await obtenerMotocicleta(datos.motocicletaId);

  if (!moto) {
    throw new ErrorHttp(
      404,
      'La motocicleta indicada no existe.',
      'MOTOCICLETA_NO_ENCONTRADA',
    );
  }

  const ahora = new Date();
  const [creada] = await getDb()
    .insert(citas)
    .values({
      id: crypto.randomUUID(),
      clienteId: datos.clienteId,
      motocicletaId: datos.motocicletaId,
      tecnicoId,
      fechaProgramada: datos.fechaProgramada,
      estado: 'programada',
      observaciones: datos.observaciones ?? null,
      creadoEn: ahora,
      actualizadoEn: ahora,
    })
    .returning();

  if (!creada) {
    throw new ErrorHttp(500, 'No fue posible agendar la cita.', 'CITA_NO_REGISTRADA');
  }

  return { ...creada, motocicleta: moto };
}

export async function registrarServicio(
  datos: DatosRegistrarServicio,
  tecnicoId: string,
): Promise<MantenimientoDetallado> {
  const db = getDb();
  const moto = await obtenerMotocicleta(datos.motocicletaId);

  if (!moto) {
    throw new ErrorHttp(
      404,
      'La motocicleta indicada no existe.',
      'MOTOCICLETA_NO_ENCONTRADA',
    );
  }

  if (datos.citaId) {
    const [cita] = await db
      .select({
        id: citas.id,
        motocicletaId: citas.motocicletaId,
        estado: citas.estado,
      })
      .from(citas)
      .where(eq(citas.id, datos.citaId))
      .limit(1);

    if (!cita) {
      throw new ErrorHttp(404, 'Cita no encontrada.', 'CITA_NO_ENCONTRADA');
    }

    if (cita.estado === 'cancelada') {
      throw new ErrorHttp(
        409,
        'No es posible registrar un servicio sobre una cita cancelada.',
        'CITA_CANCELADA',
      );
    }

    if (cita.motocicletaId !== datos.motocicletaId) {
      throw new ErrorHttp(
        409,
        'La cita indicada pertenece a otra motocicleta.',
        'CITA_INCOMPATIBLE',
      );
    }
  }

  const ahora = new Date();
  const [creado] = await db
    .insert(mantenimientos)
    .values({
      id: crypto.randomUUID(),
      citaId: datos.citaId ?? null,
      motocicletaId: datos.motocicletaId,
      tecnicoId,
      servicio: datos.servicio,
      fecha: datos.fecha,
      estado: 'finalizada',
      observaciones: datos.observaciones ?? null,
      creadoEn: ahora,
      actualizadoEn: ahora,
    })
    .returning();

  if (!creado) {
    throw new ErrorHttp(
      500,
      'No fue posible registrar el mantenimiento.',
      'MANTENIMIENTO_NO_REGISTRADO',
    );
  }

  return { ...creado, motocicleta: moto };
}

export async function actualizarEstado(
  datos: DatosActualizarEstado,
): Promise<ResultadoActualizarEstado> {
  const db = getDb();
  const ahora = new Date();

  if (datos.tipo === 'cita') {
    const [actual] = await db.select().from(citas).where(eq(citas.id, datos.id)).limit(1);

    if (!actual) {
      throw new ErrorHttp(404, 'Cita no encontrada.', 'CITA_NO_ENCONTRADA');
    }

    validarTransicion(actual.estado, datos.estado, 'la cita');

    const [actualizada] = await db
      .update(citas)
      .set({ estado: datos.estado, actualizadoEn: ahora })
      .where(and(eq(citas.id, datos.id), eq(citas.estado, actual.estado)))
      .returning({
        id: citas.id,
        estado: citas.estado,
        actualizadoEn: citas.actualizadoEn,
      });

    if (!actualizada) {
      throw new ErrorHttp(
        409,
        'La cita cambió de estado durante la operación. Intenta nuevamente.',
        'ESTADO_CONFLICTO',
      );
    }

    return {
      tipo: 'cita',
      id: actualizada.id,
      estado: actualizada.estado,
      actualizadoEn: actualizada.actualizadoEn,
    };
  }

  const [actual] = await db
    .select()
    .from(mantenimientos)
    .where(eq(mantenimientos.id, datos.id))
    .limit(1);

  if (!actual) {
    throw new ErrorHttp(404, 'Mantenimiento no encontrado.', 'MANTENIMIENTO_NO_ENCONTRADO');
  }

  validarTransicion(actual.estado, datos.estado, 'el mantenimiento');

  const [actualizado] = await db
    .update(mantenimientos)
    .set({ estado: datos.estado, actualizadoEn: ahora })
    .where(and(eq(mantenimientos.id, datos.id), eq(mantenimientos.estado, actual.estado)))
    .returning({
      id: mantenimientos.id,
      estado: mantenimientos.estado,
      actualizadoEn: mantenimientos.actualizadoEn,
    });

  if (!actualizado) {
    throw new ErrorHttp(
      409,
      'El mantenimiento cambió de estado durante la operación. Intenta nuevamente.',
      'ESTADO_CONFLICTO',
    );
  }

  return {
    tipo: 'mantenimiento',
    id: actualizado.id,
    estado: actualizado.estado,
    actualizadoEn: actualizado.actualizadoEn,
  };
}

export async function consultarHistorial(
  clienteId: string,
  motocicletaId?: string | undefined,
): Promise<HistorialMantenimiento> {
  const cliente = await obtenerCliente(clienteId);

  if (!cliente) {
    throw new ErrorHttp(404, 'Cliente no encontrado.', 'CLIENTE_NO_ENCONTRADO');
  }

  const db = getDb();
  const condicionesCitas: SQL[] = [eq(citas.clienteId, clienteId)];

  if (motocicletaId) {
    condicionesCitas.push(eq(citas.motocicletaId, motocicletaId));
  }

  const citasCliente = await db.query.citas.findMany({
    where: and(...condicionesCitas),
    orderBy: (citas, { desc }) => [desc(citas.fechaProgramada)],
    with: {
      motocicleta: true,
    },
  });

  const filasVentas = await db
    .select({ motocicletaId: detalleVenta.motocicletaId })
    .from(detalleVenta)
    .innerJoin(ventas, eq(detalleVenta.ventaId, ventas.id))
    .where(eq(ventas.clienteId, clienteId));

  const idsMotos = new Set<string>();

  for (const cita of citasCliente) {
    idsMotos.add(cita.motocicletaId);
  }

  for (const fila of filasVentas) {
    idsMotos.add(fila.motocicletaId);
  }

  const motosHistorial = motocicletaId
    ? [...idsMotos].filter((id) => id === motocicletaId)
    : [...idsMotos];

  if (motosHistorial.length === 0) {
    return { clienteId, citas: citasCliente, mantenimientos: [] };
  }

  const filasMantenimientos = await db.query.mantenimientos.findMany({
    where: inArray(mantenimientos.motocicletaId, motosHistorial),
    orderBy: (mantenimientos, { desc }) => [desc(mantenimientos.fecha)],
    with: {
      motocicleta: true,
    },
  });

  return {
    clienteId,
    citas: citasCliente,
    mantenimientos: filasMantenimientos,
  };
}
