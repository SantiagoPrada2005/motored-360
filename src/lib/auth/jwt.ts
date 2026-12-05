import { signJWT, verifyJWT } from 'better-auth/crypto';
import { env } from 'cloudflare:workers';
import { z } from 'zod';
import { ROLES } from '@/db/schema';
import type { UsuarioSesion } from './session';

export const DURACION_TOKEN_SEGUNDOS = 60 * 60;

const jwtPayloadSchema = z.object({
  sub: z.string().min(1),
  email: z.email(),
  nombre: z.string().min(1),
  rol: z.enum(ROLES),
  iat: z.number().optional(),
  exp: z.number().optional(),
});

export type JwtPayload = z.infer<typeof jwtPayloadSchema>;

function obtenerSecreto(): string {
  const secreto = env.JWT_SECRET;

  if (!secreto) {
    throw new Error('JWT_SECRET no está configurado.');
  }

  return secreto;
}

export async function firmarToken(usuario: UsuarioSesion): Promise<string> {
  return signJWT(
    {
      sub: usuario.id,
      email: usuario.email,
      nombre: usuario.name,
      rol: usuario.rol,
    },
    obtenerSecreto(),
    DURACION_TOKEN_SEGUNDOS,
  );
}

export async function verificarToken(token: string): Promise<JwtPayload | null> {
  const payload = await verifyJWT<unknown>(token, obtenerSecreto());
  const parsed = jwtPayloadSchema.safeParse(payload);

  return parsed.success ? parsed.data : null;
}
