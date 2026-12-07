import { useState, type SyntheticEvent } from 'react';
import { actions } from 'astro:actions';
import clsx from 'clsx';
import { UserCog, Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import type { Rol } from '@/db/schema';
import type { UsuarioPublico } from '@/lib/services/usuarios';

interface Props {
  iniciales: UsuarioPublico[];
  usuarioActualId: string;
}

const BADGE_ROL: Record<Rol, string> = {
  administrador: 'border-status-warning/35 bg-status-warning/12 text-status-warning',
  vendedor: 'border-brand-accent/35 bg-brand-accent/12 text-brand-accent',
  tecnico: 'border-status-success/35 bg-status-success/12 text-status-success',
};

export default function UsuariosPanelIsland({ iniciales, usuarioActualId }: Props) {
  const [usuarios, setUsuarios] = useState<UsuarioPublico[]>(iniciales);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState<{ tipo: 'ok' | 'error'; texto: string } | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rol, setRol] = useState<Rol>('vendedor');

  function limpiarForm() {
    setEditandoId(null);
    setName('');
    setEmail('');
    setPassword('');
    setRol('vendedor');
    setMostrarForm(false);
  }

  function iniciarEdicion(u: UsuarioPublico) {
    setEditandoId(u.id);
    setName(u.name);
    setEmail(u.email);
    setPassword('');
    setRol(u.rol);
    setMostrarForm(true);
    setMensaje(null);
  }

  async function recargar() {
    const { data, error } = await actions.usuarios.listar();
    if (error) {
      setMensaje({ tipo: 'error', texto: error.message });
      return;
    }
    if (data) {
      setUsuarios(data);
    }
  }

  async function guardarUsuario(evento: SyntheticEvent<HTMLFormElement>) {
    evento.preventDefault();
    setCargando(true);
    setMensaje(null);

    try {
      const resultado = editandoId
        ? await actions.usuarios.actualizar({
            id: editandoId,
            name: name.trim(),
            email: email.trim(),
            rol,
          })
        : await actions.usuarios.crear({
            name: name.trim(),
            email: email.trim(),
            password,
            rol,
          });

      if (resultado.error) {
        setMensaje({ tipo: 'error', texto: resultado.error.message });
        return;
      }

      await recargar();
      limpiarForm();
      setMensaje({
        tipo: 'ok',
        texto: editandoId ? 'Usuario actualizado correctamente.' : 'Usuario creado con éxito.',
      });
    } finally {
      setCargando(false);
    }
  }

  async function eliminar(id: string, nombre: string) {
    setCargando(true);
    setMensaje(null);
    try {
      const { error } = await actions.usuarios.eliminar({ id });
      if (error) {
        setMensaje({ tipo: 'error', texto: error.message });
        return;
      }
      await recargar();
      setMensaje({ tipo: 'ok', texto: `Usuario ${nombre} eliminado.` });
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

      <div className="flex items-center justify-between gap-4 rounded-[var(--radius-card)] border border-border-subtle bg-surface-card p-4">
        <p className="font-mono text-xs text-text-secondary">
          CUENTAS ACTIVAS: <span className="font-semibold text-text-primary">{usuarios.length}</span>
        </p>

        <button
          type="button"
          onClick={() => {
            limpiarForm();
            setMostrarForm(true);
          }}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] bg-brand-primary px-4 text-sm font-semibold text-text-inverted hover:bg-brand-primary/90"
        >
          <Plus className="size-4" aria-hidden="true" />
          <span>Nuevo usuario</span>
        </button>
      </div>

      {mostrarForm && (
        <form
          onSubmit={guardarUsuario}
          className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-border-accent/50 bg-surface-card p-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-text-primary">
              {editandoId ? 'Editar usuario' : 'Crear nuevo usuario'}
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
              Nombre completo
              <input
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Correo electrónico
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
              />
            </label>
            {!editandoId && (
              <label className="flex flex-col gap-1 text-xs text-text-secondary">
                Contraseña inicial
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
                />
              </label>
            )}
            <label className="flex flex-col gap-1 text-xs text-text-secondary">
              Rol RBAC
              <select
                value={rol}
                onChange={(e) => setRol(e.target.value as Rol)}
                className="min-h-11 rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 text-sm text-text-primary"
              >
                <option value="administrador">Administrador</option>
                <option value="vendedor">Vendedor</option>
                <option value="tecnico">Técnico</option>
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
              <span>{cargando ? 'Guardando...' : 'Guardar usuario'}</span>
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-[var(--radius-card)] border border-border-subtle bg-surface-card">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border-subtle font-mono text-xs uppercase tracking-wider text-text-muted">
              <th className="px-4 py-3.5">Usuario</th>
              <th className="px-4 py-3.5">Correo</th>
              <th className="px-4 py-3.5">Rol</th>
              <th className="px-4 py-3.5 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {usuarios.map((u) => {
              const esPropio = u.id === usuarioActualId;
              return (
                <tr key={u.id} className="transition-colors hover:bg-surface-elevated/50">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <UserCog className="size-4 shrink-0 text-brand-accent" aria-hidden="true" />
                      <span className="font-medium text-text-primary">{u.name}</span>
                      {esPropio && (
                        <span className="rounded bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] text-text-muted">
                          TÚ
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-text-secondary">{u.email}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className={clsx(
                        'inline-flex rounded-full border px-2.5 py-0.5 font-mono text-xs uppercase',
                        BADGE_ROL[u.rol],
                      )}
                    >
                      {u.rol}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => iniciarEdicion(u)}
                        aria-label={`Editar ${u.name}`}
                        className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[var(--radius-control)] text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
                      >
                        <Pencil className="size-4" aria-hidden="true" />
                      </button>
                      {!esPropio && (
                        <button
                          type="button"
                          onClick={() => eliminar(u.id, u.name)}
                          disabled={cargando}
                          aria-label={`Eliminar ${u.name}`}
                          className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[var(--radius-control)] text-text-secondary hover:bg-status-danger/15 hover:text-status-danger disabled:opacity-50"
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
