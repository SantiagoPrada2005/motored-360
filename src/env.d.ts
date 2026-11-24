/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

declare namespace App {
  interface Locals {
    /** Identificador del usuario autenticado (se completará con Better Auth / JWT) */
    userId?: string | null;
    /** Rol activo del usuario (administrador, vendedor, tecnico) */
    userRole?: string | null;
  }
}

declare module 'cloudflare:workers' {
  interface Env {
    DB: import('@cloudflare/workers-types').D1Database;
    BUCKET_MULTIMEDIA: import('@cloudflare/workers-types').R2Bucket;
    APP_ENV?: string;
    BETTER_AUTH_URL?: string;
    BETTER_AUTH_SECRET?: string;
    JWT_SECRET?: string;
    [key: string]: unknown;
  }

  export const env: Env;
}
