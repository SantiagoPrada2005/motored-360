import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';

const scriptSchema = z.object({
  type: z.string().min(1),
  exec: z.array(z.string()).min(1),
});

const eventoSchema = z.object({
  listen: z.string().min(1),
  script: scriptSchema,
});

const peticionSchema = z.object({
  name: z.string().min(1),
  event: z.array(eventoSchema).min(1),
  request: z.object({
    method: z.string().min(1),
    url: z.string().min(1),
    header: z
      .array(z.object({ key: z.string().min(1), value: z.string() }))
      .optional(),
    body: z
      .object({
        mode: z.string().min(1),
        raw: z.string(),
        options: z.object({ raw: z.object({ language: z.string() }) }).optional(),
      })
      .optional(),
  }),
});

const carpetaSchema = z.object({
  name: z.string().min(1),
  item: z.array(peticionSchema).min(1),
});

const coleccionSchema = z.object({
  info: z.object({
    name: z.string().min(1),
    schema: z.url(),
  }),
  variable: z
    .array(z.object({ key: z.string().min(1), value: z.string() }))
    .min(1),
  item: z.array(carpetaSchema).min(1),
});

const RUTA = join(
  process.cwd(),
  'docs',
  'entregables',
  '09_PRUEBAS',
  'coleccion_postman.json',
);

const crudo: unknown = JSON.parse(readFileSync(RUTA, 'utf8'));
const coleccion = coleccionSchema.parse(crudo);
const peticiones = coleccion.item.flatMap((carpeta) => carpeta.item);

describe('colección Postman de la Fase 8', () => {
  it('declara las carpetas REST, SOAP y Seguridad', () => {
    const nombres = coleccion.item.map((carpeta) => carpeta.name);

    expect(nombres).toEqual(
      expect.arrayContaining([
        'REST · Autenticación',
        'REST · Motocicletas',
        'REST · Clientes',
        'REST · Usuarios',
        'SOAP · Ventas',
        'SOAP · Mantenimiento',
        'Seguridad',
      ]),
    );
  });

  it('define las variables necesarias para autenticarse', () => {
    const claves = coleccion.variable.map((variable) => variable.key);

    expect(claves).toEqual(
      expect.arrayContaining([
        'baseUrl',
        'adminToken',
        'vendedorToken',
        'tecnicoToken',
      ]),
    );
  });

  it('incluye un volumen representativo de peticiones', () => {
    expect(peticiones.length).toBeGreaterThanOrEqual(60);
  });

  it('cada petición tiene método, URL y script de pruebas', () => {
    for (const peticion of peticiones) {
      expect(peticion.request.method).toMatch(/^(GET|POST|PUT|PATCH|DELETE)$/);
      expect(peticion.request.url.startsWith('{{baseUrl}}')).toBe(true);

      const textoPruebas = peticion.event
        .filter((evento) => evento.listen === 'test')
        .flatMap((evento) => evento.script.exec)
        .join('\n');

      expect(textoPruebas).toContain('pm.test(');
    }
  });

  it('cubre los métodos REST utilizados por la API', () => {
    const metodos = new Set(peticiones.map((peticion) => peticion.request.method));

    expect([...metodos]).toEqual(
      expect.arrayContaining(['GET', 'POST', 'PATCH', 'DELETE']),
    );
  });

  it('incluye las operaciones SOAP y sus contratos WSDL', () => {
    const texto = JSON.stringify(coleccion);

    expect(texto).toContain('?wsdl');
    expect(texto).toContain('RegistrarVenta');
    expect(texto).toContain('ConsultarHistorial');
    expect(texto).toContain('AgendarCita');
  });

  it('cubre los códigos de error exigidos por la Fase 8', () => {
    const texto = JSON.stringify(coleccion);

    expect(texto).toContain('NO_AUTENTICADO');
    expect(texto).toContain('SIN_PERMISO');
    expect(texto).toContain('IDENTIFICACION_DUPLICADA');
    expect(texto).toContain('MOTOCICLETA_NO_DISPONIBLE');
  });

  it('cubre inyección SQL, XXE y Content-Type inválido', () => {
    const texto = JSON.stringify(coleccion);

    expect(texto).toContain('OR%201%3D1');
    expect(texto).toContain('SOAP_XML_NO_PERMITIDO');
    expect(texto).toContain('SOAP_CONTENT_TYPE_INVALIDO');
  });
});
