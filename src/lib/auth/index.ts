import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { bearer } from 'better-auth/plugins';
import { env } from 'cloudflare:workers';
import { getDb } from '@/db/client';
import { account, session, user, verification } from '@/db/schema';

function crearAuth() {
  const secret = env.BETTER_AUTH_SECRET;

  if (!secret) {
    throw new Error('BETTER_AUTH_SECRET no está configurado.');
  }

  return betterAuth({
    baseURL: env.BETTER_AUTH_URL ?? 'http://localhost:4321',
    secret,
    database: drizzleAdapter(getDb(), {
      provider: 'sqlite',
      schema: { user, session, account, verification },
    }),
    emailAndPassword: {
      enabled: true,
    },
    user: {
      additionalFields: {
        rol: {
          type: 'string',
          required: false,
          defaultValue: 'vendedor',
          input: false,
        },
      },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 7,
      updateAge: 60 * 60 * 24,
    },
    plugins: [bearer()],
  });
}

type Auth = ReturnType<typeof crearAuth>;

let instancia: Auth | undefined;

export function getAuth(): Auth {
  instancia ??= crearAuth();
  return instancia;
}
