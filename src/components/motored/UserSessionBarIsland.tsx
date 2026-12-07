import { useState } from 'react';
import { LogIn, LogOut, Shield } from 'lucide-react';
import type { UsuarioSesion } from '@/lib/auth/session';

interface Props {
  usuario: UsuarioSesion | null;
}

const ETIQUETA_ROL: Record<UsuarioSesion['rol'], string> = {
  administrador: 'ADMIN',
  vendedor: 'VENDEDOR',
  tecnico: 'TÉCNICO',
};

export default function UserSessionBarIsland({ usuario }: Props) {
  const [cerrando, setCerrando] = useState(false);

  async function cerrarSesion() {
    setCerrando(true);
    try {
      await fetch('/api/auth/sign-out', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: '{}',
      });
    } finally {
      window.location.href = '/login';
    }
  }

  if (!usuario) {
    return (
      <a
        href="/login"
        className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-control)] border border-border-accent bg-brand-accent/10 px-3.5 text-sm font-medium text-brand-accent transition-colors duration-150 hover:bg-brand-accent/20"
      >
        <LogIn className="size-4" aria-hidden="true" />
        <span>Iniciar sesión</span>
      </a>
    );
  }

  return (
    <div className="flex items-center gap-2.5">
      <div className="hidden items-center gap-2 rounded-[var(--radius-control)] border border-border-subtle bg-surface-card px-3 py-1.5 sm:flex">
        <Shield className="size-3.5 text-brand-accent" aria-hidden="true" />
        <span className="max-w-36 truncate text-xs font-medium text-text-primary">
          {usuario.name}
        </span>
        <span className="rounded-full border border-border-accent bg-brand-accent/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-brand-accent">
          {ETIQUETA_ROL[usuario.rol]}
        </span>
      </div>

      <button
        type="button"
        onClick={cerrarSesion}
        disabled={cerrando}
        aria-label="Cerrar sesión"
        className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-control)] border border-border-subtle bg-surface-card px-3 text-xs font-medium text-text-secondary transition-colors duration-150 hover:border-border-strong hover:text-text-primary disabled:opacity-60"
      >
        <LogOut className="size-4" aria-hidden="true" />
        <span className="hidden md:inline">{cerrando ? 'Saliendo...' : 'Salir'}</span>
      </button>
    </div>
  );
}
