import { env } from 'cloudflare:workers';
import { drizzle } from 'drizzle-orm/d1';
import * as schema from './schema';

function crearDb() {
  return drizzle(env.DB, { schema });
}

type Db = ReturnType<typeof crearDb>;

let instancia: Db | undefined;

export function getDb(): Db {
  instancia ??= crearDb();
  return instancia;
}

export type { Db };
