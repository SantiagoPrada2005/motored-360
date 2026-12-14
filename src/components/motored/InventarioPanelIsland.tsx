import { useState, type SyntheticEvent } from 'react';
import { actions } from 'astro:actions';
import clsx from 'clsx';
import { Bike, Plus, Search, Pencil, Trash2, X, Check, ShoppingCart } from 'lucide-react';
import type { EstadoMotocicleta, MotocicletaSelect, Rol } from '@/db/schema';

interface Props {
  iniciales: MotocicletaSelect[];
  rol: Rol;
}

const BADGE_ESTADO: Record<EstadoMotocicleta, string> = {
  disponible: 'border-status-success/35 bg-status-success/12 text-status-success',
  agotada: 'border-status-warning/35 bg-status-warning/12 text-status-warning',
  inactiva: 'border-status-danger/35 bg-status-danger/12 text-status-danger',
};

const formatoCOP = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

export default function InventarioPanelIsland({ iniciales, rol }: Props) {
  const puedeEditar = rol === 'administrador' || rol === 'vendedor';
  const puedeVender = rol === 'administrador' || rol === 'vendedor';
  const [motos, setMotos] = useState<MotocicletaSelect[]>(iniciales);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState<EstadoMotocicleta | ''>('');
  const [mostrarForm, setMostrarForm] = useState(false);
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [confirmarEliminarId, setConfirmarEliminarId] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState<{ tipo: 'ok' | 'error'; texto: string } | null>(null);

  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [cilindraje, setCilindraje] = useState('150');
  const [anio, setAnio] = useState('2026');
  const [precio, setPrecio] = useState('');
  const [existencias, setExistencias] = useState('1');
  const [estado, setEstado] = useState<EstadoMotocicleta>('disponible');

  function limpiarForm() {
    setEditandoId(null);
    setMarca('');
    setModelo('');
    setCilindraje('150');
    setAnio('2026');
    setPrecio('');
    setExistencias('1');
    setEstado('disponible');
    setMostrarForm(false);
  }

  function iniciarEdicion(moto: MotocicletaSelect) {
    setEditandoId(moto.id);
    setMarca(moto.marca);
    setModelo(moto.modelo);
    setCilindraje(String(moto.cilindraje));
    setAnio(String(moto.anio));
    setPrecio(String(moto.precio));
    setExistencias(String(moto.existencias));
    setEstado(moto.estado);
    setMostrarForm(true);
    setMensaje(null);
  }

  async function recargar() {
    const { data, error } = await actions.inventario.listar({});
    if (error) {
      setMensaje({ tipo: 'error', texto: error.message });
      return;
    }
    if (data) {
      setMotos(data);
    }
  }

  async function guardarMotocicleta(evento: SyntheticEvent<HTMLFormElement>) {
    evento.preventDefault();
    setCargando(true);
    setMensaje(null);

    const payload = {
      marca: marca.trim(),
      modelo: modelo.trim(),
      cilindraje: Number(cilindraje),
      anio: Number(anio),
      precio: Number(precio),
      existencias: Number(existencias),
      estado,
    };

    try {
      const resultado = editandoId
        ? await actions.inventario.actualizar({ id: editandoId, ...payload })
        : await actions.inventario.crear(payload);

      if (resultado.error) {
        setMensaje({ tipo: 'error', texto: resultado.error.message });
        return;
      }

      await recargar();
      limpiarForm();
      setMensaje({
        tipo: 'ok',
        texto: editandoId
          ? 'Motocicleta actualizada correctamente.'
          : 'Motocicleta registrada en inventario.',
      });
    } finally {
      setCargando(false);
    }
  }

  function actualizarExistenciasForm(valor: string) {
    setExistencias(valor);
    const cantidad = Number(valor);
    if (!Number.isFinite(cantidad)) return;
    if (cantidad <= 0 && estado === 'disponible') {
      setEstado('agotada');
    } else if (cantidad > 0 && estado === 'agotada') {
      setEstado('disponible');
    }
  }

  async function ajustarStock(moto: MotocicletaSelect, delta: number) {
    const nuevasExistencias = Math.max(0, moto.existencias + delta);
    if (nuevasExistencias === moto.existencias) return;

    let nuevoEstado = moto.estado;
    if (nuevasExistencias === 0 && moto.estado === 'disponible') {
      nuevoEstado = 'agotada';
    } else if (nuevasExistencias > 0 && moto.estado === 'agotada') {
      nuevoEstado = 'disponible';
    }

    setCargando(true);
    setMensaje(null);
    try {
      const { error } = await actions.inventario.actualizar({
        id: moto.id,
        existencias: nuevasExistencias,
        estado: nuevoEstado,
      });
      if (error) {
        setMensaje({ tipo: 'error', texto: error.message });
        return;
      }
      await recargar();
      setMensaje({
        tipo: 'ok',
        texto: `Stock de ${moto.marca} ${moto.modelo} actualizado a ${nuevasExistencias} ud.`,
      });
    } finally {
      setCargando(false);
    }
  }

  async function eliminar(id: string, nombre: string) {
    setCargando(true);
    setMensaje(null);
    try {
      const { error } = await actions.inventario.eliminar({ id });
      if (error) {
        setMensaje({ tipo: 'error', texto: error.message });
        return;
      }
      await recargar();
      setConfirmarEliminarId(null);
      setMensaje({ tipo: 'ok', texto: `${nombre} eliminada del inventario.` });
    } finally {
      setCargando(false);
    }
  }

  const filtradas = motos.filter((m) => {
    const coincideTexto =
      busqueda.trim() === '' ||
      `${m.marca} ${m.modelo} ${m.anio}`.toLowerCase().includes(busqueda.toLowerCase());
    const coincideEstado = filtroEstado === '' || m.estado === filtroEstado;
    return coincideTexto && coincideEstado;
  });

  const disponibles = motos.filter((m) => m.estado === 'disponible' && m.existencias > 0).length;
  const totalUnidades = motos.reduce((acc, m) => acc + m.existencias, 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-[var(--radius-card)] border border-border-subtle bg-surface-card p-4">
          <p className="font-mono text-xs text-text-muted">MODELOS REGISTRADOS</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-text-primary">{motos.length}</p>
        </div>
        <div className="rounded-[var(--radius-card)] border border-border-subtle bg-surface-card p-4">
          <p className="font-mono text-xs text-text-muted">DISPONIBLES PARA VENTA</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-status-success">{disponibles}</p>
        </div>
        <div className="rounded-[var(--radius-card)] border border-border-subtle bg-surface-card p-4">
          <p className="font-mono text-xs text-text-muted">UNIDADES EN STOCK</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-brand-accent">{totalUnidades}</p>
        </div>
      </div>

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
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative min-w-56 flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por marca, modelo o año..."
              aria-label="Buscar motocicletas"
              className="min-h-11 w-full rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas pr-3 pl-9 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-accent"
            />
          </div>

          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value as EstadoMotocicleta | '')}
            aria-label="Filtrar por estado"
            className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary focus:border-brand-accent"
          >
            <option value="">Todos los estados</option>
            <option value="disponible">Disponible</option>
            <option value="agotada">Agotada</option>
            <option value="inactiva">Inactiva</option>
          </select>
        </div>

        {puedeEditar ? (
          <button
            type="button"
            onClick={() => {
              limpiarForm();
              setMostrarForm(true);
            }}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-control)] bg-brand-primary px-4 text-sm font-semibold text-text-inverted transition-colors hover:bg-brand-primary/90"
          >
            <Plus className="size-4" aria-hidden="true" />
            <span>Nueva motocicleta</span>
          </button>
        ) : (
          <span className="font-mono text-xs text-text-muted">
            Solo administrador y vendedor pueden crear o editar unidades
          </span>
        )}
      </div>

      {puedeEditar && mostrarForm && (
        <form
          onSubmit={guardarMotocicleta}
          className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-border-accent/50 bg-surface-card p-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-text-primary">
              {editandoId ? 'Editar motocicleta' : 'Registrar nueva motocicleta'}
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

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Marca
              <input
                type="text"
                required
                value={marca}
                onChange={(e) => setMarca(e.target.value)}
                placeholder="Yamaha"
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Modelo
              <input
                type="text"
                required
                value={modelo}
                onChange={(e) => setModelo(e.target.value)}
                placeholder="MT-03"
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Cilindraje (cc)
              <input
                type="number"
                required
                min={50}
                step={1}
                value={cilindraje}
                onChange={(e) => setCilindraje(e.target.value)}
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 font-mono text-sm text-text-primary"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Año
              <input
                type="number"
                required
                min={1900}
                max={2100}
                step={1}
                value={anio}
                onChange={(e) => setAnio(e.target.value)}
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 font-mono text-sm text-text-primary"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Precio (COP)
              <input
                type="number"
                required
                min={1}
                step="any"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
                placeholder="28500000"
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 font-mono text-sm text-text-primary"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Existencias
              <input
                type="number"
                required
                min={0}
                step={1}
                value={existencias}
                onChange={(e) => actualizarExistenciasForm(e.target.value)}
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 font-mono text-sm text-text-primary"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Estado
              <select
                value={estado}
                onChange={(e) => setEstado(e.target.value as EstadoMotocicleta)}
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
              >
                <option value="disponible">Disponible</option>
                <option value="agotada">Agotada</option>
                <option value="inactiva">Inactiva</option>
              </select>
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
              <span>
                {cargando
                  ? 'Guardando...'
                  : editandoId
                    ? 'Guardar cambios'
                    : 'Registrar motocicleta'}
              </span>
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-[var(--radius-card)] border border-border-subtle bg-surface-card">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border-subtle font-mono text-xs uppercase tracking-wider text-text-muted">
              <th className="px-4 py-3.5">Unidad</th>
              <th className="px-4 py-3.5">Cilindraje</th>
              <th className="px-4 py-3.5">Año</th>
              <th className="px-4 py-3.5">Precio</th>
              <th className="px-4 py-3.5">Stock</th>
              <th className="px-4 py-3.5">Estado</th>
              {(puedeEditar || puedeVender) && <th className="px-4 py-3.5 text-right">Acciones</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {filtradas.length === 0 ? (
              <tr>
                <td
                  colSpan={puedeEditar || puedeVender ? 7 : 6}
                  className="px-4 py-10 text-center text-sm text-text-secondary"
                >
                  <div className="flex flex-col items-center gap-3">
                    <span>No hay motocicletas que coincidan con el filtro actual.</span>
                    {puedeEditar && motos.length === 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          limpiarForm();
                          setMostrarForm(true);
                        }}
                        className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] bg-brand-primary px-4 text-xs font-semibold text-text-inverted hover:bg-brand-primary/90"
                      >
                        <Plus className="size-4" aria-hidden="true" />
                        <span>Registrar primera motocicleta</span>
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              filtradas.map((m) => (
                <tr key={m.id} className="transition-colors hover:bg-surface-elevated/50">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <Bike className="size-4 shrink-0 text-brand-accent" aria-hidden="true" />
                      <div>
                        <p className="font-medium text-text-primary">
                          {m.marca} {m.modelo}
                        </p>
                        <p className="font-mono text-xs text-text-muted">{m.id.slice(0, 8)}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-text-secondary">{m.cilindraje} cc</td>
                  <td className="px-4 py-3.5 font-mono text-text-secondary">{m.anio}</td>
                  <td className="px-4 py-3.5 font-mono font-medium text-text-primary">
                    {formatoCOP.format(m.precio)}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-text-primary">
                    {puedeEditar ? (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => ajustarStock(m, -1)}
                          disabled={cargando || m.existencias <= 0}
                          aria-label={`Disminuir stock de ${m.marca} ${m.modelo}`}
                          className="inline-flex size-7 cursor-pointer items-center justify-center rounded-[var(--radius-control)] border border-border-subtle text-text-secondary hover:bg-surface-elevated hover:text-text-primary disabled:opacity-35"
                        >
                          -
                        </button>
                        <span className="min-w-6 text-center">{m.existencias}</span>
                        <button
                          type="button"
                          onClick={() => ajustarStock(m, 1)}
                          disabled={cargando}
                          aria-label={`Aumentar stock de ${m.marca} ${m.modelo}`}
                          className="inline-flex size-7 cursor-pointer items-center justify-center rounded-[var(--radius-control)] border border-border-subtle text-text-secondary hover:bg-surface-elevated hover:text-text-primary disabled:opacity-35"
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      m.existencias
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={clsx(
                        'inline-flex rounded-full border px-2.5 py-0.5 font-mono text-xs uppercase',
                        BADGE_ESTADO[m.estado],
                      )}
                    >
                      {m.estado}
                    </span>
                  </td>
                  {(puedeEditar || puedeVender) && (
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1">
                        {puedeVender && m.estado === 'disponible' && m.existencias > 0 && (
                          <a
                            href={`/ventas?motoId=${m.id}`}
                            aria-label={`Vender ${m.marca} ${m.modelo}`}
                            title="Registrar venta"
                            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[var(--radius-control)] text-text-secondary hover:bg-surface-elevated hover:text-brand-accent"
                          >
                            <ShoppingCart className="size-4" aria-hidden="true" />
                          </a>
                        )}
                        {puedeEditar && (
                          <>
                            <button
                              type="button"
                              onClick={() => iniciarEdicion(m)}
                              aria-label={`Editar ${m.marca} ${m.modelo}`}
                              title="Editar motocicleta"
                              className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[var(--radius-control)] text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
                            >
                              <Pencil className="size-4" aria-hidden="true" />
                            </button>
                            {confirmarEliminarId === m.id ? (
                              <div className="inline-flex items-center gap-1 pl-1">
                                <button
                                  type="button"
                                  onClick={() => eliminar(m.id, `${m.marca} ${m.modelo}`)}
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
                                onClick={() => setConfirmarEliminarId(m.id)}
                                disabled={cargando}
                                aria-label={`Eliminar ${m.marca} ${m.modelo}`}
                                title="Eliminar motocicleta"
                                className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[var(--radius-control)] text-text-secondary hover:bg-status-danger/15 hover:text-status-danger disabled:opacity-50"
                              >
                                <Trash2 className="size-4" aria-hidden="true" />
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
