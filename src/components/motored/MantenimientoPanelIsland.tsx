import { useState, type SyntheticEvent } from 'react';
import { actions } from 'astro:actions';
import clsx from 'clsx';
import { Wrench, Calendar, ClipboardCheck, History, Check } from 'lucide-react';
import type { ClienteSelect, EstadoMantenimiento, MotocicletaSelect } from '@/db/schema';
import type { HistorialMantenimiento } from '@/lib/services/mantenimiento';

interface Props {
  clientes: ClienteSelect[];
  motocicletas: MotocicletaSelect[];
}

type Vista = 'cita' | 'servicio' | 'historial';

const BADGE_ESTADO: Record<EstadoMantenimiento, string> = {
  programada: 'border-brand-accent/35 bg-brand-accent/12 text-brand-accent',
  en_proceso: 'border-status-warning/35 bg-status-warning/12 text-status-warning',
  finalizada: 'border-status-success/35 bg-status-success/12 text-status-success',
  cancelada: 'border-status-danger/35 bg-status-danger/12 text-status-danger',
};

export default function MantenimientoPanelIsland({ clientes, motocicletas }: Props) {
  const [vista, setVista] = useState<Vista>('cita');
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState<{ tipo: 'ok' | 'error'; texto: string } | null>(null);

  const [clienteId, setClienteId] = useState(clientes[0]?.id ?? '');
  const [motoId, setMotoId] = useState(motocicletas[0]?.id ?? '');
  const [fechaProgramada, setFechaProgramada] = useState('');
  const [obsCita, setObsCita] = useState('');

  const [motoServicioId, setMotoServicioId] = useState(motocicletas[0]?.id ?? '');
  const [servicioDesc, setServicioDesc] = useState('');
  const [fechaServicio, setFechaServicio] = useState('');
  const [citaIdOpcional, setCitaIdOpcional] = useState('');
  const [obsServicio, setObsServicio] = useState('');

  const [clienteHistorialId, setClienteHistorialId] = useState(clientes[0]?.id ?? '');
  const [historial, setHistorial] = useState<HistorialMantenimiento | null>(null);

  async function agendar(evento: SyntheticEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!clienteId || !motoId || !fechaProgramada) return;
    setCargando(true);
    setMensaje(null);
    try {
      const { data, error } = await actions.mantenimiento.agendarCita({
        clienteId,
        motocicletaId: motoId,
        fechaProgramada: new Date(fechaProgramada),
        observaciones: obsCita.trim() === '' ? undefined : obsCita.trim(),
      });
      if (error) {
        setMensaje({ tipo: 'error', texto: error.message });
        return;
      }
      if (data) {
        setObsCita('');
        setMensaje({
          tipo: 'ok',
          texto: `Cita ${data.id.slice(0, 8)} programada correctamente.`,
        });
      }
    } finally {
      setCargando(false);
    }
  }

  async function registrar(evento: SyntheticEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!motoServicioId || !servicioDesc.trim() || !fechaServicio) return;
    setCargando(true);
    setMensaje(null);
    try {
      const { data, error } = await actions.mantenimiento.registrarServicio({
        motocicletaId: motoServicioId,
        servicio: servicioDesc.trim(),
        fecha: new Date(fechaServicio),
        citaId: citaIdOpcional.trim() === '' ? undefined : citaIdOpcional.trim(),
        observaciones: obsServicio.trim() === '' ? undefined : obsServicio.trim(),
      });
      if (error) {
        setMensaje({ tipo: 'error', texto: error.message });
        return;
      }
      if (data) {
        setServicioDesc('');
        setCitaIdOpcional('');
        setObsServicio('');
        setMensaje({
          tipo: 'ok',
          texto: `Servicio ${data.id.slice(0, 8)} registrado en historial.`,
        });
      }
    } finally {
      setCargando(false);
    }
  }

  async function cargarHistorial() {
    if (!clienteHistorialId) return;
    setCargando(true);
    setMensaje(null);
    try {
      const { data, error } = await actions.mantenimiento.consultarHistorial({
        clienteId: clienteHistorialId,
      });
      if (error) {
        setMensaje({ tipo: 'error', texto: error.message });
        return;
      }
      setHistorial(data ?? null);
    } finally {
      setCargando(false);
    }
  }

  async function cambiarEstado(
    tipo: 'cita' | 'mantenimiento',
    id: string,
    estado: EstadoMantenimiento,
  ) {
    setCargando(true);
    setMensaje(null);
    try {
      const { error } = await actions.mantenimiento.actualizarEstado({ tipo, id, estado });
      if (error) {
        setMensaje({ tipo: 'error', texto: error.message });
        return;
      }
      await cargarHistorial();
      setMensaje({ tipo: 'ok', texto: `Estado actualizado a ${estado}.` });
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

      <div className="flex flex-wrap gap-2 rounded-[var(--radius-card)] border border-border-subtle bg-surface-card p-2">
        <button
          type="button"
          onClick={() => setVista('cita')}
          className={clsx(
            'inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-4 text-sm font-medium transition-colors',
            vista === 'cita'
              ? 'bg-brand-primary text-text-inverted'
              : 'text-text-secondary hover:bg-surface-elevated hover:text-text-primary',
          )}
        >
          <Calendar className="size-4" aria-hidden="true" />
          <span>Agendar cita</span>
        </button>
        <button
          type="button"
          onClick={() => setVista('servicio')}
          className={clsx(
            'inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-4 text-sm font-medium transition-colors',
            vista === 'servicio'
              ? 'bg-brand-primary text-text-inverted'
              : 'text-text-secondary hover:bg-surface-elevated hover:text-text-primary',
          )}
        >
          <Wrench className="size-4" aria-hidden="true" />
          <span>Registrar servicio</span>
        </button>
        <button
          type="button"
          onClick={() => setVista('historial')}
          className={clsx(
            'inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-4 text-sm font-medium transition-colors',
            vista === 'historial'
              ? 'bg-brand-primary text-text-inverted'
              : 'text-text-secondary hover:bg-surface-elevated hover:text-text-primary',
          )}
        >
          <History className="size-4" aria-hidden="true" />
          <span>Historial y estados</span>
        </button>
      </div>

      {vista === 'cita' && (
        <form
          onSubmit={agendar}
          className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-border-subtle bg-surface-card p-5"
        >
          <h2 className="text-base font-semibold text-text-primary">Programar cita de taller</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Cliente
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
              Motocicleta
              <select
                required
                value={motoId}
                onChange={(e) => setMotoId(e.target.value)}
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
              >
                {motocicletas.length === 0 ? (
                  <option value="">No hay motocicletas registradas</option>
                ) : (
                  motocicletas.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.marca} {m.modelo} ({m.anio})
                    </option>
                  ))
                )}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Fecha y hora programada
              <input
                type="datetime-local"
                required
                value={fechaProgramada}
                onChange={(e) => setFechaProgramada(e.target.value)}
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 font-mono text-sm text-text-primary"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-text-secondary sm:col-span-2 lg:col-span-3">
              Observaciones (opcional)
              <input
                type="text"
                value={obsCita}
                onChange={(e) => setObsCita(e.target.value)}
                placeholder="Revisión de 1.000 km, cambio de aceite..."
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
              />
            </label>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={cargando || !clienteId || !motoId}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] bg-brand-accent px-5 text-sm font-semibold text-text-inverted hover:bg-brand-accent/90 disabled:opacity-50"
            >
              <Check className="size-4" aria-hidden="true" />
              <span>{cargando ? 'Agendando...' : 'Agendar cita'}</span>
            </button>
          </div>
        </form>
      )}

      {vista === 'servicio' && (
        <form
          onSubmit={registrar}
          className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-border-subtle bg-surface-card p-5"
        >
          <h2 className="text-base font-semibold text-text-primary">
            Registrar servicio técnico ejecutado
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Motocicleta
              <select
                required
                value={motoServicioId}
                onChange={(e) => setMotoServicioId(e.target.value)}
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
              >
                {motocicletas.length === 0 ? (
                  <option value="">No hay motocicletas registradas</option>
                ) : (
                  motocicletas.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.marca} {m.modelo} ({m.anio})
                    </option>
                  ))
                )}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Fecha del servicio
              <input
                type="datetime-local"
                required
                value={fechaServicio}
                onChange={(e) => setFechaServicio(e.target.value)}
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 font-mono text-sm text-text-primary"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              ID de cita asociada (opcional)
              <input
                type="text"
                value={citaIdOpcional}
                onChange={(e) => setCitaIdOpcional(e.target.value)}
                placeholder="UUID de la cita"
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 font-mono text-xs text-text-primary"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-text-secondary sm:col-span-2">
              Servicio realizado
              <input
                type="text"
                required
                minLength={3}
                value={servicioDesc}
                onChange={(e) => setServicioDesc(e.target.value)}
                placeholder="Mantenimiento preventivo general y ajuste de cadena"
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Observaciones técnicas
              <input
                type="text"
                value={obsServicio}
                onChange={(e) => setObsServicio(e.target.value)}
                placeholder="Sin novedades adicionales"
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
              />
            </label>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={cargando || !motoServicioId}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] bg-brand-accent px-5 text-sm font-semibold text-text-inverted hover:bg-brand-accent/90 disabled:opacity-50"
            >
              <ClipboardCheck className="size-4" aria-hidden="true" />
              <span>{cargando ? 'Registrando...' : 'Registrar servicio'}</span>
            </button>
          </div>
        </form>
      )}

      {vista === 'historial' && (
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3 rounded-[var(--radius-card)] border border-border-subtle bg-surface-card p-4">
            <select
              value={clienteHistorialId}
              onChange={(e) => setClienteHistorialId(e.target.value)}
              aria-label="Seleccionar cliente para historial"
              className="min-h-11 flex-1 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
            >
              {clientes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre} · {c.identificacion}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={cargarHistorial}
              disabled={cargando || !clienteHistorialId}
              className="min-h-11 cursor-pointer rounded-[var(--radius-control)] bg-brand-primary px-5 text-sm font-semibold text-text-inverted hover:bg-brand-primary/90 disabled:opacity-50"
            >
              {cargando ? 'Consultando...' : 'Consultar historial'}
            </button>
          </div>

          {historial && (
            <div className="grid gap-5 lg:grid-cols-2">
              <div className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-border-subtle bg-surface-card p-5">
                <h3 className="font-mono text-xs uppercase tracking-wider text-brand-accent">
                  Citas ({historial.citas.length})
                </h3>
                {historial.citas.length === 0 ? (
                  <p className="text-sm text-text-secondary">Sin citas registradas.</p>
                ) : (
                  historial.citas.map((c) => (
                    <div
                      key={c.id}
                      className="flex flex-col gap-2 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas p-3.5 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-text-primary">
                          {c.motocicleta ? `${c.motocicleta.marca} ${c.motocicleta.modelo}` : c.motocicletaId}
                        </span>
                        <span
                          className={clsx(
                            'rounded-full border px-2 py-0.5 font-mono uppercase',
                            BADGE_ESTADO[c.estado],
                          )}
                        >
                          {c.estado}
                        </span>
                      </div>
                      <p className="font-mono text-text-muted">
                        {new Date(c.fechaProgramada).toLocaleString('es-CO')} · ID {c.id.slice(0, 8)}
                      </p>
                      {c.observaciones && <p className="text-text-secondary">{c.observaciones}</p>}
                      {(c.estado === 'programada' || c.estado === 'en_proceso') && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {c.estado === 'programada' && (
                            <button
                              type="button"
                              onClick={() => cambiarEstado('cita', c.id, 'en_proceso')}
                              className="min-h-8 cursor-pointer rounded border border-border-subtle px-2.5 text-text-primary hover:bg-surface-elevated"
                            >
                              En proceso
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => cambiarEstado('cita', c.id, 'finalizada')}
                            className="min-h-8 cursor-pointer rounded border border-status-success/40 px-2.5 text-status-success hover:bg-status-success/10"
                          >
                            Finalizar
                          </button>
                          <button
                            type="button"
                            onClick={() => cambiarEstado('cita', c.id, 'cancelada')}
                            className="min-h-8 cursor-pointer rounded border border-status-danger/40 px-2.5 text-status-danger hover:bg-status-danger/10"
                          >
                            Cancelar
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>

              <div className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-border-subtle bg-surface-card p-5">
                <h3 className="font-mono text-xs uppercase tracking-wider text-brand-accent">
                  Servicios ejecutados ({historial.mantenimientos.length})
                </h3>
                {historial.mantenimientos.length === 0 ? (
                  <p className="text-sm text-text-secondary">Sin servicios registrados.</p>
                ) : (
                  historial.mantenimientos.map((m) => (
                    <div
                      key={m.id}
                      className="flex flex-col gap-1.5 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas p-3.5 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-text-primary">{m.servicio}</span>
                        <span
                          className={clsx(
                            'rounded-full border px-2 py-0.5 font-mono uppercase',
                            BADGE_ESTADO[m.estado],
                          )}
                        >
                          {m.estado}
                        </span>
                      </div>
                      <p className="font-mono text-text-muted">
                        {m.motocicleta ? `${m.motocicleta.marca} ${m.motocicleta.modelo}` : m.motocicletaId} ·{' '}
                        {new Date(m.fecha).toLocaleDateString('es-CO')}
                      </p>
                      {m.observaciones && <p className="text-text-secondary">{m.observaciones}</p>}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
