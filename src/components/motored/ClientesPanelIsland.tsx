import { useState, type SyntheticEvent } from 'react';
import { actions } from 'astro:actions';
import clsx from 'clsx';
import {
  Users,
  Plus,
  Search,
  Pencil,
  Trash2,
  History,
  X,
  Check,
  ShoppingCart,
} from 'lucide-react';
import type { ClienteSelect } from '@/db/schema';
import type { VentaDetallada } from '@/lib/services/ventas';

interface Props {
  iniciales: ClienteSelect[];
}

const formatoCOP = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

export default function ClientesPanelIsland({ iniciales }: Props) {
  const [clientes, setClientes] = useState<ClienteSelect[]>(iniciales);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarForm, setMostrarForm] = useState(false);
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [confirmarEliminarId, setConfirmarEliminarId] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState<{ tipo: 'ok' | 'error'; texto: string } | null>(null);

  const [historialCliente, setHistorialCliente] = useState<{
    cliente: ClienteSelect;
    compras: VentaDetallada[];
  } | null>(null);

  const [nombre, setNombre] = useState('');
  const [identificacion, setIdentificacion] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [direccion, setDireccion] = useState('');

  function limpiarForm() {
    setEditandoId(null);
    setNombre('');
    setIdentificacion('');
    setCorreo('');
    setTelefono('');
    setDireccion('');
    setMostrarForm(false);
  }

  function iniciarEdicion(cliente: ClienteSelect) {
    setEditandoId(cliente.id);
    setNombre(cliente.nombre);
    setIdentificacion(cliente.identificacion);
    setCorreo(cliente.correo);
    setTelefono(cliente.telefono);
    setDireccion(cliente.direccion ?? '');
    setMostrarForm(true);
    setMensaje(null);
  }

  async function recargar() {
    const { data, error } = await actions.clientes.listar();
    if (error) {
      setMensaje({ tipo: 'error', texto: error.message });
      return;
    }
    if (data) {
      setClientes(data);
    }
  }

  async function guardarCliente(evento: SyntheticEvent<HTMLFormElement>) {
    evento.preventDefault();
    setCargando(true);
    setMensaje(null);

    const payload = {
      nombre: nombre.trim(),
      identificacion: identificacion.trim(),
      correo: correo.trim(),
      telefono: telefono.trim(),
      direccion: direccion.trim() === '' ? null : direccion.trim(),
    };

    try {
      const resultado = editandoId
        ? await actions.clientes.actualizar({ id: editandoId, ...payload })
        : await actions.clientes.crear(payload);

      if (resultado.error) {
        setMensaje({ tipo: 'error', texto: resultado.error.message });
        return;
      }

      await recargar();
      limpiarForm();
      setMensaje({
        tipo: 'ok',
        texto: editandoId ? 'Cliente actualizado correctamente.' : 'Cliente registrado con éxito.',
      });
    } finally {
      setCargando(false);
    }
  }

  async function eliminar(id: string, nombreCliente: string) {
    setCargando(true);
    setMensaje(null);
    try {
      const { error } = await actions.clientes.eliminar({ id });
      if (error) {
        setMensaje({ tipo: 'error', texto: error.message });
        return;
      }
      await recargar();
      setConfirmarEliminarId(null);
      if (historialCliente?.cliente.id === id) {
        setHistorialCliente(null);
      }
      setMensaje({ tipo: 'ok', texto: `Cliente ${nombreCliente} eliminado.` });
    } finally {
      setCargando(false);
    }
  }

  async function verCompras(cliente: ClienteSelect) {
    setCargando(true);
    setMensaje(null);
    try {
      const { data, error } = await actions.clientes.compras({ clienteId: cliente.id });
      if (error) {
        setMensaje({ tipo: 'error', texto: error.message });
        return;
      }
      setHistorialCliente({ cliente, compras: data ?? [] });
    } finally {
      setCargando(false);
    }
  }

  const filtrados = clientes.filter((c) => {
    if (busqueda.trim() === '') return true;
    const termino = busqueda.toLowerCase();
    return (
      c.nombre.toLowerCase().includes(termino) ||
      c.identificacion.toLowerCase().includes(termino) ||
      c.correo.toLowerCase().includes(termino)
    );
  });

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

      <div className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-border-subtle bg-surface-card p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative min-w-56 flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por nombre, identificación o correo..."
            aria-label="Buscar clientes"
            className="min-h-11 w-full rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas pr-3 pl-9 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-accent"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            limpiarForm();
            setMostrarForm(true);
          }}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-control)] bg-brand-primary px-4 text-sm font-semibold text-text-inverted transition-colors hover:bg-brand-primary/90"
        >
          <Plus className="size-4" aria-hidden="true" />
          <span>Nuevo cliente</span>
        </button>
      </div>

      {mostrarForm && (
        <form
          onSubmit={guardarCliente}
          className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-border-accent/50 bg-surface-card p-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-text-primary">
              {editandoId ? 'Editar cliente' : 'Registrar nuevo cliente'}
            </h2>
            <button
              type="button"
              onClick={limpiarForm}
              aria-label="Cerrar formulario"
              className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[var(--radius-control)] text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Nombre completo
              <input
                type="text"
                required
                minLength={2}
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Carlos Méndez"
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Identificación
              <input
                type="text"
                required
                minLength={5}
                value={identificacion}
                onChange={(e) => setIdentificacion(e.target.value)}
                placeholder="1094882100"
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 font-mono text-sm text-text-primary"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Correo electrónico
              <input
                type="email"
                required
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                placeholder="cliente@correo.com"
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Teléfono
              <input
                type="tel"
                required
                minLength={7}
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                placeholder="3105550199"
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 font-mono text-sm text-text-primary"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-text-secondary sm:col-span-2">
              Dirección (opcional)
              <input
                type="text"
                value={direccion}
                onChange={(e) => setDireccion(e.target.value)}
                placeholder="Cra 14 # 22-40, Roldanillo"
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
              />
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={limpiarForm}
              className="min-h-11 cursor-pointer rounded-[var(--radius-control)] border border-border-subtle px-4 text-sm text-text-secondary hover:text-text-primary"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={cargando}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] bg-brand-accent px-5 text-sm font-semibold text-text-inverted hover:bg-brand-accent/90 disabled:opacity-60"
            >
              <Check className="size-4" aria-hidden="true" />
              <span>{cargando ? 'Guardando...' : 'Guardar cliente'}</span>
            </button>
          </div>
        </form>
      )}

      {historialCliente && (
        <div className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-border-accent/50 bg-surface-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-xs text-brand-accent">HISTORIAL DE COMPRAS</p>
              <h2 className="text-base font-semibold text-text-primary">
                {historialCliente.cliente.nombre} · {historialCliente.cliente.identificacion}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={`/ventas?clienteId=${historialCliente.cliente.id}`}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-[var(--radius-control)] border border-border-accent/50 bg-brand-accent/10 px-3 text-xs font-semibold text-brand-accent hover:bg-brand-accent/20"
              >
                <ShoppingCart className="size-3.5" aria-hidden="true" />
                <span>Registrar venta</span>
              </a>
              <button
                type="button"
                onClick={() => setHistorialCliente(null)}
                aria-label="Cerrar historial"
                className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[var(--radius-control)] text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {historialCliente.compras.length === 0 ? (
            <p className="text-sm text-text-secondary">
              Este cliente aún no registra compras en la plataforma.
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {historialCliente.compras.map((v) => (
                <div
                  key={v.id}
                  className="flex flex-col gap-2 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas p-3.5 text-xs"
                >
                  <div className="flex items-center justify-between font-mono">
                    <span className="text-text-muted">{v.id.slice(0, 8)}</span>
                    <span
                      className={clsx(
                        'rounded-full border px-2 py-0.5 text-[10px] uppercase',
                        v.estado === 'confirmada'
                          ? 'border-status-success/40 bg-status-success/10 text-status-success'
                          : 'border-status-danger/40 bg-status-danger/10 text-status-danger',
                      )}
                    >
                      {v.estado}
                    </span>
                  </div>
                  <p className="font-mono text-sm font-semibold text-text-primary">
                    {formatoCOP.format(v.total)}
                  </p>
                  <p className="text-text-muted">
                    {new Date(v.fecha).toLocaleDateString('es-CO')}
                  </p>
                  <ul className="flex flex-col gap-1 border-t border-border-subtle pt-2 text-[11px] text-text-secondary">
                    {v.detalles.map((d) => (
                      <li key={d.id} className="flex items-center justify-between gap-2">
                        <span className="truncate">
                          {d.cantidad}×{' '}
                          {d.motocicleta
                            ? `${d.motocicleta.marca} ${d.motocicleta.modelo}`
                            : d.motocicletaId}
                        </span>
                        <span className="shrink-0 font-mono text-text-primary">
                          {formatoCOP.format(d.subtotal)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="overflow-x-auto rounded-[var(--radius-card)] border border-border-subtle bg-surface-card">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border-subtle font-mono text-xs uppercase tracking-wider text-text-muted">
              <th className="px-4 py-3.5">Cliente</th>
              <th className="px-4 py-3.5">Identificación</th>
              <th className="px-4 py-3.5">Contacto</th>
              <th className="px-4 py-3.5">Dirección</th>
              <th className="px-4 py-3.5 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {filtrados.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-sm text-text-secondary">
                  No se encontraron clientes registrados.
                </td>
              </tr>
            ) : (
              filtrados.map((c) => (
                <tr key={c.id} className="transition-colors hover:bg-surface-elevated/50">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <Users className="size-4 shrink-0 text-brand-accent" aria-hidden="true" />
                      <span className="font-medium text-text-primary">{c.nombre}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-text-secondary">{c.identificacion}</td>
                  <td className="px-4 py-3.5">
                    <p className="text-text-primary">{c.correo}</p>
                    <p className="font-mono text-xs text-text-muted">{c.telefono}</p>
                  </td>
                  <td className="px-4 py-3.5 text-text-secondary">{c.direccion ?? '—'}</td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <a
                        href={`/ventas?clienteId=${c.id}`}
                        aria-label={`Vender a ${c.nombre}`}
                        title="Registrar venta"
                        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[var(--radius-control)] text-text-secondary hover:bg-surface-elevated hover:text-brand-accent"
                      >
                        <ShoppingCart className="size-4" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => verCompras(c)}
                        aria-label={`Ver compras de ${c.nombre}`}
                        title="Ver historial de compras"
                        className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[var(--radius-control)] text-text-secondary hover:bg-surface-elevated hover:text-brand-accent"
                      >
                        <History className="size-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => iniciarEdicion(c)}
                        aria-label={`Editar ${c.nombre}`}
                        title="Editar cliente"
                        className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[var(--radius-control)] text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
                      >
                        <Pencil className="size-4" aria-hidden="true" />
                      </button>
                      {confirmarEliminarId === c.id ? (
                        <div className="inline-flex items-center gap-1 pl-1">
                          <button
                            type="button"
                            onClick={() => eliminar(c.id, c.nombre)}
                            disabled={cargando}
                            className="min-h-9 cursor-pointer rounded-[var(--radius-control)] bg-status-danger px-2.5 text-xs font-semibold text-text-inverted hover:bg-status-danger/90 disabled:opacity-50"
                          >
                            Eliminar
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmarEliminarId(null)}
                            disabled={cargando}
                            className="min-h-9 cursor-pointer rounded-[var(--radius-control)] border border-border-subtle px-2 text-xs text-text-secondary hover:text-text-primary"
                          >
                            No
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmarEliminarId(c.id)}
                          disabled={cargando}
                          aria-label={`Eliminar ${c.nombre}`}
                          title="Eliminar cliente"
                          className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[var(--radius-control)] text-text-secondary hover:bg-status-danger/15 hover:text-status-danger disabled:opacity-50"
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
