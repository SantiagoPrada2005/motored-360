import { describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import type { UsuarioSesion } from '@/lib/auth/session';
import { ErrorHttp } from '@/lib/security/errores';
import { respuestaFault, respuestaSoap } from '@/lib/soap/respuesta';
import { ejecutarOperacionVenta } from '@/lib/soap/ventas';

const USUARIO: UsuarioSesion = {
  id: 'USR-VEND-001',
  name: 'Vendedor',
  email: 'vendedor@motored360.local',
  rol: 'vendedor',
};

describe('respuestas SOAP', () => {
  it('envuelve una respuesta exitosa en un sobre SOAP', async () => {
    const respuesta = respuestaSoap('ventas', '<m:Prueba>ok</m:Prueba>');

    expect(respuesta.status).toBe(200);
    expect(respuesta.headers.get('content-type')).toContain('text/xml');

    const texto = await respuesta.text();
    expect(texto).toContain('xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"');
    expect(texto).toContain('xmlns:m="http://motored360.local/soap/ventas"');
    expect(texto).toContain('<m:Prueba>ok</m:Prueba>');
  });

  it('convierte un error de autenticación en un Fault de cliente', async () => {
    const respuesta = respuestaFault(
      'ventas',
      new ErrorHttp(401, 'Debes autenticarte.', 'NO_AUTENTICADO'),
    );

    expect(respuesta.status).toBe(500);

    const texto = await respuesta.text();
    expect(texto).toContain('<faultcode>soap:Client</faultcode>');
    expect(texto).toContain('<m:codigo>NO_AUTENTICADO</m:codigo>');
    expect(texto).toContain('<m:estadoHttp>401</m:estadoHttp>');
  });

  it('conserva el código de un conflicto de dominio', async () => {
    const respuesta = respuestaFault(
      'mantenimiento',
      new ErrorHttp(409, 'No hay stock.', 'STOCK_INSUFICIENTE'),
    );

    const texto = await respuesta.text();
    expect(texto).toContain('<faultcode>soap:Client</faultcode>');
    expect(texto).toContain('<m:codigo>STOCK_INSUFICIENTE</m:codigo>');
    expect(texto).toContain('<m:estadoHttp>409</m:estadoHttp>');
  });

  it('convierte un error de Zod en SOAP_DATOS_INVALIDOS', async () => {
    const resultado = z
      .object({ clienteId: z.string().min(1, { error: 'El cliente es obligatorio.' }) })
      .safeParse({});

    if (resultado.success) {
      throw new Error('La validación debió fallar.');
    }

    const texto = await respuestaFault('ventas', resultado.error).text();
    expect(texto).toContain('SOAP_DATOS_INVALIDOS');
    expect(texto).toContain('<m:estadoHttp>400</m:estadoHttp>');
    expect(texto).toContain('clienteId');
  });

  it('oculta los detalles de un error inesperado', async () => {
    const consola = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    const respuesta = respuestaFault('ventas', new Error('secreto interno'));
    consola.mockRestore();

    const texto = await respuesta.text();
    expect(respuesta.status).toBe(500);
    expect(texto).toContain('<faultcode>soap:Server</faultcode>');
    expect(texto).toContain('<m:codigo>SOAP_ERROR_INTERNO</m:codigo>');
    expect(texto).not.toContain('secreto interno');
  });

  it('rechaza operaciones de venta no soportadas', async () => {
    await expect(ejecutarOperacionVenta('NoExiste', {}, USUARIO)).rejects.toMatchObject({
      estado: 400,
      codigo: 'OPERACION_NO_SOPORTADA',
    });
  });
});
