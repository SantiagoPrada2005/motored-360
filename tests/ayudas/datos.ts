import {
  citas,
  clientes,
  mantenimientos,
  motocicletas,
  user,
  type EstadoMantenimiento,
} from '@/db/schema';
import type { DbPrueba } from './base-datos';

export const IDS = {
  admin: 'USR-ADMIN-001',
  vendedor: 'USR-VEND-001',
  tecnico: 'USR-TEC-001',
  clienteAna: 'CLI-1001',
  clienteCarlos: 'CLI-1002',
  clienteLaura: 'CLI-1003',
  motoDisponible: 'MOTO-001',
  motoDisponible2: 'MOTO-002',
  motoAgotada: 'MOTO-003',
  motoDisponible3: 'MOTO-004',
  motoInactiva: 'MOTO-005',
} as const;

const DIA_MS = 24 * 60 * 60 * 1000;

export async function sembrarBase(db: DbPrueba): Promise<void> {
  const creado = new Date('2026-01-02T08:00:00Z');

  await db.insert(user).values([
    {
      id: IDS.admin,
      name: 'Administrador MOTORED',
      email: 'admin@motored360.local',
      emailVerified: true,
      rol: 'administrador',
      createdAt: creado,
      updatedAt: creado,
    },
    {
      id: IDS.vendedor,
      name: 'Vendedor MOTORED',
      email: 'vendedor@motored360.local',
      emailVerified: true,
      rol: 'vendedor',
      createdAt: creado,
      updatedAt: creado,
    },
    {
      id: IDS.tecnico,
      name: 'Tecnico MOTORED',
      email: 'tecnico@motored360.local',
      emailVerified: true,
      rol: 'tecnico',
      createdAt: creado,
      updatedAt: creado,
    },
  ]);

  await db.insert(clientes).values([
    {
      id: IDS.clienteAna,
      nombre: 'Ana Maria Gomez',
      identificacion: '1098765432',
      correo: 'ana.gomez@example.com',
      telefono: '3001234567',
      direccion: 'Calle 10 # 20-30',
      creadoEn: new Date('2026-01-05T09:00:00Z'),
      actualizadoEn: new Date('2026-01-05T09:00:00Z'),
    },
    {
      id: IDS.clienteCarlos,
      nombre: 'Carlos Andres Ruiz',
      identificacion: '1087654321',
      correo: 'carlos.ruiz@example.com',
      telefono: '3109876543',
      direccion: 'Carrera 15 # 45-67',
      creadoEn: new Date('2026-01-06T10:30:00Z'),
      actualizadoEn: new Date('2026-01-06T10:30:00Z'),
    },
    {
      id: IDS.clienteLaura,
      nombre: 'Laura Sofia Martinez',
      identificacion: '1076543210',
      correo: 'laura.martinez@example.com',
      telefono: '3207654321',
      direccion: null,
      creadoEn: new Date('2026-01-07T11:15:00Z'),
      actualizadoEn: new Date('2026-01-07T11:15:00Z'),
    },
  ]);

  await db.insert(motocicletas).values([
    {
      id: IDS.motoDisponible,
      marca: 'Yamaha',
      modelo: 'MT-03',
      cilindraje: 321,
      anio: 2026,
      precio: 28_500_000,
      existencias: 4,
      estado: 'disponible',
      creadoEn: new Date('2026-01-10T08:00:00Z'),
      actualizadoEn: new Date('2026-01-10T08:00:00Z'),
    },
    {
      id: IDS.motoDisponible2,
      marca: 'Suzuki',
      modelo: 'Gixxer 250',
      cilindraje: 249,
      anio: 2026,
      precio: 16_900_000,
      existencias: 6,
      estado: 'disponible',
      creadoEn: new Date('2026-01-10T08:10:00Z'),
      actualizadoEn: new Date('2026-01-10T08:10:00Z'),
    },
    {
      id: IDS.motoAgotada,
      marca: 'Honda',
      modelo: 'CB 190R',
      cilindraje: 184,
      anio: 2025,
      precio: 12_500_000,
      existencias: 0,
      estado: 'agotada',
      creadoEn: new Date('2026-01-10T08:20:00Z'),
      actualizadoEn: new Date('2026-01-10T08:20:00Z'),
    },
    {
      id: IDS.motoDisponible3,
      marca: 'Bajaj',
      modelo: 'Pulsar NS 200',
      cilindraje: 199,
      anio: 2025,
      precio: 14_500_000,
      existencias: 2,
      estado: 'disponible',
      creadoEn: new Date('2026-01-10T08:30:00Z'),
      actualizadoEn: new Date('2026-01-10T08:30:00Z'),
    },
    {
      id: IDS.motoInactiva,
      marca: 'Yamaha',
      modelo: 'FZ 25',
      cilindraje: 249,
      anio: 2024,
      precio: 15_500_000,
      existencias: 1,
      estado: 'inactiva',
      creadoEn: new Date('2026-01-10T08:40:00Z'),
      actualizadoEn: new Date('2026-01-10T08:40:00Z'),
    },
  ]);
}

export interface DatosCitaPrueba {
  id: string;
  clienteId: string;
  motocicletaId: string;
  tecnicoId?: string;
  fechaProgramada?: Date;
  estado?: EstadoMantenimiento;
  observaciones?: string | null;
}

export async function sembrarCita(db: DbPrueba, datos: DatosCitaPrueba): Promise<void> {
  const ahora = new Date();

  await db.insert(citas).values({
    id: datos.id,
    clienteId: datos.clienteId,
    motocicletaId: datos.motocicletaId,
    tecnicoId: datos.tecnicoId ?? IDS.tecnico,
    fechaProgramada: datos.fechaProgramada ?? new Date(ahora.getTime() + 7 * DIA_MS),
    estado: datos.estado ?? 'programada',
    observaciones: datos.observaciones ?? null,
    creadoEn: ahora,
    actualizadoEn: ahora,
  });
}

export interface DatosMantenimientoPrueba {
  id: string;
  motocicletaId: string;
  citaId?: string | null;
  tecnicoId?: string;
  servicio?: string;
  fecha?: Date;
  estado?: EstadoMantenimiento;
  observaciones?: string | null;
}

export async function sembrarMantenimiento(
  db: DbPrueba,
  datos: DatosMantenimientoPrueba,
): Promise<void> {
  const ahora = new Date();

  await db.insert(mantenimientos).values({
    id: datos.id,
    citaId: datos.citaId ?? null,
    motocicletaId: datos.motocicletaId,
    tecnicoId: datos.tecnicoId ?? IDS.tecnico,
    servicio: datos.servicio ?? 'Cambio de aceite',
    fecha: datos.fecha ?? ahora,
    estado: datos.estado ?? 'programada',
    observaciones: datos.observaciones ?? null,
    creadoEn: ahora,
    actualizadoEn: ahora,
  });
}
