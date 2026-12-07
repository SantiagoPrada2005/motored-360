import { z } from 'zod';
import type { UsuarioSesion } from '@/lib/auth/session';
import { fachadaVentas } from '@/lib/integration/fabrica';
import { ErrorHttp } from '@/lib/security/errores';
import {
  anularVenta,
  consultarVenta,
  listarVentasPorCliente,
  type DetalleVentaDetallado,
  type VentaDetallada,
  type VentaResumen,
} from '@/lib/services/ventas';
import { comoArray, escaparXml, esNodo, type NodoXml } from './xml';

const identificadorSchema = z
  .string()
  .trim()
  .min(1, { error: 'El identificador es obligatorio.' })
  .max(64, { error: 'El identificador no debe superar 64 caracteres.' });

const itemVentaSchema = z.object({
  motocicletaId: identificadorSchema,
  cantidad: z.coerce
    .number()
    .int({ error: 'La cantidad debe ser un número entero.' })
    .positive({ error: 'La cantidad debe ser mayor que cero.' })
    .max(1000, { error: 'La cantidad no debe superar 1000 unidades.' }),
});

const detallesSchema = z.preprocess(
  (valor) => (esNodo(valor) ? comoArray(valor.item) : valor),
  z
    .array(itemVentaSchema)
    .min(1, { error: 'La venta debe incluir al menos una motocicleta.' })
    .max(20, { error: 'La venta no debe incluir más de 20 motocicletas.' }),
);

const registrarVentaSchema = z.object({
  clienteId: identificadorSchema,
  detalles: detallesSchema,
});

const consultarVentaSchema = z.object({
  id: identificadorSchema,
});

const listarVentasSchema = z.object({
  clienteId: identificadorSchema,
});

const anularVentaSchema = z.object({
  id: identificadorSchema,
});

function formatearMonto(valor: number): string {
  return valor.toFixed(2);
}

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

function serializarDetalle(detalle: DetalleVentaDetallado): string {
  const moto = detalle.motocicleta
    ? serializarMotocicleta(detalle.motocicleta)
    : '';

  return [
    '<m:detalle>',
    `<m:id>${escaparXml(detalle.id)}</m:id>`,
    `<m:motocicletaId>${escaparXml(detalle.motocicletaId)}</m:motocicletaId>`,
    `<m:cantidad>${detalle.cantidad}</m:cantidad>`,
    `<m:precioUnitario>${formatearMonto(detalle.precioUnitario)}</m:precioUnitario>`,
    `<m:subtotal>${formatearMonto(detalle.subtotal)}</m:subtotal>`,
    moto,
    '</m:detalle>',
  ].join('');
}

function serializarVenta(venta: VentaDetallada): string {
  return [
    '<m:venta>',
    `<m:id>${escaparXml(venta.id)}</m:id>`,
    `<m:clienteId>${escaparXml(venta.clienteId)}</m:clienteId>`,
    `<m:vendedorId>${escaparXml(venta.vendedorId)}</m:vendedorId>`,
    `<m:fecha>${venta.fecha.toISOString()}</m:fecha>`,
    `<m:estado>${escaparXml(venta.estado)}</m:estado>`,
    `<m:total>${formatearMonto(venta.total)}</m:total>`,
    '<m:detalles>',
    venta.detalles.map((detalle) => serializarDetalle(detalle)).join(''),
    '</m:detalles>',
    '</m:venta>',
  ].join('');
}

function serializarResumen(venta: VentaResumen): string {
  return [
    '<m:item>',
    `<m:id>${escaparXml(venta.id)}</m:id>`,
    `<m:fecha>${venta.fecha.toISOString()}</m:fecha>`,
    `<m:estado>${escaparXml(venta.estado)}</m:estado>`,
    `<m:total>${formatearMonto(venta.total)}</m:total>`,
    `<m:numeroItems>${venta.numeroItems}</m:numeroItems>`,
    '</m:item>',
  ].join('');
}

type ManejadorVenta = (parametros: NodoXml, usuario: UsuarioSesion) => Promise<string>;

const OPERACIONES: Record<string, ManejadorVenta> = {
  RegistrarVenta: async (parametros, usuario) => {
    const datos = registrarVentaSchema.parse(parametros);
    const { venta } = await fachadaVentas.registrarVenta({
      clienteId: datos.clienteId,
      items: datos.detalles,
      vendedorId: usuario.id,
    });

    return `<m:RegistrarVentaResponse>${serializarVenta(venta)}</m:RegistrarVentaResponse>`;
  },

  ConsultarVenta: async (parametros) => {
    const datos = consultarVentaSchema.parse(parametros);
    const venta = await consultarVenta(datos.id);

    return `<m:ConsultarVentaResponse>${serializarVenta(venta)}</m:ConsultarVentaResponse>`;
  },

  ListarVentasPorCliente: async (parametros) => {
    const datos = listarVentasSchema.parse(parametros);
    const ventas = await listarVentasPorCliente(datos.clienteId);

    return [
      '<m:ListarVentasPorClienteResponse>',
      `<m:clienteId>${escaparXml(datos.clienteId)}</m:clienteId>`,
      '<m:ventas>',
      ventas.map((venta) => serializarResumen(venta)).join(''),
      '</m:ventas>',
      '</m:ListarVentasPorClienteResponse>',
    ].join('');
  },

  AnularVenta: async (parametros) => {
    const datos = anularVentaSchema.parse(parametros);
    const venta = await anularVenta(datos.id);

    return `<m:AnularVentaResponse>${serializarVenta(venta)}</m:AnularVentaResponse>`;
  },
};

export async function ejecutarOperacionVenta(
  operacion: string,
  parametros: NodoXml,
  usuario: UsuarioSesion,
): Promise<string> {
  const manejador = OPERACIONES[operacion];

  if (!manejador) {
    throw new ErrorHttp(
      400,
      `La operación "${operacion}" no existe en el servicio de ventas.`,
      'OPERACION_NO_SOPORTADA',
    );
  }

  return manejador(parametros, usuario);
}
