import type { CitaDetallada } from '../services/mantenimiento';
import type { ItemVentaEntrada, VentaDetallada } from '../services/ventas';

export interface DatosVenta {
  clienteId: string;
  items: ItemVentaEntrada[];
  vendedorId: string;
  fechaCita?: Date | undefined;
}

export interface ResultadoVenta {
  venta: VentaDetallada;
  citas: CitaDetallada[];
}

export interface MotoInventario {
  id: string;
  marca: string;
  modelo: string;
  existencias: number;
  estado: string;
}

/** Puertos: lo que la integración necesita de cada servicio de dominio. */
export interface ServicioClientes {
  obtener(id: string): Promise<{ id: string } | null>;
}

export interface ServicioInventario {
  obtener(id: string): Promise<MotoInventario | null>;
}

export interface ServicioVentas {
  /** Valida cliente y stock, descuenta inventario y registra la venta (atómico). */
  registrar(
    datos: { clienteId: string; items: ItemVentaEntrada[] },
    vendedorId: string,
  ): Promise<VentaDetallada>;
  consultar(id: string): Promise<VentaDetallada>;
  /** Anula la venta y devuelve el stock al inventario. */
  anular(id: string): Promise<unknown>;
}

export interface ServicioMantenimiento {
  agendarCita(
    datos: {
      clienteId: string;
      motocicletaId: string;
      fechaProgramada: Date;
      observaciones?: string | undefined;
    },
    responsableId: string,
  ): Promise<CitaDetallada>;
  cancelarCita(id: string): Promise<unknown>;
}

export interface ServiciosDominio {
  clientes: ServicioClientes;
  inventario: ServicioInventario;
  ventas: ServicioVentas;
  mantenimiento: ServicioMantenimiento;
}
