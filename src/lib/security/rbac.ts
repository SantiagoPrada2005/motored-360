import type { Rol } from '@/db/schema';
import type { UsuarioSesion } from '@/lib/auth/session';
import { ErrorHttp } from './errores';

export const PERMISOS = [
  'usuarios:leer',
  'usuarios:escribir',
  'inventario:leer',
  'inventario:escribir',
  'clientes:leer',
  'clientes:escribir',
  'ventas:leer',
  'ventas:escribir',
  'mantenimiento:leer',
  'mantenimiento:escribir',
] as const;

export type Permiso = (typeof PERMISOS)[number];

export const PERMISOS_POR_ROL: Record<Rol, readonly Permiso[]> = {
  administrador: PERMISOS,
  vendedor: [
    'inventario:leer',
    'inventario:escribir',
    'clientes:leer',
    'clientes:escribir',
    'ventas:leer',
    'ventas:escribir',
  ],
  tecnico: ['inventario:leer', 'mantenimiento:leer', 'mantenimiento:escribir'],
};

export function tienePermiso(rol: Rol, permiso: Permiso): boolean {
  return PERMISOS_POR_ROL[rol].includes(permiso);
}

export function requerirAutenticacion(usuario: UsuarioSesion | null): UsuarioSesion {
  if (!usuario) {
    throw new ErrorHttp(401, 'Debes iniciar sesión para realizar esta operación.', 'NO_AUTENTICADO');
  }

  return usuario;
}

export function requerirRol(
  usuario: UsuarioSesion | null,
  roles: readonly Rol[],
): UsuarioSesion {
  const autenticado = requerirAutenticacion(usuario);

  if (!roles.includes(autenticado.rol)) {
    throw new ErrorHttp(403, 'No tienes permisos para realizar esta operación.', 'SIN_PERMISO');
  }

  return autenticado;
}
