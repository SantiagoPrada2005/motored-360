import { useState, type SyntheticEvent } from 'react';
import { LockKeyhole, Mail, ArrowRight, ShieldCheck, User } from 'lucide-react';

type ModoAuth = 'login' | 'registro';

export default function LoginFormIsland() {
  const [modo, setModo] = useState<ModoAuth>('login');
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [cargando, setCargando] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function cambiarModo(nuevoModo: ModoAuth) {
    setModo(nuevoModo);
    setErrorMsg(null);
  }

  async function manejarSubmit(evento: SyntheticEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErrorMsg(null);
    setCargando(true);

    const esRegistro = modo === 'registro';
    const endpoint = esRegistro ? '/api/auth/sign-up/email' : '/api/auth/sign-in/email';
    const payload = esRegistro
      ? { name: nombre.trim(), email: email.trim(), password }
      : { email: email.trim(), password };

    try {
      const respuesta = await fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (respuesta.status === 429) {
        setErrorMsg('Demasiados intentos. Espera unos segundos antes de volver a intentar.');
        return;
      }

      if (!respuesta.ok) {
        setErrorMsg(
          esRegistro
            ? 'No se pudo crear la cuenta. Verifica que el correo no esté registrado y la contraseña tenga al menos 8 caracteres.'
            : 'Correo electrónico o contraseña incorrectos.',
        );
        return;
      }

      window.location.href = '/inventario';
    } catch {
      setErrorMsg('No fue posible conectar con el servicio de autenticación.');
    } finally {
      setCargando(false);
    }
  }

  return (
    <form
      onSubmit={manejarSubmit}
      className="flex flex-col gap-5 rounded-[var(--radius-card)] border border-border-subtle bg-surface-card/90 p-6 backdrop-blur-sm sm:p-8"
    >
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-brand-accent">
          <ShieldCheck className="size-4" aria-hidden="true" />
          <span>AUTENTICACIÓN · BETTER AUTH + RBAC</span>
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-text-primary">
          {modo === 'registro' ? 'Crear cuenta en MOTORED 360' : 'Acceso a MOTORED 360'}
        </h1>
        <p className="text-sm text-text-secondary">
          {modo === 'registro'
            ? 'Regístrate con tu nombre y correo para acceder con el rol predeterminado de vendedor.'
            : 'Ingresa con tus credenciales corporativas para operar los módulos autorizados según tu rol.'}
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-[var(--radius-control)] border border-status-danger/40 bg-status-danger/10 px-4 py-3 text-sm text-status-danger"
        >
          {errorMsg}
        </div>
      )}

      <div className="flex flex-col gap-4">
        {modo === 'registro' && (
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium uppercase tracking-wider text-text-secondary">
              Nombre completo
            </span>
            <div className="relative flex items-center">
              <User
                className="pointer-events-none absolute left-3.5 size-4 text-text-muted"
                aria-hidden="true"
              />
              <input
                type="text"
                required
                minLength={2}
                autoComplete="name"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Carlos Mendoza"
                className="min-h-11 w-full rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas pr-3.5 pl-10 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-accent"
              />
            </div>
          </label>
        )}

        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium uppercase tracking-wider text-text-secondary">
            Correo electrónico
          </span>
          <div className="relative flex items-center">
            <Mail
              className="pointer-events-none absolute left-3.5 size-4 text-text-muted"
              aria-hidden="true"
            />
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="usuario@motored360.com"
              className="min-h-11 w-full rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas pr-3.5 pl-10 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-accent"
            />
          </div>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium uppercase tracking-wider text-text-secondary">
            Contraseña
          </span>
          <div className="relative flex items-center">
            <LockKeyhole
              className="pointer-events-none absolute left-3.5 size-4 text-text-muted"
              aria-hidden="true"
            />
            <input
              type="password"
              required
              minLength={8}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="min-h-11 w-full rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas pr-3.5 pl-10 text-sm text-text-primary placeholder:text-text-muted focus:border-brand-accent"
            />
          </div>
        </label>
      </div>

      <button
        type="submit"
        disabled={cargando}
        className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-control)] bg-brand-primary px-5 py-2.5 text-sm font-semibold text-text-inverted transition-colors duration-150 hover:bg-brand-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span>
          {cargando
            ? modo === 'registro'
              ? 'Creando cuenta...'
              : 'Verificando sesión...'
            : modo === 'registro'
              ? 'Crear cuenta'
              : 'Ingresar a la plataforma'}
        </span>
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>

      <div className="flex flex-col gap-2 border-t border-border-subtle pt-4 text-xs text-text-muted">
        <div className="flex items-center justify-between gap-2">
          <span>{modo === 'registro' ? '¿Ya tienes una cuenta?' : '¿No tienes cuenta?'}</span>
          <button
            type="button"
            onClick={() => cambiarModo(modo === 'registro' ? 'login' : 'registro')}
            className="cursor-pointer font-semibold text-brand-accent hover:underline"
          >
            {modo === 'registro' ? 'Iniciar sesión' : 'Crear cuenta'}
          </button>
        </div>
        <span className="font-mono">Roles soportados: administrador · vendedor · técnico</span>
      </div>
    </form>
  );
}
