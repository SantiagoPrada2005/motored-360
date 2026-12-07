import assert from 'node:assert/strict';
import { crearOrquestadorVenta } from '../../src/lib/integration/orquestador-venta';
import type { ServiciosDominio } from '../../src/lib/integration/tipos';

type Venta = Awaited<ReturnType<ServiciosDominio['ventas']['registrar']>>;
type Cita = Awaited<ReturnType<ServiciosDominio['mantenimiento']['agendarCita']>>;

interface Opciones {
  existencias?: number;
  clienteExiste?: boolean;
  fallaCitaNumero?: number; // 1 = falla la primera cita, 2 = la segunda...
}

function crearFalsos(opciones: Opciones = {}) {
  const estado = {
    ventaRegistrada: false,
    ventaAnulada: false,
    citasActivas: new Set<string>(),
    citasCreadas: 0,
  };

  const servicios: ServiciosDominio = {
    clientes: {
      obtener: async (id) => (opciones.clienteExiste === false ? null : { id }),
    },
    inventario: {
      obtener: async (id) => ({
        id,
        marca: 'Yamaha',
        modelo: 'MT-03',
        existencias: opciones.existencias ?? 5,
        estado: 'disponible',
      }),
    },
    ventas: {
      registrar: async () => {
        estado.ventaRegistrada = true;
        return { id: 'V1', estado: 'confirmada', total: 2000, detalles: [] } as unknown as Venta;
      },
      consultar: async (id) => ({ id }) as unknown as Venta,
      anular: async () => {
        estado.ventaAnulada = true;
      },
    },
    mantenimiento: {
      agendarCita: async (datos) => {
        estado.citasCreadas += 1;
        if (estado.citasCreadas === opciones.fallaCitaNumero) {
          throw new Error('falla al agendar la cita');
        }
        const id = `C${estado.citasCreadas}`;
        estado.citasActivas.add(id);
        return { id, motocicletaId: datos.motocicletaId } as unknown as Cita;
      },
      cancelarCita: async (id) => {
        estado.citasActivas.delete(id);
      },
    },
  };

  return { servicios, estado };
}

const datos = {
  clienteId: 'c1',
  vendedorId: 'u1',
  items: [
    { motocicletaId: 'm1', cantidad: 1 },
    { motocicletaId: 'm2', cantidad: 1 },
  ],
};

async function main() {
  // 1. Éxito: venta confirmada y una cita por motocicleta
  {
    const { servicios, estado } = crearFalsos();
    const r = await crearOrquestadorVenta(servicios).ejecutar(datos);
    assert.equal(r.venta.id, 'V1');
    assert.equal(r.citas.length, 2);
    assert.equal(estado.ventaAnulada, false);
  }

  // 2. Cliente inexistente: 404 y no se registra nada
  {
    const { servicios, estado } = crearFalsos({ clienteExiste: false });
    await assert.rejects(() => crearOrquestadorVenta(servicios).ejecutar(datos), {
      codigo: 'CLIENTE_NO_ENCONTRADO',
    });
    assert.equal(estado.ventaRegistrada, false);
  }

  // 3. Sin stock: 409 y no se registra nada
  {
    const { servicios, estado } = crearFalsos({ existencias: 0 });
    await assert.rejects(() => crearOrquestadorVenta(servicios).ejecutar(datos), {
      codigo: 'STOCK_INSUFICIENTE',
    });
    assert.equal(estado.ventaRegistrada, false);
  }

  // 4. Falla la segunda cita: se cancela la primera y se anula la venta
  {
    const { servicios, estado } = crearFalsos({ fallaCitaNumero: 2 });
    await assert.rejects(() => crearOrquestadorVenta(servicios).ejecutar(datos));
    assert.equal(estado.ventaAnulada, true);
    assert.equal(estado.citasActivas.size, 0);
  }

  console.log('OK: 4 escenarios pasaron');
}

main().catch((error) => {
  console.error('FALLÓ:', error);
  process.exit(1);
});
