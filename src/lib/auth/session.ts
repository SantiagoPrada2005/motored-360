import { ROLES, type Rol, type UserSelect } from '@/db/schema';

export type UsuarioSesion = Pick<UserSelect, 'id' | 'name' | 'email' | 'rol'>;

export function esRol(valor: unknown): valor is Rol {
  return typeof valor === 'string' && ROLES.some((rol) => rol === valor);
}

export function construirUsuarioSesion(datos: {
  id: string;
  name: string;
  email: string;
  rol: unknown;
}): UsuarioSesion | null {
  if (!esRol(datos.rol)) {
    return null;
  }

  return {
    id: datos.id,
    name: datos.name,
    email: datos.email,
    rol: datos.rol,
  };
}
