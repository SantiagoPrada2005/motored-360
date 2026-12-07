import { useState, type SyntheticEvent } from 'react';
import { actions } from 'astro:actions';
import clsx from 'clsx';
import { ShoppingCart, Plus, Trash2, Search, Ban, Receipt, Check } from 'lucide-react';
import type { ClienteSelect, MotocicletaSelect } from '@/db/schema';
import type { VentaDetallada, VentaResumen } from '@/lib/services/ventas';

interface Props {
  clientes: ClienteSelect[];
  motocicletas: MotocicletaSelect[];
}

interface ItemBorrador {
  motocicletaId: string;
  cantidad: number;
}

const formatoCOP = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

export default function VentasPanelIsland({ clientes, motocicletas }: Props) {
  const disponibles = motocicletas.filter((m) => m.estado === 'disponible' && m.existencias > 0);

  const [clienteId, setClienteId] = useState(clientes[0]?.id ?? '');
  const [items, setItems] = useState<ItemBorrador[]>(
    disponibles[0] ? [{ motocicletaId: disponibles[0].id, cantidad: 1 }] : [],
  );
  const [ventaReciente, setVentaReciente] = useState<VentaDetallada | null>(null);

  const [clienteConsultaId, setClienteConsultaId] = useState(clientes[0]?.id ?? '');
  const [ventasCliente, setVentasCliente] = useState<VentaResumen[]>([]);
  const [ventaIdBuscar, setVentaIdBuscar] = useState('');

  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState<{ tipo: 'ok' | 'error'; texto: string } | null>(null);

  const mapaMotos = new Map(motocicletas.map((m) => [m.id, m]));

  const totalEstimado = items.reduce((acc, item) => {
    const moto = mapaMotos.get(item.motocicletaId);
    return acc + (moto ? moto.precio * item.cantidad : 0);
  }, 0);

  function agregarLinea() {
    const usada = new Set(items.map((i) => i.motocicletaId));
    const siguiente = disponibles.find((m) => !usada.has(m.id)) ?? disponibles[0];
    if (!siguiente) return;
    setItems([...items, { motocicletaId: siguiente.id, cantidad: 1 }]);
  }

  function actualizarLinea(indice: number, campo: keyof ItemBorrador, valor: string | number) {
    setItems(
      items.map((item, idx) => (idx === indice ? { ...item, [campo]: valor } : item)),
    );
  }

  function quitarLinea(indice: number) {
    setItems(items.filter((_, idx) => idx !== indice));
  }

  async function registrarVenta(evento: SyntheticEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!clienteId || items.length === 0) return;

    setCargando(true);
    setMensaje(null);
    try {
      const { data, error } = await actions.ventas.registrar({
        clienteId,
        items: items.map((i) => ({
          motocicletaId: i.motocicletaId,
          cantidad: Number(i.cantidad),
        })),
      });

      if (error) {
        setMensaje({ tipo: 'error', texto: error.message });
        return;
      }

      if (data) {
        setVentaReciente(data.venta);
        setMensaje({
          tipo: 'ok',
          texto: `Venta ${data.venta.id.slice(0, 8)} confirmada. Inventario actualizado.`,
        });
      }
    } finally {
      setCargando(false);
    }
  }

  async function consultarPorCliente() {
    if (!clienteConsultaId) return;
    setCargando(true);
    setMensaje(null);
    try {
      const { data, error } = await actions.ventas.listarPorCliente({
        clienteId: clienteConsultaId,
      });
      if (error) {
        setMensaje({ tipo: 'error', texto: error.message });
        return;
      }
      setVentasCliente(data ?? []);
    } finally {
      setCargando(false);
    }
  }

  async function consultarPorId(id: string) {
    if (!id.trim()) return;
    setCargando(true);
    setMensaje(null);
    try {
      const { data, error } = await actions.ventas.consultar({ id: id.trim() });
      if (error) {
        setMensaje({ tipo: 'error', texto: error.message });
        return;
      }
      if (data) {
        setVentaReciente(data);
      }
    } finally {
      setCargando(false);
    }
  }

  async function anular(id: string) {
    setCargando(true);
    setMensaje(null);
    try {
      const { data, error } = await actions.ventas.anular({ id });
      if (error) {
        setMensaje({ tipo: 'error', texto: error.message });
        return;
      }
      if (data) {
        setVentaReciente(data);
        setVentasCliente((prev) =>
          prev.map((v) => (v.id === data.id ? { ...v, estado: data.estado } : v)),
        );
        setMensaje({
          tipo: 'ok',
          texto: `Venta ${data.id.slice(0, 8)} anulada y existencias repuestas.`,
        });
      }
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {mensaje && (
        <div
          role="status"
          className={clsx(
            'rounded-[var(--radius-control)] border px-4 py-3 text-sm',
            mensaje.tipo === 'ok'
              ? 'border-status-success/40 bg-status-success/10 text-status-success'
              : 'border-status-danger/40 bg-status-danger/10 text-status-danger',
          )}
        >
          {mensaje.texto}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <form
          onSubmit={registrarVenta}
          className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-border-subtle bg-surface-card p-5"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingCart className="size-4 text-brand-accent" aria-hidden="true" />
              <h2 className="text-base font-semibold text-text-primary">Registrar nueva venta</h2>
            </div>
            <span className="font-mono text-xs text-text-muted">ORQUESTADOR D1</span>
          </div>

          <label className="flex flex-col gap-1 text-xs text-text-secondary">
            Cliente comprador
            <select
              required
              value={clienteId}
              onChange={(e) => setClienteId(e.target.value)}
              className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
            >
              {clientes.length === 0 ? (
                <option value="">No hay clientes registrados</option>
              ) : (
                clientes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre} · {c.identificacion}
                  </option>
                ))
              )}
            </select>
          </label>

          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                Detalle de motocicletas
              </span>
              <button
                type="button"
                onClick={agregarLinea}
                disabled={disponibles.length === 0}
                className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-[var(--radius-control)] border border-border-subtle px-3 text-xs text-brand-accent hover:bg-surface-elevated disabled:opacity-50"
              >
                <Plus className="size-3.5" aria-hidden="true" />
                <span>Agregar unidad</span>
              </button>
            </div>

            {items.length === 0 ? (
              <p className="rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas p-3 text-xs text-text-secondary">
                No hay motocicletas disponibles en inventario para vender.
              </p>
            ) : (
              items.map((item, idx) => (
                <div
                  key={`${item.motocicletaId}-${idx}`}
                  className="grid grid-cols-[1fr_5.5rem_2.75rem] items-center gap-2"
                >
                  <select
                    value={item.motocicletaId}
                    onChange={(e) => actualizarLinea(idx, 'motocicletaId', e.target.value)}
                    aria-label={`Motocicleta línea ${idx + 1}`}
                    className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
                  >
                    {disponibles.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.marca} {m.modelo} ({m.existencias} disp.) · {formatoCOP.format(m.precio)}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={1}
                    required
                    value={item.cantidad}
                    onChange={(e) => actualizarLinea(idx, 'cantidad', Number(e.target.value))}
                    aria-label={`Cantidad línea ${idx + 1}`}
                    className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 font-mono text-sm text-text-primary"
                  />
                  <button
                    type="button"
                    onClick={() => quitarLinea(idx)}
                    disabled={items.length === 1}
                    aria-label={`Quitar línea ${idx + 1}`}
                    className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[var(--radius-control)] text-text-secondary hover:bg-status-danger/15 hover:text-status-danger disabled:opacity-30"
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
            <div>
              <p className="font-mono text-xs text-text-muted">TOTAL ESTIMADO</p>
              <p className="font-mono text-xl font-semibold text-text-primary">
                {formatoCOP.format(totalEstimado)}
              </p>
            </div>
            <button
              type="submit"
              disabled={cargando || items.length === 0 || !clienteId}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] bg-brand-primary px-5 text-sm font-semibold text-text-inverted hover:bg-brand-primary/90 disabled:opacity-50"
            >
              <Check className="size-4" aria-hidden="true" />
              <span>{cargando ? 'Procesando...' : 'Confirmar venta'}</span>
            </button>
          </div>
        </form>

        <div className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-border-subtle bg-surface-card p-5">
          <div className="flex items-center gap-2">
            <Search className="size-4 text-brand-accent" aria-hidden="true" />
            <h2 className="text-base font-semibold text-text-primary">Consultar ventas</h2>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={ventaIdBuscar}
              onChange={(e) => setVentaIdBuscar(e.target.value)}
              placeholder="Buscar por ID de venta..."
              aria-label="Buscar por ID de venta"
              className="min-h-11 flex-1 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 font-mono text-xs text-text-primary placeholder:text-text-muted"
            />
            <button
              type="button"
              onClick={() => consultarPorId(ventaIdBuscar)}
              disabled={cargando || !ventaIdBuscar.trim()}
              className="min-h-11 cursor-pointer rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated px-4 text-xs font-medium text-text-primary hover:bg-surface-canvas disabled:opacity-50"
            >
              Buscar
            </button>
          </div>

          <div className="flex gap-2 border-t border-border-subtle pt-4">
            <select
              value={clienteConsultaId}
              onChange={(e) => setClienteConsultaId(e.target.value)}
              aria-label="Cliente para listar ventas"
              className="min-h-11 flex-1 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
            >
              {clientes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={consultarPorCliente}
              disabled={cargando || !clienteConsultaId}
              className="min-h-11 cursor-pointer rounded-[var(--radius-control)] bg-brand-accent px-4 text-xs font-semibold text-text-inverted hover:bg-brand-accent/90 disabled:opacity-50"
            >
              Listar
            </button>
          </div>

          {ventasCliente.length > 0 && (
            <ul className="flex max-h-60 flex-col gap-2 overflow-y-auto pt-1">
              {ventasCliente.map((v) => (
                <li
                  key={v.id}
                  className="flex items-center justify-between gap-2 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas p-3 text-xs"
                >
                  <div>
                    <p className="font-mono text-text-primary">
                      {v.id.slice(0, 8)} · {formatoCOP.format(v.total)}
                    </p>
                    <p className="text-text-muted">
                      {new Date(v.fecha).toLocaleDateString('es-CO')} · {v.estado.toUpperCase()}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => consultarPorId(v.id)}
                    className="min-h-9 cursor-pointer rounded-[var(--radius-control)] border border-border-subtle px-2.5 text-xs text-brand-accent hover:bg-surface-elevated"
                  >
                    Ver
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {ventaReciente && (
        <div className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-border-accent/50 bg-surface-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Receipt className="size-4 text-brand-accent" aria-hidden="true" />
              <div>
                <p className="font-mono text-xs text-brand-accent">COMPROBANTE DE VENTA</p>
                <h3 className="font-mono text-sm font-semibold text-text-primary">
                  ID: {ventaReciente.id}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={clsx(
                  'rounded-full border px-3 py-1 font-mono text-xs uppercase',
                  ventaReciente.estado === 'confirmada'
                    ? 'border-status-success/40 bg-status-success/10 text-status-success'
                    : 'border-status-danger/40 bg-status-danger/10 text-status-danger',
                )}
              >
                {ventaReciente.estado}
              </span>

              {ventaReciente.estado === 'confirmada' && (
                <button
                  type="button"
                  onClick={() => anular(ventaReciente.id)}
                  disabled={cargando}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-[var(--radius-control)] border border-status-danger/40 bg-status-danger/10 px-3.5 text-xs font-semibold text-status-danger hover:bg-status-danger/20 disabled:opacity-50"
                >
                  <Ban className="size-3.5" aria-hidden="true" />
                  <span>Anular venta</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {ventaReciente.detalles.map((d) => (
              <div
                key={d.id}
                className="rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas p-3 text-xs"
              >
                <p className="font-semibold text-text-primary">
                  {d.motocicleta ? `${d.motocicleta.marca} ${d.motocicleta.modelo}` : d.motocicletaId}
                </p>
                <p className="mt-1 font-mono text-text-secondary">
                  {d.cantidad} × {formatoCOP.format(d.precioUnitario)} ={' '}
                  <span className="text-text-primary">{formatoCOP.format(d.subtotal)}</span>
                </p>
              </div>
            ))}
          </div>

          <p className="border-t border-border-subtle pt-3 text-right font-mono text-base font-semibold text-text-primary">
            Total: {formatoCOP.format(ventaReciente.total)}
          </p>
        </div>
      )}
    </div>
  );
}
