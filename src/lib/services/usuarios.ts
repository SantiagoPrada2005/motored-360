import { and, eq, ne } from 'drizzle-orm';
import { hashPassword } from 'better-auth/crypto';
import { getDb } from '@/db/client';
import {
  account,
  mantenimientos,
  user,
  ventas,
  type Rol,
  type UserSelect,
} from '@/db/schema';
import { ErrorHttp } from '@/lib/security/errores';

export type UsuarioPublico = Pick<
  UserSelect,
  'id' | 'name' | 'email' | 'rol' | 'createdAt' | 'updatedAt'
>;

export interface DatosCrearUsuario {
  name: string;
  email: string;
  password: string;
  rol: Rol;
}

export interface DatosActualizarUsuario {
  name?: string | undefined;
  email?: string | undefined;
  rol?: Rol | undefined;
}

const columnasPublicas = {
  id: user.id,
  name: user.name,
  email: user.email,
  rol: user.rol,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
};

export async function listarUsuarios(): Promise<UsuarioPublico[]> {
  return getDb().select(columnasPublicas).from(user).orderBy(user.name);
}

export async function obtenerUsuario(id: string): Promise<UsuarioPublico | null> {
  const [encontrado] = await getDb()
    .select(columnasPublicas)
    .from(user)
    .where(eq(user.id, id))
    .limit(1);

  return encontrado ?? null;
}

export async function crearUsuario(datos: DatosCrearUsuario): Promise<UsuarioPublico> {
  const db = getDb();
  const email = datos.email.toLowerCase();
  const [existente] = await db
    .select({ id: user.id })
    .from(user)
    .where(eq(user.email, email))
    .limit(1);

  if (existente) {
    throw new ErrorHttp(
      409,
      'Ya existe un usuario registrado con ese correo electrónico.',
      'CORREO_DUPLICADO',
    );
  }

  const ahora = new Date();
  const id = crypto.randomUUID();
  const password = await hashPassword(datos.password);

  try {
    await db.batch([
      db.insert(user).values({
        id,
        name: datos.name,
        email,
        emailVerified: false,
        rol: datos.rol,
        createdAt: ahora,
        updatedAt: ahora,
      }),
      db.insert(account).values({
        id: crypto.randomUUID(),
        accountId: id,
        providerId: 'credential',
        userId: id,
        password,
        createdAt: ahora,
        updatedAt: ahora,
      }),
    ]);
  } catch (error) {
    if (error instanceof Error && error.message.includes('UNIQUE constraint failed')) {
      throw new ErrorHttp(
        409,
        'Ya existe un usuario registrado con ese correo electrónico.',
        'CORREO_DUPLICADO',
      );
    }

    throw error;
  }

  const creado = await obtenerUsuario(id);

  if (!creado) {
    throw new ErrorHttp(500, 'No fue posible registrar el usuario.');
  }

  return creado;
}

export async function actualizarUsuario(
  id: string,
  datos: DatosActualizarUsuario,
): Promise<UsuarioPublico> {
  const db = getDb();
  const [existente] = await db
    .select({ id: user.id })
    .from(user)
    .where(eq(user.id, id))
    .limit(1);

  if (!existente) {
    throw new ErrorHttp(404, 'Usuario no encontrado.', 'USUARIO_NO_ENCONTRADO');
  }

  const cambios: Partial<Pick<UserSelect, 'name' | 'email' | 'rol'>> & { updatedAt: Date } = {
    updatedAt: new Date(),
  };

  if (datos.name !== undefined) {
    cambios.name = datos.name;
  }

  if (datos.email !== undefined) {
    const email = datos.email.toLowerCase();
    const [duplicado] = await db
      .select({ id: user.id })
      .from(user)
      .where(and(eq(user.email, email), ne(user.id, id)))
      .limit(1);

    if (duplicado) {
      throw new ErrorHttp(
        409,
        'Ya existe otro usuario registrado con ese correo electrónico.',
        'CORREO_DUPLICADO',
      );
    }

    cambios.email = email;
  }

  if (datos.rol !== undefined) {
    cambios.rol = datos.rol;
  }

  try {
    await db.update(user).set(cambios).where(eq(user.id, id));
  } catch (error) {
    if (error instanceof Error && error.message.includes('UNIQUE constraint failed')) {
      throw new ErrorHttp(
        409,
        'Ya existe otro usuario registrado con ese correo electrónico.',
        'CORREO_DUPLICADO',
      );
    }

    throw error;
  }

  const actualizado = await obtenerUsuario(id);

  if (!actualizado) {
    throw new ErrorHttp(404, 'Usuario no encontrado.', 'USUARIO_NO_ENCONTRADO');
  }

  return actualizado;
}

export async function eliminarUsuario(id: string): Promise<void> {
  const db = getDb();
  const [existente] = await db
    .select({ id: user.id })
    .from(user)
    .where(eq(user.id, id))
    .limit(1);

  if (!existente) {
    throw new ErrorHttp(404, 'Usuario no encontrado.', 'USUARIO_NO_ENCONTRADO');
  }

  const [venta] = await db
    .select({ id: ventas.id })
    .from(ventas)
    .where(eq(ventas.vendedorId, id))
    .limit(1);

  const [mantenimiento] = await db
    .select({ id: mantenimientos.id })
    .from(mantenimientos)
    .where(eq(mantenimientos.tecnicoId, id))
    .limit(1);

  if (venta || mantenimiento) {
    throw new ErrorHttp(
      409,
      'No se puede eliminar el usuario porque tiene ventas o mantenimientos asociados.',
      'USUARIO_EN_USO',
    );
  }

  await db.delete(user).where(eq(user.id, id));
}
