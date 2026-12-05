import { defineMiddleware } from 'astro:middleware';
import { eq } from 'drizzle-orm';
import { getDb } from '@/db/client';
import { user } from '@/db/schema';
import { getAuth } from '@/lib/auth';
import { verificarToken } from '@/lib/auth/jwt';
import { construirUsuarioSesion } from '@/lib/auth/session';
import { ErrorHttp, respuestaErrorHttp } from '@/lib/security/errores';

const PREFIJOS_ESTATICOS = [
  '/_astro/',
  '/favicon',
  '/icons/',
  '/robots.txt',
  '/manifest.webmanifest',
];

const PREFIJOS_SIN_SESION = ['/api/auth'];

const METODOS_MUTANTES = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

function esRutaEstatica(pathname: string): boolean {
  return PREFIJOS_ESTATICOS.some((prefijo) => pathname.startsWith(prefijo));
}

function esRutaSinSesion(pathname: string): boolean {
  return PREFIJOS_SIN_SESION.some((prefijo) => pathname.startsWith(prefijo));
}

function validarOrigen(request: Request, url: URL): void {
  if (!url.pathname.startsWith('/api/rest/')) {
    return;
  }

  if (!METODOS_MUTANTES.has(request.method)) {
    return;
  }

  const origen = request.headers.get('origin');

  if (!origen) {
    return;
  }

  if (origen !== url.origin) {
    throw new ErrorHttp(403, 'El origen de la solicitud no está permitido.', 'ORIGEN_NO_PERMITIDO');
  }
}

export const onRequest = defineMiddleware(async (context, next) => {
  context.locals.usuario = null;

  if (esRutaEstatica(context.url.pathname) || esRutaSinSesion(context.url.pathname)) {
    return next();
  }

  try {
    validarOrigen(context.request, context.url);
  } catch (error) {
    return respuestaErrorHttp(error);
  }

  const authorization = context.request.headers.get('authorization');
  const tieneCookies = context.request.headers.has('cookie');

  if (!authorization && !tieneCookies) {
    return next();
  }

  try {
    if (authorization?.toLowerCase().startsWith('bearer ')) {
      const token = authorization.slice(7).trim();

      if (token.split('.').length === 3) {
        const payload = await verificarToken(token);

        if (payload) {
          const [fila] = await getDb()
            .select({ id: user.id, name: user.name, email: user.email, rol: user.rol })
            .from(user)
            .where(eq(user.id, payload.sub))
            .limit(1);

          if (fila) {
            context.locals.usuario = fila;
          }
        }

        return next();
      }
    }

    const sesion = await getAuth().api.getSession({ headers: context.request.headers });

    if (sesion) {
      const usuario = construirUsuarioSesion({
        id: sesion.user.id,
        name: sesion.user.name,
        email: sesion.user.email,
        rol: sesion.user.rol,
      });

      if (usuario) {
        context.locals.usuario = usuario;
      }
    }
  } catch {
    context.locals.usuario = null;
  }

  return next();
});
