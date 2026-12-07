import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { obtenerMotocicleta } from '@/lib/services/inventario';
import {
  anularVenta,
  consultarVenta,
  listarVentasPorCliente,
  registrarVenta,
} from '@/lib/services/ventas';
import { crearBaseDatosPrueba, type BaseDatosPrueba } from '../ayudas/base-datos';
import { usarDb } from '../ayudas/cliente-prueba';
import { IDS, sembrarBase } from '../ayudas/datos';

let base: BaseDatosPrueba;

beforeEach(async () => {
  base = await crearBaseDatosPrueba();
  usarDb(base.db);
  await sembrarBase(base.db);
});

afterEach(() => {
  base.cerrar();
});

describe('servicio de ventas', () => {
  it('registra una venta, calcula el total y descuenta el stock', async () => {
    const venta = await registrarVenta(
      {
        clienteId: IDS.clienteAna,
        items: [
          { motocicletaId: IDS.motoDisponible, cantidad: 2 },
          { motocicletaId: IDS.motoDisponible2, cantidad: 1 },
        ],
      },
      IDS.vendedor,
    );

    expect(venta.estado).toBe('confirmada');
    expect(venta.total).toBe(73_900_000);
    expect(venta.detalles).toHaveLength(2);

    const moto = await obtenerMotocicleta(IDS.motoDisponible);
    expect(moto?.existencias).toBe(2);
  });

  it('rechaza una venta sin detalle', async () => {
    await expect(
      registrarVenta({ clienteId: IDS.clienteAna, items: [] }, IDS.vendedor),
    ).rejects.toMatchObject({ estado: 400, codigo: 'DETALLE_VACIO' });
  });

  it('rechaza motocicletas repetidas en el detalle', async () => {
    await expect(
      registrarVenta(
        {
          clienteId: IDS.clienteAna,
          items: [
            { motocicletaId: IDS.motoDisponible, cantidad: 1 },
            { motocicletaId: IDS.motoDisponible, cantidad: 1 },
          ],
        },
        IDS.vendedor,
      ),
    ).rejects.toMatchObject({ estado: 400, codigo: 'DETALLE_DUPLICADO' });
  });

  it('responde 404 cuando el cliente no existe', async () => {
    await expect(
      registrarVenta(
        {
          clienteId: 'NO-EXISTE',
          items: [{ motocicletaId: IDS.motoDisponible, cantidad: 1 }],
        },
        IDS.vendedor,
      ),
    ).rejects.toMatchObject({ estado: 404, codigo: 'CLIENTE_NO_ENCONTRADO' });
  });

  it('responde 404 cuando la motocicleta no existe', async () => {
    await expect(
      registrarVenta(
        {
          clienteId: IDS.clienteAna,
          items: [{ motocicletaId: 'NO-EXISTE', cantidad: 1 }],
        },
        IDS.vendedor,
      ),
    ).rejects.toMatchObject({ estado: 404, codigo: 'MOTOCICLETA_NO_ENCONTRADA' });
  });

  it('rechaza motocicletas que no están disponibles', async () => {
    await expect(
      registrarVenta(
        {
          clienteId: IDS.clienteAna,
          items: [{ motocicletaId: IDS.motoAgotada, cantidad: 1 }],
        },
        IDS.vendedor,
      ),
    ).rejects.toMatchObject({ estado: 409, codigo: 'MOTOCICLETA_NO_DISPONIBLE' });
  });

  it('rechaza cantidades superiores al stock', async () => {
    await expect(
      registrarVenta(
        {
          clienteId: IDS.clienteAna,
          items: [{ motocicletaId: IDS.motoDisponible, cantidad: 5 }],
        },
        IDS.vendedor,
      ),
    ).rejects.toMatchObject({ estado: 409, codigo: 'STOCK_INSUFICIENTE' });
  });

  it('anula una venta y repone el inventario', async () => {
    const venta = await registrarVenta(
      {
        clienteId: IDS.clienteAna,
        items: [{ motocicletaId: IDS.motoDisponible, cantidad: 2 }],
      },
      IDS.vendedor,
    );

    const anulada = await anularVenta(venta.id);

    expect(anulada.estado).toBe('anulada');

    const moto = await obtenerMotocicleta(IDS.motoDisponible);
    expect(moto?.existencias).toBe(4);
  });

  it('reactiva una motocicleta agotada al anular la venta', async () => {
    const venta = await registrarVenta(
      {
        clienteId: IDS.clienteAna,
        items: [{ motocicletaId: IDS.motoDisponible3, cantidad: 2 }],
      },
      IDS.vendedor,
    );

    const motoAgotada = await obtenerMotocicleta(IDS.motoDisponible3);
    expect(motoAgotada?.existencias).toBe(0);
    expect(motoAgotada?.estado).toBe('agotada');

    await anularVenta(venta.id);

    const motoRestaurada = await obtenerMotocicleta(IDS.motoDisponible3);
    expect(motoRestaurada?.existencias).toBe(2);
    expect(motoRestaurada?.estado).toBe('disponible');
  });

  it('rechaza anular una venta que no está confirmada', async () => {
    const venta = await registrarVenta(
      {
        clienteId: IDS.clienteAna,
        items: [{ motocicletaId: IDS.motoDisponible, cantidad: 1 }],
      },
      IDS.vendedor,
    );

    await anularVenta(venta.id);

    await expect(anularVenta(venta.id)).rejects.toMatchObject({
      estado: 409,
      codigo: 'VENTA_NO_ANULABLE',
    });
  });

  it('responde 404 al consultar una venta inexistente', async () => {
    await expect(consultarVenta('NO-EXISTE')).rejects.toMatchObject({
      estado: 404,
      codigo: 'VENTA_NO_ENCONTRADA',
    });
  });

  it('lista las ventas de un cliente con su número de ítems', async () => {
    await registrarVenta(
      {
        clienteId: IDS.clienteAna,
        items: [
          { motocicletaId: IDS.motoDisponible, cantidad: 1 },
          { motocicletaId: IDS.motoDisponible2, cantidad: 1 },
        ],
      },
      IDS.vendedor,
    );

    const ventasAna = await listarVentasPorCliente(IDS.clienteAna);
    const ventasCarlos = await listarVentasPorCliente(IDS.clienteCarlos);

    expect(ventasAna).toHaveLength(1);
    expect(ventasAna[0]?.numeroItems).toBe(2);
    expect(ventasCarlos).toHaveLength(0);
  });

  it('responde 404 al listar ventas de un cliente inexistente', async () => {
    await expect(listarVentasPorCliente('NO-EXISTE')).rejects.toMatchObject({
      estado: 404,
      codigo: 'CLIENTE_NO_ENCONTRADO',
    });
  });
});
