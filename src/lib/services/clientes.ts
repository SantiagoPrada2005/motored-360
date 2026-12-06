import { and, eq, ne } from 'drizzle-orm';
import { getDb } from '@/db/client';
import {
  citas,
  clientes,
  ventas,
  type ClienteInsert,
  type ClienteSelect,
} from '@/db/schema';
import { ErrorHttp } from '@/lib/security/errores';

export type DatosCrearCliente = Pick<
  ClienteInsert,
  'nombre' | 'identificacion' | 'correo' | 'telefono' | 'direccion'
>;

export type DatosActualizarCliente = {
  [Campo in keyof DatosCrearCliente]?: DatosCrearCliente[Campo] | undefined;
};

function esErrorDeIdentificacionDuplicada(error: unknown): boolean {
  return error instanceof Error && error.message.includes('UNIQUE constraint failed');
}

export async function listarClientes(): Promise<ClienteSelect[]> {
  return getDb().select().from(clientes).orderBy(clientes.nombre);
}

export async function obtenerCliente(id: string): Promise<ClienteSelect | null> {
  const [cliente] = await getDb()
    .select()
    .from(clientes)
    .where(eq(clientes.id, id))
    .limit(1);

  return cliente ?? null;
}

export async function crearCliente(datos: DatosCrearCliente): Promise<ClienteSelect> {
  const db = getDb();

  const [existente] = await db
    .select({ id: clientes.id })
    .from(clientes)
    .where(eq(clientes.identificacion, datos.identificacion))
    .limit(1);

  if (existente) {
    throw new ErrorHttp(
      409,
      'Ya existe un cliente registrado con esa identificación.',
      'IDENTIFICACION_DUPLICADA',
    );
  }

  const ahora = new Date();

  try {
    const [creado] = await db
      .insert(clientes)
      .values({
        id: crypto.randomUUID(),
        nombre: datos.nombre,
        identificacion: datos.identificacion,
        correo: datos.correo.toLowerCase(),
        telefono: datos.telefono,
        direccion: datos.direccion ?? null,
        creadoEn: ahora,
        actualizadoEn: ahora,
      })
      .returning();

    if (!creado) {
      throw new ErrorHttp(500, 'No fue posible registrar el cliente.');
    }

    return creado;
  } catch (error) {
    if (error instanceof ErrorHttp) {
      throw error;
    }

    if (esErrorDeIdentificacionDuplicada(error)) {
      throw new ErrorHttp(
        409,
        'Ya existe un cliente registrado con esa identificación.',
        'IDENTIFICACION_DUPLICADA',
      );
    }

    throw error;
  }
}

export async function actualizarCliente(
  id: string,
  datos: DatosActualizarCliente,
): Promise<ClienteSelect> {
  const db = getDb();
  const existente = await obtenerCliente(id);

  if (!existente) {
    throw new ErrorHttp(404, 'Cliente no encontrado.', 'CLIENTE_NO_ENCONTRADO');
  }

  if (
    datos.identificacion !== undefined &&
    datos.identificacion !== existente.identificacion
  ) {
    const [duplicado] = await db
      .select({ id: clientes.id })
      .from(clientes)
      .where(
        and(
          eq(clientes.identificacion, datos.identificacion),
          ne(clientes.id, id),
        ),
      )
      .limit(1);

    if (duplicado) {
      throw new ErrorHttp(
        409,
        'Ya existe otro cliente registrado con esa identificación.',
        'IDENTIFICACION_DUPLICADA',
      );
    }
  }

  const cambios: DatosActualizarCliente & { actualizadoEn: Date } = {
    actualizadoEn: new Date(),
  };

  if (datos.nombre !== undefined) {
    cambios.nombre = datos.nombre;
  }

  if (datos.identificacion !== undefined) {
    cambios.identificacion = datos.identificacion;
  }

  if (datos.correo !== undefined) {
    cambios.correo = datos.correo.toLowerCase();
  }

  if (datos.telefono !== undefined) {
    cambios.telefono = datos.telefono;
  }

  if (datos.direccion !== undefined) {
    cambios.direccion = datos.direccion;
  }

  try {
    const [actualizado] = await db
      .update(clientes)
      .set(cambios)
      .where(eq(clientes.id, id))
      .returning();

    if (!actualizado) {
      throw new ErrorHttp(404, 'Cliente no encontrado.', 'CLIENTE_NO_ENCONTRADO');
    }

    return actualizado;
  } catch (error) {
    if (error instanceof ErrorHttp) {
      throw error;
    }

    if (esErrorDeIdentificacionDuplicada(error)) {
      throw new ErrorHttp(
        409,
        'Ya existe otro cliente registrado con esa identificación.',
        'IDENTIFICACION_DUPLICADA',
      );
    }

    throw error;
  }
}

export async function eliminarCliente(id: string): Promise<void> {
  const db = getDb();
  const existente = await obtenerCliente(id);

  if (!existente) {
    throw new ErrorHttp(404, 'Cliente no encontrado.', 'CLIENTE_NO_ENCONTRADO');
  }

  const [venta] = await db
    .select({ id: ventas.id })
    .from(ventas)
    .where(eq(ventas.clienteId, id))
    .limit(1);

  const [cita] = await db
    .select({ id: citas.id })
    .from(citas)
    .where(eq(citas.clienteId, id))
    .limit(1);

  if (venta || cita) {
    throw new ErrorHttp(
      409,
      'No se puede eliminar el cliente porque tiene ventas o citas asociadas.',
      'CLIENTE_EN_USO',
    );
  }

  await db.delete(clientes).where(eq(clientes.id, id));
}

export async function listarComprasCliente(clienteId: string) {
  const db = getDb();

  const [existente] = await db
    .select({ id: clientes.id })
    .from(clientes)
    .where(eq(clientes.id, clienteId))
    .limit(1);

  if (!existente) {
    throw new ErrorHttp(404, 'Cliente no encontrado.', 'CLIENTE_NO_ENCONTRADO');
  }

  return db.query.ventas.findMany({
    where: eq(ventas.clienteId, clienteId),
    orderBy: (ventas, { desc }) => [desc(ventas.fecha)],
    with: {
      detalles: {
        with: {
          motocicleta: true,
        },
      },
    },
  });
}
