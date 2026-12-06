import type { Rol } from '@/db/schema';
import type { UsuarioSesion } from '@/lib/auth/session';
import { ErrorHttp } from '@/lib/security/errores';
import { requerirRol } from '@/lib/security/rbac';

export function requerirSesionSoap(
  request: Request,
  usuario: UsuarioSesion | null,
  roles: readonly Rol[],
): UsuarioSesion {
  const authorization = request.headers.get('authorization');

  if (!authorization?.toLowerCase().startsWith('bearer ')) {
    throw new ErrorHttp(
      401,
      'Debes autenticarte con un token Bearer para consumir este servicio.',
      'NO_AUTENTICADO',
    );
  }

  return requerirRol(usuario, roles);
}
