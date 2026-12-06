import { z } from 'zod';
import { ESTADOS_MANTENIMIENTO } from '@/db/schema';
import type { UsuarioSesion } from '@/lib/auth/session';
import { ErrorHttp } from '@/lib/security/errores';
import {
  actualizarEstado,
  agendarCita,
  consultarHistorial,
  registrarServicio,
  type CitaDetallada,
  type MantenimientoDetallado,
} from '@/lib/services/mantenimiento';
import { escaparXml, type NodoXml } from './xml';

const identificadorSchema = z
  .string()
  .trim()
  .min(1, { error: 'El identificador es obligatorio.' })
  .max(64, { error: 'El identificador no debe superar 64 caracteres.' });

const identificadorOpcionalSchema = z.preprocess(
  (valor) => (typeof valor === 'string' && valor.trim() === '' ? undefined : valor),
  identificadorSchema.optional(),
);

const observacionesSchema = z.preprocess(
  (valor) => (typeof valor === 'string' && valor.trim() === '' ? undefined : valor),
  z.string().trim().max(500, { error: 'Las observaciones no deben superar 500 caracteres.' }).optional(),
);

const fechaRequeridaSchema = z.iso
  .datetime({ offset: true, error: 'La fecha debe estar en formato ISO 8601 con zona horaria.' })
  .transform((valor) => new Date(valor));

const fechaOpcionalSchema = z.preprocess(
  (valor) => (typeof valor === 'string' && valor.trim() === '' ? undefined : valor),
  z.iso
    .datetime({ offset: true, error: 'La fecha debe estar en formato ISO 8601 con zona horaria.' })
    .transform((valor) => new Date(valor))
    .optional(),
);

const agendarCitaSchema = z.object({
  clienteId: identificadorSchema,
  motocicletaId: identificadorSchema,
  fechaProgramada: fechaRequeridaSchema,
  observaciones: observacionesSchema,
});

const registrarServicioSchema = z.object({
  motocicletaId: identificadorSchema,
  servicio: z
    .string()
    .trim()
    .min(3, { error: 'El servicio debe tener al menos 3 caracteres.' })
    .max(200, { error: 'El servicio no debe superar 200 caracteres.' }),
  fecha: fechaOpcionalSchema,
  citaId: identificadorOpcionalSchema,
  observaciones: observacionesSchema,
});

const actualizarEstadoSchema = z.object({
  tipo: z.enum(['cita', 'mantenimiento'], {
    error: 'El tipo debe ser cita o mantenimiento.',
  }),
  id: identificadorSchema,
  estado: z.enum(ESTADOS_MANTENIMIENTO, {
    error: 'El estado debe ser programada, en_proceso, finalizada o cancelada.',
  }),
});

const consultarHistorialSchema = z.object({
  clienteId: identificadorSchema,
  motocicletaId: identificadorOpcionalSchema,
});

function serializarMotocicleta(moto: {
  id: string;
  marca: string;
  modelo: string;
  anio: number;
}): string {
  return [
    '<m:motocicleta>',
    `<m:id>${escaparXml(moto.id)}</m:id>`,
    `<m:marca>${escaparXml(moto.marca)}</m:marca>`,
    `<m:modelo>${escaparXml(moto.modelo)}</m:modelo>`,
    `<m:anio>${moto.anio}</m:anio>`,
    '</m:motocicleta>',
  ].join('');
}

function camposCita(cita: CitaDetallada): string {
  return [
    `<m:id>${escaparXml(cita.id)}</m:id>`,
    `<m:clienteId>${escaparXml(cita.clienteId)}</m:clienteId>`,
    `<m:motocicletaId>${escaparXml(cita.motocicletaId)}</m:motocicletaId>`,
    cita.tecnicoId ? `<m:tecnicoId>${escaparXml(cita.tecnicoId)}</m:tecnicoId>` : '',
    `<m:fechaProgramada>${cita.fechaProgramada.toISOString()}</m:fechaProgramada>`,
    `<m:estado>${escaparXml(cita.estado)}</m:estado>`,
    cita.observaciones ? `<m:observaciones>${escaparXml(cita.observaciones)}</m:observaciones>` : '',
    `<m:creadoEn>${cita.creadoEn.toISOString()}</m:creadoEn>`,
    `<m:actualizadoEn>${cita.actualizadoEn.toISOString()}</m:actualizadoEn>`,
    cita.motocicleta ? serializarMotocicleta(cita.motocicleta) : '',
  ].join('');
}

function serializarCita(cita: CitaDetallada): string {
  return `<m:cita>${camposCita(cita)}</m:cita>`;
}

function camposMantenimiento(mantenimiento: MantenimientoDetallado): string {
  return [
    `<m:id>${escaparXml(mantenimiento.id)}</m:id>`,
    mantenimiento.citaId
      ? `<m:citaId>${escaparXml(mantenimiento.citaId)}</m:citaId>`
      : '',
    `<m:motocicletaId>${escaparXml(mantenimiento.motocicletaId)}</m:motocicletaId>`,
    `<m:tecnicoId>${escaparXml(mantenimiento.tecnicoId)}</m:tecnicoId>`,
    `<m:servicio>${escaparXml(mantenimiento.servicio)}</m:servicio>`,
    `<m:fecha>${mantenimiento.fecha.toISOString()}</m:fecha>`,
    `<m:estado>${escaparXml(mantenimiento.estado)}</m:estado>`,
    mantenimiento.observaciones
      ? `<m:observaciones>${escaparXml(mantenimiento.observaciones)}</m:observaciones>`
      : '',
    `<m:creadoEn>${mantenimiento.creadoEn.toISOString()}</m:creadoEn>`,
    `<m:actualizadoEn>${mantenimiento.actualizadoEn.toISOString()}</m:actualizadoEn>`,
    mantenimiento.motocicleta
      ? serializarMotocicleta(mantenimiento.motocicleta)
      : '',
  ].join('');
}

function serializarMantenimiento(mantenimiento: MantenimientoDetallado): string {
  return `<m:mantenimiento>${camposMantenimiento(mantenimiento)}</m:mantenimiento>`;
}

type ManejadorMantenimiento = (
  parametros: NodoXml,
  usuario: UsuarioSesion,
) => Promise<string>;

const OPERACIONES: Record<string, ManejadorMantenimiento> = {
  AgendarCita: async (parametros, usuario) => {
    const datos = agendarCitaSchema.parse(parametros);
    const cita = await agendarCita(
      {
        clienteId: datos.clienteId,
        motocicletaId: datos.motocicletaId,
        fechaProgramada: datos.fechaProgramada,
        observaciones: datos.observaciones,
      },
      usuario.id,
    );

    return `<m:AgendarCitaResponse>${serializarCita(cita)}</m:AgendarCitaResponse>`;
  },

  RegistrarServicio: async (parametros, usuario) => {
    const datos = registrarServicioSchema.parse(parametros);
    const mantenimiento = await registrarServicio(
      {
        motocicletaId: datos.motocicletaId,
        servicio: datos.servicio,
        fecha: datos.fecha ?? new Date(),
        citaId: datos.citaId,
        observaciones: datos.observaciones,
      },
      usuario.id,
    );

    return `<m:RegistrarServicioResponse>${serializarMantenimiento(mantenimiento)}</m:RegistrarServicioResponse>`;
  },

  ActualizarEstado: async (parametros) => {
    const datos = actualizarEstadoSchema.parse(parametros);
    const resultado = await actualizarEstado(datos);

    return [
      '<m:ActualizarEstadoResponse>',
      `<m:tipo>${escaparXml(resultado.tipo)}</m:tipo>`,
      `<m:id>${escaparXml(resultado.id)}</m:id>`,
      `<m:estado>${escaparXml(resultado.estado)}</m:estado>`,
      `<m:actualizadoEn>${resultado.actualizadoEn.toISOString()}</m:actualizadoEn>`,
      '</m:ActualizarEstadoResponse>',
    ].join('');
  },

  ConsultarHistorial: async (parametros) => {
    const datos = consultarHistorialSchema.parse(parametros);
    const historial = await consultarHistorial(datos.clienteId, datos.motocicletaId);

    return [
      '<m:ConsultarHistorialResponse>',
      `<m:clienteId>${escaparXml(historial.clienteId)}</m:clienteId>`,
      '<m:citas>',
      historial.citas
        .map((cita) => `<m:item>${camposCita(cita)}</m:item>`)
        .join(''),
      '</m:citas>',
      '<m:mantenimientos>',
      historial.mantenimientos
        .map((mantenimiento) => `<m:item>${camposMantenimiento(mantenimiento)}</m:item>`)
        .join(''),
      '</m:mantenimientos>',
      '</m:ConsultarHistorialResponse>',
    ].join('');
  },
};

export async function ejecutarOperacionMantenimiento(
  operacion: string,
  parametros: NodoXml,
  usuario: UsuarioSesion,
): Promise<string> {
  const manejador = OPERACIONES[operacion];

  if (!manejador) {
    throw new ErrorHttp(
      400,
      `La operación "${operacion}" no existe en el servicio de mantenimiento.`,
      'OPERACION_NO_SOPORTADA',
    );
  }

  return manejador(parametros, usuario);
}
