import { describe, expect, it } from 'vitest';
import { ROLES, type Rol } from '@/db/schema';
import { construirUsuarioSesion, esRol } from '@/lib/auth/session';
import type { UsuarioSesion } from '@/lib/auth/session';
import { ErrorHttp, respuestaErrorHttp } from '@/lib/security/errores';
import {
  PERMISOS,
  PERMISOS_POR_ROL,
  requerirAutenticacion,
  requerirRol,
  tienePermiso,
  type Permiso,
} from '@/lib/security/rbac';
import { requerirSesionSoap } from '@/lib/soap/autenticacion';

const USUARIOS: Record<Rol, UsuarioSesion> = {
  administrador: {
    id: 'USR-ADMIN-001',
    name: 'Administrador',
    email: 'admin@motored360.local',
    rol: 'administrador',
  },
  vendedor: {
    id: 'USR-VEND-001',
    name: 'Vendedor',
    email: 'vendedor@motored360.local',
    rol: 'vendedor',
  },
  tecnico: {
    id: 'USR-TEC-001',
    name: 'Tecnico',
    email: 'tecnico@motored360.local',
    rol: 'tecnico',
  },
};

const PERMISOS_ESPERADOS: Record<Rol, readonly Permiso[]> = {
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

function solicitudConToken(): Request {
  return new Request('http://localhost/api/soap/ventas', {
    method: 'POST',
    headers: { authorization: 'Bearer token-de-prueba' },
    body: '',
  });
}

describe('control de acceso basado en roles', () => {
  it('mantiene la matriz de permisos por rol', () => {
    expect(PERMISOS_POR_ROL).toEqual(PERMISOS_ESPERADOS);

    for (const rol of ROLES) {
      for (const permiso of PERMISOS) {
        expect(tienePermiso(rol, permiso)).toBe(
          PERMISOS_ESPERADOS[rol].includes(permiso),
        );
      }
    }
  });

  it('responde 401 cuando no hay usuario autenticado', () => {
    expect(() => requerirAutenticacion(null)).toThrow(
      expect.objectContaining({ estado: 401, codigo: 'NO_AUTENTICADO' }),
    );
  });

  it('devuelve el usuario autenticado cuando existe', () => {
    expect(requerirAutenticacion(USUARIOS.vendedor)).toBe(USUARIOS.vendedor);
  });

  it('responde 403 cuando el rol no está autorizado', () => {
    expect(() =>
      requerirRol(USUARIOS.vendedor, ['administrador']),
    ).toThrow(expect.objectContaining({ estado: 403, codigo: 'SIN_PERMISO' }));
  });

  it('permite el acceso cuando el rol está autorizado', () => {
    expect(requerirRol(USUARIOS.administrador, ['administrador'])).toBe(
      USUARIOS.administrador,
    );
  });

  it('exige token Bearer en los servicios SOAP', () => {
    expect(() =>
      requerirSesionSoap(
        new Request('http://localhost/api/soap/ventas', { method: 'POST', body: '' }),
        USUARIOS.vendedor,
        ['vendedor'],
      ),
    ).toThrow(expect.objectContaining({ estado: 401, codigo: 'NO_AUTENTICADO' }));
  });

  it('exige un usuario resuelto aunque exista el token', () => {
    expect(() =>
      requerirSesionSoap(solicitudConToken(), null, ['vendedor']),
    ).toThrow(expect.objectContaining({ estado: 401, codigo: 'NO_AUTENTICADO' }));
  });

  it('rechaza en SOAP un rol sin permiso', () => {
    expect(() =>
      requerirSesionSoap(solicitudConToken(), USUARIOS.tecnico, [
        'vendedor',
        'administrador',
      ]),
    ).toThrow(expect.objectContaining({ estado: 403, codigo: 'SIN_PERMISO' }));
  });

  it('permite en SOAP un rol autorizado', () => {
    expect(
      requerirSesionSoap(solicitudConToken(), USUARIOS.vendedor, [
        'vendedor',
        'administrador',
      ]),
    ).toBe(USUARIOS.vendedor);
  });

  it('valida y construye el usuario de sesión', () => {
    expect(esRol('vendedor')).toBe(true);
    expect(esRol('invitado')).toBe(false);
    expect(
      construirUsuarioSesion({
        id: 'USR-1',
        name: 'Usuario',
        email: 'usuario@motored360.local',
        rol: 'tecnico',
      }),
    ).toMatchObject({ id: 'USR-1', rol: 'tecnico' });
    expect(
      construirUsuarioSesion({
        id: 'USR-1',
        name: 'Usuario',
        email: 'usuario@motored360.local',
        rol: 'invitado',
      }),
    ).toBeNull();
  });

  it('mapea los errores HTTP a respuestas REST controladas', async () => {
    const conocida = respuestaErrorHttp(
      new ErrorHttp(403, 'No tienes permisos.', 'SIN_PERMISO'),
    );
    const inesperada = respuestaErrorHttp(new Error('boom'));

    expect(conocida.status).toBe(403);
    await expect(conocida.json()).resolves.toMatchObject({
      ok: false,
      error: 'No tienes permisos.',
      codigo: 'SIN_PERMISO',
    });

    expect(inesperada.status).toBe(500);
    await expect(inesperada.json()).resolves.toMatchObject({
      ok: false,
      error: 'Ocurrió un error inesperado. Intenta nuevamente.',
    });
  });
});
