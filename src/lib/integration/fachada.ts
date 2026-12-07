import { ErrorHttp } from '../security/errores';
import { crearOrquestadorVenta } from './orquestador-venta';
import type { DatosVenta, ServiciosDominio } from './tipos';

/**
 * Fachada: interfaz única sobre clientes, inventario, ventas y mantenimiento.
 * Los endpoints deben llamar a la fachada y no a cada servicio por separado
 * cuando la operación involucra más de un servicio.
 */
export function crearFachadaVentas(servicios: ServiciosDominio) {
  const orquestador = crearOrquestadorVenta(servicios);

  return {
    registrarVenta: (datos: DatosVenta) => orquestador.ejecutar(datos),
    consultarVenta: (id: string) => servicios.ventas.consultar(id),
    anularVenta: (id: string) => servicios.ventas.anular(id),

    async consultarCliente(id: string) {
      const cliente = await servicios.clientes.obtener(id);
      if (!cliente) throw new ErrorHttp(404, 'Cliente no encontrado.', 'CLIENTE_NO_ENCONTRADO');
      return cliente;
    },

    async consultarMotocicleta(id: string) {
      const moto = await servicios.inventario.obtener(id);
      if (!moto) {
        throw new ErrorHttp(404, 'Motocicleta no encontrada.', 'MOTOCICLETA_NO_ENCONTRADA');
      }
      return moto;
    },
  };
}

export type FachadaVentas = ReturnType<typeof crearFachadaVentas>;
