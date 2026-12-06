import { ErrorHttp } from '../security/errores';
import type { DatosVenta, ResultadoVenta, ServiciosDominio } from './tipos';

const SIETE_DIAS_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Orquestador del flujo de venta:
 *  1. Verificar cliente (Clientes)
 *  2. Validar existencia y stock de cada motocicleta (Inventario)
 *  3-4. Registrar la venta y descontar stock (Ventas; es atómico en D1)
 *  5. Crear la cita de alistamiento de cada motocicleta (Mantenimiento)
 * Si un paso falla, deshace lo ya hecho en orden inverso:
 * cancela las citas creadas y anula la venta (que devuelve el stock).
 */
export function crearOrquestadorVenta(servicios: ServiciosDominio) {
  return {
    async ejecutar(datos: DatosVenta): Promise<ResultadoVenta> {
      if (datos.items.length === 0) {
        throw new ErrorHttp(400, 'La venta debe incluir al menos una motocicleta.', 'DETALLE_VACIO');
      }

      const compensaciones: Array<() => Promise<unknown>> = [];

      try {
        const cliente = await servicios.clientes.obtener(datos.clienteId);
        if (!cliente) {
          throw new ErrorHttp(404, 'Cliente no encontrado.', 'CLIENTE_NO_ENCONTRADO');
        }

        for (const item of datos.items) {
          const moto = await servicios.inventario.obtener(item.motocicletaId);
          if (!moto) {
            throw new ErrorHttp(404, 'Motocicleta no encontrada.', 'MOTOCICLETA_NO_ENCONTRADA');
          }
          if (moto.estado !== 'disponible' || moto.existencias < item.cantidad) {
            throw new ErrorHttp(
              409,
              `No hay existencias suficientes de ${moto.marca} ${moto.modelo}.`,
              'STOCK_INSUFICIENTE',
            );
          }
        }

        const venta = await servicios.ventas.registrar(
          { clienteId: datos.clienteId, items: datos.items },
          datos.vendedorId,
        );
        compensaciones.push(() => servicios.ventas.anular(venta.id));

        const fechaProgramada = datos.fechaCita ?? new Date(Date.now() + SIETE_DIAS_MS);
        const citas: ResultadoVenta['citas'] = [];

        for (const item of datos.items) {
          const cita = await servicios.mantenimiento.agendarCita(
            {
              clienteId: datos.clienteId,
              motocicletaId: item.motocicletaId,
              fechaProgramada,
              observaciones: `Alistamiento de la venta ${venta.id}`,
            },
            datos.vendedorId,
          );
          citas.push(cita);
          compensaciones.push(() => servicios.mantenimiento.cancelarCita(cita.id));
        }

        return { venta, citas };
      } catch (error) {
        for (const compensar of compensaciones.reverse()) {
          try {
            await compensar();
          } catch {
            // Una compensación fallida no debe ocultar el error original.
          }
        }
        throw error;
      }
    },
  };
}
