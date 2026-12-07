import type { DbPrueba } from './base-datos';

let instancia: DbPrueba | undefined;

export function usarDb(db: DbPrueba): void {
  instancia = db;
}

export function getDb(): DbPrueba {
  if (!instancia) {
    throw new Error('La base de datos de pruebas no ha sido inicializada.');
  }

  return instancia;
}
