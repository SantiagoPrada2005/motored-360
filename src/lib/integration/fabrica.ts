import { obtenerCliente } from '../services/clientes';
import { obtenerMotocicleta } from '../services/inventario';
import { actualizarEstado, agendarCita } from '../services/mantenimiento';
import { anularVenta, consultarVenta, registrarVenta } from '../services/ventas';
import { crearFachadaVentas } from './fachada';
import type { ServiciosDominio } from './tipos';

/** Conecta los puertos de la integración con los servicios reales (D1). */
export function crearServiciosReales(): ServiciosDominio {
  return {
    clientes: { obtener: obtenerCliente },
    inventario: { obtener: obtenerMotocicleta },
    ventas: { registrar: registrarVenta, consultar: consultarVenta, anular: anularVenta },
    mantenimiento: {
      agendarCita,
      cancelarCita: (id) => actualizarEstado({ tipo: 'cita', id, estado: 'cancelada' }),
    },
  };
}

export const fachadaVentas = crearFachadaVentas(crearServiciosReales());
