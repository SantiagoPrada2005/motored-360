import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  actualizarMotocicleta,
  crearMotocicleta,
  descontarStock,
  eliminarMotocicleta,
  listarMotocicletas,
  obtenerMotocicleta,
} from '@/lib/services/inventario';
import { crearBaseDatosPrueba, type BaseDatosPrueba } from '../ayudas/base-datos';
import { usarDb } from '../ayudas/cliente-prueba';
import { IDS, sembrarBase, sembrarCita } from '../ayudas/datos';

let base: BaseDatosPrueba;

beforeEach(async () => {
  base = await crearBaseDatosPrueba();
  usarDb(base.db);
  await sembrarBase(base.db);
});

afterEach(() => {
  base.cerrar();
});

describe('servicio de inventario', () => {
  it('crea una motocicleta con existencias y estado por defecto', async () => {
    const creada = await crearMotocicleta({
      marca: 'KTM',
      modelo: 'Duke 200',
      cilindraje: 200,
      anio: 2026,
      precio: 18_000_000,
    });

    expect(creada.id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
    );
    expect(creada.existencias).toBe(0);
    expect(creada.estado).toBe('disponible');
  });

  it('actualiza campos parciales sin alterar el resto', async () => {
    const actualizada = await actualizarMotocicleta(IDS.motoDisponible, {
      precio: 27_000_000,
    });

    expect(actualizada.precio).toBe(27_000_000);
    expect(actualizada.marca).toBe('Yamaha');
    expect(actualizada.modelo).toBe('MT-03');
  });

  it('responde 404 al actualizar una motocicleta inexistente', async () => {
    await expect(
      actualizarMotocicleta('NO-EXISTE', { precio: 1 }),
    ).rejects.toMatchObject({
      estado: 404,
      codigo: 'MOTOCICLETA_NO_ENCONTRADA',
    });
  });

  it('descuenta existencias sin agotar la motocicleta', async () => {
    const resultado = await descontarStock(IDS.motoDisponible, 1);

    expect(resultado.existencias).toBe(3);
    expect(resultado.estado).toBe('disponible');
  });

  it('marca la motocicleta como agotada al llegar a cero', async () => {
    const resultado = await descontarStock(IDS.motoDisponible2, 6);

    expect(resultado.existencias).toBe(0);
    expect(resultado.estado).toBe('agotada');
  });

  it('rechaza cantidades no válidas', async () => {
    await expect(descontarStock(IDS.motoDisponible, 0)).rejects.toMatchObject({
      estado: 400,
      codigo: 'CANTIDAD_INVALIDA',
    });
  });

  it('rechaza stock insuficiente', async () => {
    await expect(descontarStock(IDS.motoDisponible, 5)).rejects.toMatchObject({
      estado: 409,
      codigo: 'STOCK_INSUFICIENTE',
    });
  });

  it('rechaza motocicletas no disponibles', async () => {
    await expect(descontarStock(IDS.motoAgotada, 1)).rejects.toMatchObject({
      estado: 409,
      codigo: 'MOTOCICLETA_NO_DISPONIBLE',
    });
  });

  it('responde 404 al descontar stock de una motocicleta inexistente', async () => {
    await expect(descontarStock('NO-EXISTE', 1)).rejects.toMatchObject({
      estado: 404,
      codigo: 'MOTOCICLETA_NO_ENCONTRADA',
    });
  });

  it('elimina una motocicleta sin relaciones', async () => {
    await eliminarMotocicleta(IDS.motoInactiva);

    expect(await obtenerMotocicleta(IDS.motoInactiva)).toBeNull();
  });

  it('no elimina una motocicleta con citas asociadas', async () => {
    await sembrarCita(base.db, {
      id: 'CIT-PRUEBA-001',
      clienteId: IDS.clienteAna,
      motocicletaId: IDS.motoDisponible,
    });

    await expect(eliminarMotocicleta(IDS.motoDisponible)).rejects.toMatchObject({
      estado: 409,
      codigo: 'MOTOCICLETA_EN_USO',
    });
  });

  it('responde 404 al eliminar una motocicleta inexistente', async () => {
    await expect(eliminarMotocicleta('NO-EXISTE')).rejects.toMatchObject({
      estado: 404,
      codigo: 'MOTOCICLETA_NO_ENCONTRADA',
    });
  });

  it('filtra por marca, estado y disponibilidad', async () => {
    const yamaha = await listarMotocicletas({ marca: 'Yamaha' });
    const disponibles = await listarMotocicletas({ disponible: true });
    const agotadas = await listarMotocicletas({ estado: 'agotada' });

    expect(yamaha).toHaveLength(2);
    expect(disponibles).toHaveLength(3);
    expect(agotadas).toHaveLength(1);
  });

  it('trata los comodines de SQL como texto literal en los filtros', async () => {
    const resultado = await listarMotocicletas({ marca: "%' OR 1=1 --" });

    expect(resultado).toHaveLength(0);
  });
});
