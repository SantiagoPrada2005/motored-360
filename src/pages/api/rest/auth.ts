import type { APIRoute } from 'astro';
import { z } from 'zod';
import { getAuth } from '@/lib/auth';
import { DURACION_TOKEN_SEGUNDOS, firmarToken } from '@/lib/auth/jwt';
import { construirUsuarioSesion } from '@/lib/auth/session';
import { ErrorHttp, respuestaErrorHttp } from '@/lib/security/errores';

const loginSchema = z.object({
  email: z.email({ error: 'Ingresa un correo electrónico válido.' }),
  password: z.string().min(8, { error: 'La contraseña debe tener al menos 8 caracteres.' }),
});

const respuestaLoginSchema = z.object({
  user: z.object({
    id: z.string().min(1),
    name: z.string().min(1),
    email: z.email(),
    rol: z.string(),
  }),
});

function construirSolicitudLogin(
  request: Request,
  body: { email: string; password: string },
): Request {
  const headers = new Headers({
    'content-type': 'application/json',
    'user-agent': request.headers.get('user-agent') ?? 'MOTORED-360',
  });

  const origin = request.headers.get('origin') ?? new URL(request.url).origin;
  headers.set('origin', origin);

  const ip = request.headers.get('cf-connecting-ip');
  if (ip) {
    headers.set('cf-connecting-ip', ip);
  }

  return new Request(new URL('/api/auth/sign-in/email', request.url), {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body: unknown = await request.json().catch(() => null);
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { ok: false, error: 'Datos inválidos.', detalles: z.treeifyError(parsed.error) },
        { status: 400 },
      );
    }

    const respuesta = await getAuth().handler(construirSolicitudLogin(request, parsed.data));

    if (respuesta.status === 429) {
      throw new ErrorHttp(
        429,
        'Demasiados intentos de inicio de sesión. Espera un momento e inténtalo de nuevo.',
        'DEMASIADOS_INTENTOS',
      );
    }

    if (!respuesta.ok) {
      throw new ErrorHttp(401, 'Correo o contraseña incorrectos.', 'CREDENCIALES_INVALIDAS');
    }

    const datos: unknown = await respuesta.json().catch(() => null);
    const sesion = respuestaLoginSchema.safeParse(datos);

    if (!sesion.success) {
      throw new ErrorHttp(500, 'No fue posible completar el inicio de sesión.');
    }

    const usuario = construirUsuarioSesion({
      id: sesion.data.user.id,
      name: sesion.data.user.name,
      email: sesion.data.user.email,
      rol: sesion.data.user.rol,
    });

    if (!usuario) {
      throw new ErrorHttp(401, 'La cuenta no tiene un rol válido asignado.', 'ROL_INVALIDO');
    }

    const token = await firmarToken(usuario);

    return Response.json(
      {
        ok: true,
        token,
        tipo: 'Bearer',
        expiraEn: DURACION_TOKEN_SEGUNDOS,
        usuario,
      },
      {
        status: 200,
        headers: { 'Cache-Control': 'no-store' },
      },
    );
  } catch (error) {
    return respuestaErrorHttp(error);
  }
};
