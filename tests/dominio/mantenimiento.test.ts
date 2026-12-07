import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  actualizarEstado,
  agendarCita,
  consultarHistorial,
  registrarServicio,
} from '@/lib/services/mantenimiento';
import { crearBaseDatosPrueba, type BaseDatosPrueba } from '../ayudas/base-datos';
import { usarDb } from '../ayudas/cliente-prueba';
import {
  IDS,
  sembrarBase,
  sembrarCita,
  sembrarMantenimiento,
} from '../ayudas/datos';

let base: BaseDatosPrueba;

beforeEach(async () => {
  base = await crearBaseDatosPrueba();
  usarDb(base.db);
  await sembrarBase(base.db);
});

afterEach(() => {
  base.cerrar();
});

const FECHA = new Date('2026-03-01T09:00:00Z');

describe('servicio de mantenimiento', () => {
  it('agenda una cita para un cliente y una motocicleta existentes', async () => {
    const cita = await agendarCita(
      {
        clienteId: IDS.clienteAna,
        motocicletaId: IDS.motoDisponible,
        fechaProgramada: FECHA,
        observaciones: 'Primer mantenimiento',
      },
      IDS.tecnico,
    );

    expect(cita.estado).toBe('programada');
    expect(cita.clienteId).toBe(IDS.clienteAna);
    expect(cita.motocicleta?.id).toBe(IDS.motoDisponible);
  });

  it('responde 404 al agendar para un cliente inexistente', async () => {
    await expect(
      agendarCita(
        {
          clienteId: 'NO-EXISTE',
          motocicletaId: IDS.motoDisponible,
          fechaProgramada: FECHA,
        },
        IDS.tecnico,
      ),
    ).rejects.toMatchObject({ estado: 404, codigo: 'CLIENTE_NO_ENCONTRADO' });
  });

  it('responde 404 al agendar para una motocicleta inexistente', async () => {
    await expect(
      agendarCita(
        {
          clienteId: IDS.clienteAna,
          motocicletaId: 'NO-EXISTE',
          fechaProgramada: FECHA,
        },
        IDS.tecnico,
      ),
    ).rejects.toMatchObject({ estado: 404, codigo: 'MOTOCICLETA_NO_ENCONTRADA' });
  });

  it('registra un servicio sin cita asociada', async () => {
    const mantenimiento = await registrarServicio(
      {
        motocicletaId: IDS.motoDisponible,
        servicio: 'Cambio de aceite',
        fecha: FECHA,
      },
      IDS.tecnico,
    );

    expect(mantenimiento.estado).toBe('finalizada');
    expect(mantenimiento.citaId).toBeNull();
    expect(mantenimiento.motocicleta?.id).toBe(IDS.motoDisponible);
  });

  it('registra un servicio asociado a una cita programada', async () => {
    const cita = await agendarCita(
      {
        clienteId: IDS.clienteAna,
        motocicletaId: IDS.motoDisponible,
        fechaProgramada: FECHA,
      },
      IDS.tecnico,
    );

    const mantenimiento = await registrarServicio(
      {
        motocicletaId: IDS.motoDisponible,
        servicio: 'Revisión general',
        fecha: FECHA,
        citaId: cita.id,
      },
      IDS.tecnico,
    );

    expect(mantenimiento.citaId).toBe(cita.id);
  });

  it('responde 404 cuando la cita indicada no existe', async () => {
    await expect(
      registrarServicio(
        {
          motocicletaId: IDS.motoDisponible,
          servicio: 'Revisión general',
          fecha: FECHA,
          citaId: 'NO-EXISTE',
        },
        IDS.tecnico,
      ),
    ).rejects.toMatchObject({ estado: 404, codigo: 'CITA_NO_ENCONTRADA' });
  });

  it('rechaza registrar un servicio sobre una cita cancelada', async () => {
    await sembrarCita(base.db, {
      id: 'CIT-CANCELADA',
      clienteId: IDS.clienteAna,
      motocicletaId: IDS.motoDisponible,
      estado: 'cancelada',
    });

    await expect(
      registrarServicio(
        {
          motocicletaId: IDS.motoDisponible,
          servicio: 'Revisión general',
          fecha: FECHA,
          citaId: 'CIT-CANCELADA',
        },
        IDS.tecnico,
      ),
    ).rejects.toMatchObject({ estado: 409, codigo: 'CITA_CANCELADA' });
  });

  it('rechaza registrar un servicio con una cita de otra motocicleta', async () => {
    await sembrarCita(base.db, {
      id: 'CIT-INCOMPATIBLE',
      clienteId: IDS.clienteAna,
      motocicletaId: IDS.motoDisponible,
    });

    await expect(
      registrarServicio(
        {
          motocicletaId: IDS.motoDisponible2,
          servicio: 'Revisión general',
          fecha: FECHA,
          citaId: 'CIT-INCOMPATIBLE',
        },
        IDS.tecnico,
      ),
    ).rejects.toMatchObject({ estado: 409, codigo: 'CITA_INCOMPATIBLE' });
  });

  it('actualiza el estado de una cita programada', async () => {
    await sembrarCita(base.db, {
      id: 'CIT-ACTUALIZAR',
      clienteId: IDS.clienteAna,
      motocicletaId: IDS.motoDisponible,
    });

    const resultado = await actualizarEstado({
      tipo: 'cita',
      id: 'CIT-ACTUALIZAR',
      estado: 'en_proceso',
    });

    expect(resultado.estado).toBe('en_proceso');
  });

  it('rechaza actualizar una cita al mismo estado', async () => {
    await sembrarCita(base.db, {
      id: 'CIT-SIN-CAMBIOS',
      clienteId: IDS.clienteAna,
      motocicletaId: IDS.motoDisponible,
      estado: 'programada',
    });

    await expect(
      actualizarEstado({
        tipo: 'cita',
        id: 'CIT-SIN-CAMBIOS',
        estado: 'programada',
      }),
    ).rejects.toMatchObject({ estado: 409, codigo: 'SIN_CAMBIOS' });
  });

  it('rechaza cambiar el estado de una cita finalizada', async () => {
    await sembrarCita(base.db, {
      id: 'CIT-FINALIZADA',
      clienteId: IDS.clienteAna,
      motocicletaId: IDS.motoDisponible,
      estado: 'finalizada',
    });

    await expect(
      actualizarEstado({
        tipo: 'cita',
        id: 'CIT-FINALIZADA',
        estado: 'en_proceso',
      }),
    ).rejects.toMatchObject({ estado: 409, codigo: 'TRANSICION_INVALIDA' });
  });

  it('responde 404 al actualizar una cita inexistente', async () => {
    await expect(
      actualizarEstado({ tipo: 'cita', id: 'NO-EXISTE', estado: 'en_proceso' }),
    ).rejects.toMatchObject({ estado: 404, codigo: 'CITA_NO_ENCONTRADA' });
  });

  it('actualiza el estado de un mantenimiento', async () => {
    await sembrarMantenimiento(base.db, {
      id: 'MNT-ACTUALIZAR',
      motocicletaId: IDS.motoDisponible,
      estado: 'programada',
    });

    const resultado = await actualizarEstado({
      tipo: 'mantenimiento',
      id: 'MNT-ACTUALIZAR',
      estado: 'en_proceso',
    });

    expect(resultado.estado).toBe('en_proceso');
  });

  it('responde 404 al actualizar un mantenimiento inexistente', async () => {
    await expect(
      actualizarEstado({
        tipo: 'mantenimiento',
        id: 'NO-EXISTE',
        estado: 'en_proceso',
      }),
    ).rejects.toMatchObject({ estado: 404, codigo: 'MANTENIMIENTO_NO_ENCONTRADO' });
  });

  it('consulta el historial de un cliente y permite filtrar por motocicleta', async () => {
    await sembrarCita(base.db, {
      id: 'CIT-HIST-001',
      clienteId: IDS.clienteAna,
      motocicletaId: IDS.motoDisponible,
    });
    await sembrarCita(base.db, {
      id: 'CIT-HIST-002',
      clienteId: IDS.clienteAna,
      motocicletaId: IDS.motoDisponible2,
    });
    await sembrarMantenimiento(base.db, {
      id: 'MNT-HIST-001',
      motocicletaId: IDS.motoDisponible,
      citaId: 'CIT-HIST-001',
      estado: 'finalizada',
    });
    await sembrarMantenimiento(base.db, {
      id: 'MNT-HIST-002',
      motocicletaId: IDS.motoDisponible2,
      citaId: 'CIT-HIST-002',
      estado: 'finalizada',
    });

    const historial = await consultarHistorial(IDS.clienteAna);
    const filtrado = await consultarHistorial(IDS.clienteAna, IDS.motoDisponible);

    expect(historial.citas).toHaveLength(2);
    expect(historial.mantenimientos).toHaveLength(2);
    expect(filtrado.citas).toHaveLength(1);
    expect(filtrado.mantenimientos).toHaveLength(1);
  });

  it('responde 404 al consultar el historial de un cliente inexistente', async () => {
    await expect(consultarHistorial('NO-EXISTE')).rejects.toMatchObject({
      estado: 404,
      codigo: 'CLIENTE_NO_ENCONTRADO',
    });
  });
});
