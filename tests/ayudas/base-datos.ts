import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import * as schema from '@/db/schema';

type ClienteLibsql = ReturnType<typeof createClient>;

function crearDb(client: ClienteLibsql) {
  return drizzle(client, { schema });
}

export type DbPrueba = ReturnType<typeof crearDb>;

export interface BaseDatosPrueba {
  db: DbPrueba;
  client: ClienteLibsql;
  cerrar: () => void;
}

async function aplicarMigraciones(client: ClienteLibsql): Promise<void> {
  const directorio = join(process.cwd(), 'drizzle', 'migrations');
  const archivos = readdirSync(directorio)
    .filter((archivo) => archivo.endsWith('.sql'))
    .sort();

  await client.execute('PRAGMA foreign_keys = ON');

  for (const archivo of archivos) {
    const contenido = readFileSync(join(directorio, archivo), 'utf8');
    const sentencias = contenido
      .split('--> statement-breakpoint')
      .map((sentencia) => sentencia.trim())
      .filter((sentencia) => sentencia.length > 0);

    for (const sentencia of sentencias) {
      await client.execute(sentencia);
    }
  }
}

export async function crearBaseDatosPrueba(): Promise<BaseDatosPrueba> {
  const carpeta = mkdtempSync(join(tmpdir(), 'motored360-test-'));
  const client = createClient({ url: `file:${join(carpeta, 'prueba.sqlite')}` });

  try {
    await aplicarMigraciones(client);
  } catch (error) {
    client.close();
    rmSync(carpeta, { recursive: true, force: true });
    throw error;
  }

  return {
    db: crearDb(client),
    client,
    cerrar: () => {
      client.close();
      rmSync(carpeta, { recursive: true, force: true });
    },
  };
}
