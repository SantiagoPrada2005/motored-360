export class ErrorHttp extends Error {
  readonly estado: number;
  readonly codigo: string;

  constructor(estado: number, mensaje: string, codigo = 'ERROR_HTTP') {
    super(mensaje);
    this.name = 'ErrorHttp';
    this.estado = estado;
    this.codigo = codigo;
  }
}

export function respuestaErrorHttp(error: unknown): Response {
  if (error instanceof ErrorHttp) {
    return Response.json(
      { ok: false, error: error.message, codigo: error.codigo },
      { status: error.estado },
    );
  }

  return Response.json(
    { ok: false, error: 'Ocurrió un error inesperado. Intenta nuevamente.' },
    { status: 500 },
  );
}
