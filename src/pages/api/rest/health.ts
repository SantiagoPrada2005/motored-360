import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  return Response.json(
    {
      ok: true,
      servicio: 'MOTORED 360 · API Gateway',
      estado: 'OPERATIVO',
      timestamp: new Date().toISOString(),
      stack: ['Astro 7', 'Cloudflare Workers', 'D1', 'Drizzle ORM', 'Zod v4'],
      modulos: [
        { nombre: 'inventario', protocolo: 'REST', estado: 'planificado' },
        { nombre: 'clientes', protocolo: 'REST', estado: 'planificado' },
        { nombre: 'ventas', protocolo: 'SOAP', estado: 'planificado' },
        { nombre: 'mantenimiento', protocolo: 'SOAP', estado: 'planificado' },
        { nombre: 'seguridad', protocolo: 'REST/RBAC', estado: 'planificado' },
      ],
    },
    { status: 200 }
  );
};
