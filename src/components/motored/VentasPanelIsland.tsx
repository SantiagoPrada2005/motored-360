import { useState, type SyntheticEvent } from 'react';
import { actions } from 'astro:actions';
import clsx from 'clsx';
import {
  ShoppingCart,
  Plus,
  Trash2,
  Search,
  Ban,
  Receipt,
  Check,
  Calendar,
  RotateCcw,
} from 'lucide-react';
import type { ClienteSelect, MotocicletaSelect } from '@/db/schema';
import type { CitaDetallada } from '@/lib/services/mantenimiento';
import type { VentaDetallada, VentaListadoItem, VentaResumen } from '@/lib/services/ventas';

interface Props {
  clientes: ClienteSelect[];
  motocicletas: MotocicletaSelect[];
  ventasIniciales: VentaListadoItem[];
  clienteInicialId?: string | undefined;
  motoInicialId?: string | undefined;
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

function obtenerDisponibles(lista: MotocicletaSelect[]): MotocicletaSelect[] {
  return lista.filter((m) => m.estado === 'disponible' && m.existencias > 0);
}

export default function VentasPanelIsland({
  clientes,
  motocicletas,
  ventasIniciales,
  clienteInicialId,
  motoInicialId,
}: Props) {
  const [motos, setMotos] = useState<MotocicletaSelect[]>(motocicletas);
  const [ventasRecientes, setVentasRecientes] = useState<VentaListadoItem[]>(ventasIniciales);

  const disponibles = obtenerDisponibles(motos);
  const clientePorDefecto =
    (clienteInicialId && clientes.find((c) => c.id === clienteInicialId)?.id) ||
    clientes[0]?.id ||
    '';
  const motoPorDefecto =
    (motoInicialId && disponibles.find((m) => m.id === motoInicialId)?.id) ||
    disponibles[0]?.id ||
    '';

  const [clienteId, setClienteId] = useState(clientePorDefecto);
  const [fechaCita, setFechaCita] = useState('');
  const [items, setItems] = useState<ItemBorrador[]>(
    motoPorDefecto ? [{ motocicletaId: motoPorDefecto, cantidad: 1 }] : [],
  );
  const [ventaReciente, setVentaReciente] = useState<VentaDetallada | null>(null);
  const [citasRecientes, setCitasRecientes] = useState<CitaDetallada[]>([]);

  const [clienteConsultaId, setClienteConsultaId] = useState(clientePorDefecto);
  const [ventasCliente, setVentasCliente] = useState<VentaResumen[] | null>(null);
  const [ventaIdBuscar, setVentaIdBuscar] = useState('');
  const [confirmarAnularId, setConfirmarAnularId] = useState<string | null>(null);

  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState<{ tipo: 'ok' | 'error'; texto: string } | null>(null);

  const mapaMotos = new Map(motos.map((m) => [m.id, m]));
  const mapaClientes = new Map(clientes.map((c) => [c.id, c]));

  const totalEstimado = items.reduce((acc, item) => {
    const moto = mapaMotos.get(item.motocicletaId);
    return acc + (moto ? moto.precio * item.cantidad : 0);
  }, 0);

  const idsSeleccionados = new Set(items.map((i) => i.motocicletaId));
  const hayLineasDisponibles = disponibles.some((m) => !idsSeleccionados.has(m.id));

  async function sincronizarDatos(reiniciarBorrador: boolean) {
    const [resMotos, resVentas] = await Promise.all([
      actions.inventario.listar({}),
      actions.ventas.listar(),
    ]);

    if (resMotos.data) {
      setMotos(resMotos.data);
      if (reiniciarBorrador) {
        const nuevasDisponibles = obtenerDisponibles(resMotos.data);
        setItems(
          nuevasDisponibles[0] ? [{ motocicletaId: nuevasDisponibles[0].id, cantidad: 1 }] : [],
        );
      }
    }

    if (resVentas.data) {
      setVentasRecientes(resVentas.data);
    }
  }

  function agregarLinea() {
    const siguiente = disponibles.find((m) => !idsSeleccionados.has(m.id));
    if (!siguiente) return;
    setItems([...items, { motocicletaId: siguiente.id, cantidad: 1 }]);
  }

  function actualizarMotoLinea(indice: number, nuevaMotoId: string) {
    const moto = mapaMotos.get(nuevaMotoId);
    setItems(
      items.map((item, idx) => {
        if (idx !== indice) return item;
        const max = moto?.existencias ?? 1;
        return {
          motocicletaId: nuevaMotoId,
          cantidad: Math.min(Math.max(1, item.cantidad), Math.max(1, max)),
        };
      }),
    );
  }

  function actualizarCantidadLinea(indice: number, valor: number) {
    setItems(
      items.map((item, idx) => {
        if (idx !== indice) return item;
        const moto = mapaMotos.get(item.motocicletaId);
        const max = moto?.existencias ?? 99;
        const cantidadSegura = Number.isFinite(valor)
          ? Math.min(Math.max(1, Math.trunc(valor)), Math.max(1, max))
          : 1;
        return { ...item, cantidad: cantidadSegura };
      }),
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
    setConfirmarAnularId(null);

    try {
      const { data, error } = await actions.ventas.registrar({
        clienteId,
        fechaCita: fechaCita ? new Date(`${fechaCita}T09:00:00`) : undefined,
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
        setCitasRecientes(data.citas);
        setFechaCita('');
        await sincronizarDatos(true);
        setMensaje({
          tipo: 'ok',
          texto: `Venta ${data.venta.id.slice(0, 8)} confirmada. Inventario descontado y ${data.citas.length} cita(s) de alistamiento programada(s).`,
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
    setConfirmarAnularId(null);
    try {
      const { data, error } = await actions.ventas.consultar({ id: id.trim() });
      if (error) {
        setMensaje({ tipo: 'error', texto: error.message });
        return;
      }
      if (data) {
        setVentaReciente(data);
        setCitasRecientes([]);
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
        setConfirmarAnularId(null);
        setVentasCliente((prev) =>
          prev ? prev.map((v) => (v.id === data.id ? { ...v, estado: data.estado } : v)) : null,
        );
        await sincronizarDatos(false);
        setMensaje({
          tipo: 'ok',
          texto: `Venta ${data.id.slice(0, 8)} anulada y existencias repuestas en inventario.`,
        });
      }
    } finally {
      setCargando(false);
    }
  }

  const clienteComprobante = ventaReciente ? mapaClientes.get(ventaReciente.clienteId) : null;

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

          <div className="grid gap-3 sm:grid-cols-[1fr_12rem]">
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

            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Alistamiento (opcional)
              <input
                type="date"
                value={fechaCita}
                onChange={(e) => setFechaCita(e.target.value)}
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 font-mono text-xs text-text-primary"
              />
            </label>
          </div>

          {clientes.length === 0 && (
            <p className="rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas p-3 text-xs text-text-secondary">
              Debes registrar al menos un cliente antes de facturar.{' '}
              <a href="/clientes" className="font-semibold text-brand-accent underline">
                Ir a Clientes
              </a>
            </p>
          )}

          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                Detalle de motocicletas
              </span>
              <button
                type="button"
                onClick={agregarLinea}
                disabled={!hayLineasDisponibles}
                className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-[var(--radius-control)] border border-border-subtle px-3 text-xs text-brand-accent hover:bg-surface-elevated disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Plus className="size-3.5" aria-hidden="true" />
                <span>Agregar línea</span>
              </button>
            </div>

            {items.length === 0 ? (
              <p className="rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas p-3 text-xs text-text-secondary">
                No hay motocicletas disponibles en inventario para vender.{' '}
                <a href="/inventario" className="font-semibold text-brand-accent underline">
                  Revisar Inventario
                </a>
              </p>
            ) : (
              items.map((item, idx) => {
                const motoActual = mapaMotos.get(item.motocicletaId);
                const subtotalLinea = motoActual ? motoActual.precio * item.cantidad : 0;

                return (
                  <div
                    key={`${item.motocicletaId}-${idx}`}
                    className="flex flex-col gap-1.5 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas/60 p-2.5"
                  >
                    <div className="grid grid-cols-[1fr_5.5rem_2.75rem] items-center gap-2">
                      <select
                        value={item.motocicletaId}
                        onChange={(e) => actualizarMotoLinea(idx, e.target.value)}
                        aria-label={`Motocicleta línea ${idx + 1}`}
                        className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
                      >
                        {disponibles
                          .filter(
                            (m) => m.id === item.motocicletaId || !idsSeleccionados.has(m.id),
                          )
                          .map((m) => (
                            <option key={m.id} value={m.id}>
                              {m.marca} {m.modelo} ({m.existencias} disp.) ·{' '}
                              {formatoCOP.format(m.precio)}
                            </option>
                          ))}
                      </select>
                      <input
                        type="number"
                        min={1}
                        max={motoActual?.existencias ?? 1}
                        required
                        value={item.cantidad}
                        onChange={(e) => actualizarCantidadLinea(idx, Number(e.target.value))}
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
                    {motoActual && (
                      <div className="flex items-center justify-between px-1 font-mono text-[11px] text-text-muted">
                        <span>Stock disponible: {motoActual.existencias} ud.</span>
                        <span className="text-text-secondary">
                          Subtotal: {formatoCOP.format(subtotalLinea)}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })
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
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Search className="size-4 text-brand-accent" aria-hidden="true" />
              <h2 className="text-base font-semibold text-text-primary">Consultar ventas</h2>
            </div>
            {ventasCliente !== null && (
              <button
                type="button"
                onClick={() => setVentasCliente(null)}
                className="inline-flex items-center gap-1 text-xs text-brand-accent hover:underline"
              >
                <RotateCcw className="size-3" aria-hidden="true" />
                <span>Ver recientes</span>
              </button>
            )}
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
              Filtrar
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
              {ventasCliente !== null ? 'Ventas del cliente seleccionado' : 'Ventas recientes'}
            </p>

            {(ventasCliente ?? ventasRecientes).length === 0 ? (
              <p className="rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas p-3 text-xs text-text-secondary">
                No hay ventas registradas para mostrar.
              </p>
            ) : (
              <ul className="flex max-h-64 flex-col gap-2 overflow-y-auto pt-1">
                {(ventasCliente ?? ventasRecientes).map((v) => {
                  const nombreCliente = 'clienteNombre' in v ? v.clienteNombre : null;
                  return (
                    <li
                      key={v.id}
                      className="flex items-center justify-between gap-2 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas p-3 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-mono text-text-primary">
                          {v.id.slice(0, 8)} · {formatoCOP.format(v.total)}
                        </p>
                        <p className="truncate text-text-muted">
                          {nombreCliente ? `${nombreCliente} · ` : ''}
                          {new Date(v.fecha).toLocaleDateString('es-CO')} ·{' '}
                          <span
                            className={
                              v.estado === 'confirmada'
                                ? 'text-status-success'
                                : 'text-status-danger'
                            }
                          >
                            {v.estado.toUpperCase()}
                          </span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => consultarPorId(v.id)}
                        className="min-h-9 shrink-0 cursor-pointer rounded-[var(--radius-control)] border border-border-subtle px-2.5 text-xs text-brand-accent hover:bg-surface-elevated"
                      >
                        Ver
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>

      {ventaReciente && (
        <div className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-border-accent/50 bg-surface-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Receipt className="size-4 text-brand-accent" aria-hidden="true" />
              <div>
                <p className="font-mono text-xs text-brand-accent">COMPROBANTE DE VENTA</p>
                <h3 className="font-mono text-sm font-semibold text-text-primary">
                  ID: {ventaReciente.id}
                </h3>
                <p className="text-xs text-text-secondary">
                  {clienteComprobante
                    ? `${clienteComprobante.nombre} (${clienteComprobante.identificacion})`
                    : ventaReciente.clienteId}{' '}
                  · {new Date(ventaReciente.fecha).toLocaleString('es-CO')}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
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

              {ventaReciente.estado === 'confirmada' &&
                (confirmarAnularId === ventaReciente.id ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => anular(ventaReciente.id)}
                      disabled={cargando}
                      className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-[var(--radius-control)] bg-status-danger px-3.5 text-xs font-semibold text-text-inverted hover:bg-status-danger/90 disabled:opacity-50"
                    >
                      <Ban className="size-3.5" aria-hidden="true" />
                      <span>Confirmar anulación</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmarAnularId(null)}
                      disabled={cargando}
                      className="min-h-11 cursor-pointer rounded-[var(--radius-control)] border border-border-subtle px-3 text-xs text-text-secondary hover:text-text-primary"
                    >
                      Cancelar
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmarAnularId(ventaReciente.id)}
                    disabled={cargando}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-[var(--radius-control)] border border-status-danger/40 bg-status-danger/10 px-3.5 text-xs font-semibold text-status-danger hover:bg-status-danger/20 disabled:opacity-50"
                  >
                    <Ban className="size-3.5" aria-hidden="true" />
                    <span>Anular venta</span>
                  </button>
                ))}
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {ventaReciente.detalles.map((d) => (
              <div
                key={d.id}
                className="rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas p-3 text-xs"
              >
                <p className="font-semibold text-text-primary">
                  {d.motocicleta
                    ? `${d.motocicleta.marca} ${d.motocicleta.modelo}`
                    : d.motocicletaId}
                </p>
                <p className="mt-1 font-mono text-text-secondary">
                  {d.cantidad} × {formatoCOP.format(d.precioUnitario)} ={' '}
                  <span className="text-text-primary">{formatoCOP.format(d.subtotal)}</span>
                </p>
              </div>
            ))}
          </div>

          {citasRecientes.length > 0 && (
            <div className="flex flex-col gap-2 border-t border-border-subtle pt-3">
              <div className="flex items-center gap-1.5 text-xs font-medium text-brand-accent">
                <Calendar className="size-3.5" aria-hidden="true" />
                <span>Citas de alistamiento generadas automáticamente</span>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {citasRecientes.map((cita) => (
                  <div
                    key={cita.id}
                    className="rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 py-2 text-xs"
                  >
                    <p className="font-mono text-text-primary">
                      Cita {cita.id.slice(0, 8)} ·{' '}
                      {new Date(cita.fechaProgramada).toLocaleDateString('es-CO')}
                    </p>
                    <p className="text-text-muted">{cita.observaciones ?? 'Alistamiento'}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <p className="border-t border-border-subtle pt-3 text-right font-mono text-base font-semibold text-text-primary">
            Total: {formatoCOP.format(ventaReciente.total)}
          </p>
        </div>
      )}
    </div>
  );
}
