import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  actualizarCliente,
  crearCliente,
  eliminarCliente,
  listarClientes,
  listarComprasCliente,
  obtenerCliente,
} from '@/lib/services/clientes';
import { registrarVenta } from '@/lib/services/ventas';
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

describe('servicio de clientes', () => {
  it('crea un cliente y normaliza el correo a minúsculas', async () => {
    const cliente = await crearCliente({
      nombre: 'Nuevo Cliente',
      identificacion: '1000000001',
      correo: 'NUEVO.Cliente@Example.COM',
      telefono: '3000000000',
      direccion: null,
    });

    expect(cliente.correo).toBe('nuevo.cliente@example.com');
    expect(cliente.identificacion).toBe('1000000001');
  });

  it('rechaza una identificación duplicada al crear', async () => {
    await expect(
      crearCliente({
        nombre: 'Duplicado',
        identificacion: '1098765432',
        correo: 'duplicado@example.com',
        telefono: '3000000000',
        direccion: null,
      }),
    ).rejects.toMatchObject({ estado: 409, codigo: 'IDENTIFICACION_DUPLICADA' });
  });

  it('actualiza campos parciales sin alterar el resto', async () => {
    const actualizado = await actualizarCliente(IDS.clienteCarlos, {
      telefono: '3111111111',
    });

    expect(actualizado.telefono).toBe('3111111111');
    expect(actualizado.nombre).toBe('Carlos Andres Ruiz');
  });

  it('responde 404 al actualizar un cliente inexistente', async () => {
    await expect(
      actualizarCliente('NO-EXISTE', { telefono: '3000000000' }),
    ).rejects.toMatchObject({ estado: 404, codigo: 'CLIENTE_NO_ENCONTRADO' });
  });

  it('rechaza cambiar la identificación a la de otro cliente', async () => {
    await expect(
      actualizarCliente(IDS.clienteCarlos, { identificacion: '1098765432' }),
    ).rejects.toMatchObject({ estado: 409, codigo: 'IDENTIFICACION_DUPLICADA' });
  });

  it('elimina un cliente sin relaciones', async () => {
    await eliminarCliente(IDS.clienteLaura);

    expect(await obtenerCliente(IDS.clienteLaura)).toBeNull();
  });

  it('no elimina un cliente con citas asociadas', async () => {
    await sembrarCita(base.db, {
      id: 'CIT-CLIENTE-001',
      clienteId: IDS.clienteLaura,
      motocicletaId: IDS.motoDisponible,
    });

    await expect(eliminarCliente(IDS.clienteLaura)).rejects.toMatchObject({
      estado: 409,
      codigo: 'CLIENTE_EN_USO',
    });
  });

  it('no elimina un cliente con ventas asociadas', async () => {
    await registrarVenta(
      {
        clienteId: IDS.clienteAna,
        items: [{ motocicletaId: IDS.motoDisponible, cantidad: 1 }],
      },
      IDS.vendedor,
    );

    await expect(eliminarCliente(IDS.clienteAna)).rejects.toMatchObject({
      estado: 409,
      codigo: 'CLIENTE_EN_USO',
    });
  });

  it('responde 404 al eliminar un cliente inexistente', async () => {
    await expect(eliminarCliente('NO-EXISTE')).rejects.toMatchObject({
      estado: 404,
      codigo: 'CLIENTE_NO_ENCONTRADO',
    });
  });

  it('lista los clientes ordenados por nombre', async () => {
    const clientes = await listarClientes();

    expect(clientes.map((cliente) => cliente.nombre)).toEqual([
      'Ana Maria Gomez',
      'Carlos Andres Ruiz',
      'Laura Sofia Martinez',
    ]);
  });

  it('lista las compras de un cliente', async () => {
    await registrarVenta(
      {
        clienteId: IDS.clienteAna,
        items: [{ motocicletaId: IDS.motoDisponible, cantidad: 1 }],
      },
      IDS.vendedor,
    );

    const compras = await listarComprasCliente(IDS.clienteAna);

    expect(compras).toHaveLength(1);
    expect(compras[0]?.detalles).toHaveLength(1);
  });

  it('responde 404 al listar compras de un cliente inexistente', async () => {
    await expect(listarComprasCliente('NO-EXISTE')).rejects.toMatchObject({
      estado: 404,
      codigo: 'CLIENTE_NO_ENCONTRADO',
    });
  });
});
