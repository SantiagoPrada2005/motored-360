import { z } from 'zod';
import { ErrorHttp } from '../security/errores';
import { comoArray, escaparXml, esNodo, type NodoXml } from '../soap/xml';

export interface ItemVentaXml {
  motocicletaId: string;
  cantidad: number;
}

export interface DatosVentaXml {
  clienteId: string;
  items: ItemVentaXml[];
}

const identificador = z.string().trim().min(1, { error: 'El identificador es obligatorio.' }).max(64);

const itemSchema = z.object({
  motocicletaId: identificador,
  cantidad: z.coerce.number().int().positive().max(1000),
});

const datosVentaSchema = z.object({
  clienteId: identificador,
  detalles: z.preprocess(
    (valor) => (esNodo(valor) ? comoArray(valor.item) : valor),
    z.array(itemSchema).min(1).max(20),
  ),
});

/** XML (parámetros ya parseados por leerSobreSoap) → objeto tipado */
export function xmlADatosVenta(parametros: NodoXml): DatosVentaXml {
  const resultado = datosVentaSchema.safeParse(parametros);

  if (!resultado.success) {
    const detalle = resultado.error.issues.map((i) => i.message).join('; ');
    throw new ErrorHttp(400, `Datos de venta inválidos: ${detalle}`, 'DATOS_INVALIDOS');
  }

  return { clienteId: resultado.data.clienteId, items: resultado.data.detalles };
}

/** Objeto tipado → XML de petición RegistrarVenta */
export function datosVentaAXml(datos: DatosVentaXml, namespace: string): string {
  const items = datos.items
    .map(
      (i) =>
        '<m:item>' +
        `<m:motocicletaId>${escaparXml(i.motocicletaId)}</m:motocicletaId>` +
        `<m:cantidad>${i.cantidad}</m:cantidad>` +
        '</m:item>',
    )
    .join('');

  return (
    '<?xml version="1.0" encoding="UTF-8"?>' +
    `<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:m="${escaparXml(namespace)}">` +
    '<soap:Body><m:RegistrarVenta>' +
    `<m:clienteId>${escaparXml(datos.clienteId)}</m:clienteId>` +
    `<m:detalles>${items}</m:detalles>` +
    '</m:RegistrarVenta></soap:Body></soap:Envelope>'
  );
}

/** Nodo XML parseado → JSON plano (para un cliente REST) */
export function nodoAJson(nodo: unknown): unknown {
  if (Array.isArray(nodo)) return nodo.map(nodoAJson);
  if (esNodo(nodo)) {
    return Object.fromEntries(Object.entries(nodo).map(([k, v]) => [k, nodoAJson(v)]));
  }
  return nodo;
}
