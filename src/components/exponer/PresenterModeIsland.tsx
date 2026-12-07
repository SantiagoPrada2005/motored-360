import type { JSX } from 'react';
import { Presentation } from 'lucide-react';

/**
 * Botón en la barra superior que activa el escenario unificado de 16 diapositivas.
 */
export default function PresenterModeIsland(): JSX.Element {
  function abrirPresentacion(): void {
    window.dispatchEvent(new CustomEvent('motored:abrir-diapositivas', { detail: 0 }));
  }

  return (
    <button
      type="button"
      onClick={abrirPresentacion}
      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-deck-cobalt px-4 text-xs font-semibold whitespace-nowrap text-deck-white transition-transform duration-150 hover:bg-deck-cobalt-deep active:scale-[0.98]"
    >
      <Presentation className="size-4" aria-hidden="true" />
      Modo Diapositivas
    </button>
  );
}
