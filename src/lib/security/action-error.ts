import { ActionError, type ActionErrorCode } from 'astro:actions';
import { ErrorHttp } from './errores';

const MAPA_CODIGOS: Record<number, ActionErrorCode> = {
  400: 'BAD_REQUEST',
  401: 'UNAUTHORIZED',
  403: 'FORBIDDEN',
  404: 'NOT_FOUND',
  409: 'CONFLICT',
  429: 'TOO_MANY_REQUESTS',
};

/**
 * Convierte errores de dominio (`ErrorHttp`) en `ActionError` seguros para el cliente
 * sin exponer detalles internos de infraestructura.
 */
export function lanzarActionError(error: unknown): never {
  if (error instanceof ActionError) {
    throw error;
  }

  if (error instanceof ErrorHttp) {
    const code = MAPA_CODIGOS[error.estado] ?? 'INTERNAL_SERVER_ERROR';
    throw new ActionError({ code, message: error.message });
  }

  throw new ActionError({
    code: 'INTERNAL_SERVER_ERROR',
    message: 'Ocurrió un error inesperado al procesar la operación.',
  });
}
