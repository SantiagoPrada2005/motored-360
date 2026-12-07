import type { TechIconId } from './assets/TechBrandIcons';

export type CategoriaStack = 'edge' | 'frontend' | 'servicios' | 'datos' | 'calidad';
export type BloqueSlide = 'arquitectura' | 'stack' | 'diagramas' | 'seguridad';

export interface TecnologiaStack {
  id: string;
  nombre: string;
  version: string;
  categoria: CategoriaStack;
  categoriaLabel: string;
  resumenCorto: string;
  explicacionClara: string;
  porQueElegida: string;
  archivosClave: readonly string[];
  fraseExposicion: string;
}

export interface PasoFlujo {
  numero: string;
  titulo: string;
  subtitulo: string;
  detalle: string;
  protocolo: string;
}

export interface ModuloSistema {
  numero: string;
  nombre: string;
  protocolo: 'REST' | 'SOAP';
  ruta: string;
  operaciones: string;
  roles: string;
}

export interface MetricaBar {
  etiqueta: string;
  valor: number;
  alturaPorcentaje: number;
  detalle: string;
}

export interface SlideMeta {
  numero: string;
  id: string;
  categoria: string;
  bloque: BloqueSlide;
  titulo: string;
  resumen: string;
  notaOrador: string;
  tagsStack: readonly TechIconId[];
}

export const BLOQUES_FILTRO: ReadonlyArray<{ id: 'todas' | BloqueSlide; label: string }> = [
  { id: 'todas', label: 'Todas (18)' },
  { id: 'arquitectura', label: 'Arquitectura' },
  { id: 'stack', label: 'Stack' },
  { id: 'diagramas', label: 'Diagramas' },
  { id: 'seguridad', label: 'Seguridad & QA' },
];

export interface EntidadEr {
  nombre: string;
  grupo: 'Dominio' | 'Seguridad';
  pk: string;
  camposClave: readonly string[];
  relacion: string;
}

export interface PasoSecuencia {
  desde: string;
  hacia: string;
  mensaje: string;
  tipo: 'sync' | 'async' | 'alt';
}

export interface FilaRbac {
  permiso: string;
  admin: boolean;
  vendedor: boolean;
  tecnico: boolean;
}

export interface EntregableItem {
  codigo: string;
  carpeta: string;
  contenido: string;
}

export const INDICE_DIAPOSITIVAS: readonly SlideMeta[] = [
  {
    numero: '01',
    id: 'slide-01',
    categoria: 'Portada',
    bloque: 'arquitectura',
    titulo: 'MOTORED 360 · Arquitectura SOA en el Edge',
    resumen: 'Plataforma interoperable comercial y posventa de motocicletas.',
    notaOrador:
      'Presenta MOTORED 360: plataforma comercial y posventa basada en Arquitectura Orientada a Servicios (REST + SOAP) corriendo en Cloudflare Workers.',
    tagsStack: ['cloudflare', 'astro', 'react', 'drizzle'],
  },
  {
    numero: '02',
    id: 'slide-02',
    categoria: 'SOA en Vivo',
    bloque: 'arquitectura',
    titulo: 'Arquitectura SOA Interactiva',
    resumen: 'Simula el recorrido real de peticiones REST, SOAP+Saga y bloqueos RBAC.',
    notaOrador:
      'Usa los 3 botones para mostrar en vivo cómo se bifurca el tráfico entre REST y SOAP, cómo orquesta Fachada/Adaptador/Saga y cómo detiene la aduana RBAC los accesos no autorizados.',
    tagsStack: ['cloudflare', 'betterauth', 'rest', 'soap', 'drizzle'],
  },
  {
    numero: '03',
    id: 'slide-03',
    categoria: 'Protocolos',
    bloque: 'diagramas',
    titulo: 'Anatomía Gráfica: REST (JSON) vs SOAP (XML + WSDL)',
    resumen: 'Por qué combinamos agilidad REST con contratos formales WSDL.',
    notaOrador:
      'A la izquierda: verbos HTTP y JSON ligero para Inventario y Clientes. A la derecha: sobre sellado <soap:Envelope>, contrato ?wsdl y <soap:Fault> para Ventas y Mantenimiento.',
    tagsStack: ['rest', 'soap', 'zod'],
  },
  {
    numero: '04',
    id: 'slide-04',
    categoria: 'Integración',
    bloque: 'diagramas',
    titulo: 'Patrones SOA: Adaptador, Fachada y Orquestador Saga',
    resumen: 'Modelado visual de src/lib/integration/ y compensación inversa ante fallos.',
    notaOrador:
      'Alterna el simulador del Orquestador Saga para demostrar cómo un fallo en la cita de alistamiento revierte automáticamente la venta y devuelve el stock en D1.',
    tagsStack: ['soap', 'drizzle', 'typescript'],
  },
  {
    numero: '05',
    id: 'slide-05',
    categoria: 'Stack Completo',
    bloque: 'stack',
    titulo: 'Stack Tecnológico por Estratos',
    resumen: 'Las 11 tecnologías centrales organizadas en 4 carriles conectados.',
    notaOrador:
      'Explica de arriba hacia abajo: Edge & Runtime (Workers + TypeScript), Frontend (Astro 7 + React 19 + Tailwind v4), Servicios (REST + SOAP + Zod v4) y Datos/QA (D1 + Better Auth + Vitest).',
    tagsStack: ['cloudflare', 'astro', 'react', 'tailwind', 'zod', 'drizzle'],
  },
  {
    numero: '06',
    id: 'slide-06',
    categoria: 'Astro + React',
    bloque: 'stack',
    titulo: 'Astro 7 SSR + React 19 Islands + Astro Actions',
    resumen: 'Shell HTML con 0 KB JS, hidratación selectiva y mutaciones RPC tipadas.',
    notaOrador:
      'Alterna entre la comparativa SPA vs Islas y el flujo RPC de Astro Actions para explicar por qué solo se hidrata lo interactivo.',
    tagsStack: ['astro', 'react', 'zod', 'typescript'],
  },
  {
    numero: '07',
    id: 'slide-07',
    categoria: 'Diseño CSS v4',
    bloque: 'stack',
    titulo: 'Tailwind CSS v4 y Arquitectura por 3 Tiers',
    resumen: 'Tokens @theme en global.css, cero tailwind.config.js y ergonomía móvil.',
    notaOrador:
      'Cambia entre Panel Operativo (oscuro) y Deck Editorial (claro) para demostrar cómo el mismo @theme gobierna toda la plataforma.',
    tagsStack: ['tailwind', 'astro', 'react'],
  },
  {
    numero: '08',
    id: 'slide-08',
    categoria: 'Edge Computing',
    bloque: 'stack',
    titulo: '¿Qué es el Edge Computing? La Ventaja Cloudflare',
    resumen: 'Por qué ejecutar código y datos junto al usuario (~14 ms) transforma la plataforma.',
    notaOrador:
      'Explica con la metáfora de la sucursal cercana frente al servidor lejano y muestra el viaje animado de la petición hasta V8 Isolate + D1/KV/R2.',
    tagsStack: ['cloudflare', 'astro', 'drizzle'],
  },
  {
    numero: '09',
    id: 'slide-09',
    categoria: 'Bindings Edge',
    bloque: 'stack',
    titulo: 'Bindings Cloudflare Edge (wrangler.jsonc)',
    resumen: 'Worker central conectado a D1 SQLite, sesiones KV y bucket R2.',
    notaOrador:
      'Muestra los 3 bindings reales declarados en wrangler.jsonc: env.DB (D1), env.SESSION (KV) y BUCKET_MULTIMEDIA (R2), importados vía cloudflare:workers.',
    tagsStack: ['cloudflare', 'drizzle', 'typescript'],
  },
  {
    numero: '10',
    id: 'slide-10',
    categoria: 'Drizzle ORM',
    bloque: 'stack',
    titulo: 'Drizzle ORM Paso a Paso: Schema, Migraciones, Tipos y Zod',
    resumen: 'Un único plano en TypeScript sincroniza D1, servicios y validaciones.',
    notaOrador:
      'Simula un cambio en el Schema para demostrar cómo TypeScript detecta al instante cualquier desajuste en servicios, API y React 19.',
    tagsStack: ['drizzle', 'typescript', 'zod', 'cloudflare'],
  },
  {
    numero: '11',
    id: 'slide-11',
    categoria: 'Drizzle + D1',
    bloque: 'stack',
    titulo: 'Seguridad y Poder de Drizzle + Cloudflare D1',
    resumen: 'Anti-SQL Injection, db.batch() atómico, integridad referencial y ligereza Edge.',
    notaOrador:
      'Explora las 3 pestañas interactivas: SQL parametrizado contra ataques, lotes atómicos db.batch() en ventas y reglas restrict/cascade sin binarios pesados.',
    tagsStack: ['drizzle', 'cloudflare', 'typescript'],
  },
  {
    numero: '12',
    id: 'slide-12',
    categoria: 'Contratos Zod',
    bloque: 'stack',
    titulo: 'Zod v4: Validación Estricta en Frontera',
    resumen: 'Validación tipada en REST, SOAP y Actions con z.treeifyError().',
    notaOrador:
      'Prueba Payload Válido vs Payload Inválido para demostrar cómo Zod v4 detiene datos malformados antes de tocar los servicios de dominio.',
    tagsStack: ['zod', 'typescript', 'rest', 'soap'],
  },
  {
    numero: '13',
    id: 'slide-13',
    categoria: 'Auth Híbrida',
    bloque: 'seguridad',
    titulo: 'Better Auth + JWT Híbrido y Middleware Perimetral',
    resumen: 'Doble carril (cookies de sesión y Bearer JWT 1h) con protección Origin.',
    notaOrador:
      'Muestra cómo navegador web y clientes API convergen en context.locals.usuario dentro de src/middleware.ts.',
    tagsStack: ['betterauth', 'zod', 'cloudflare'],
  },
  {
    numero: '14',
    id: 'slide-14',
    categoria: 'Datos ER',
    bloque: 'diagramas',
    titulo: 'Modelo Entidad-Relación en Cloudflare D1 (10 Tablas)',
    resumen: 'Grafo SVG interactivo con cardinalidades 1:N y tipos Drizzle.',
    notaOrador:
      'Haz clic sobre cualquier tabla en el diagrama SVG para iluminar sus relaciones 1:N reales y llaves PK/FK entre dominio y Better Auth.',
    tagsStack: ['drizzle', 'typescript', 'betterauth'],
  },
  {
    numero: '15',
    id: 'slide-15',
    categoria: 'Seguridad RA3',
    bloque: 'seguridad',
    titulo: 'Compuerta RBAC y Matriz de Permisos en Vivo',
    resumen: 'Better Auth + JWT (1h) + 10 permisos sobre 3 roles.',
    notaOrador:
      'Alterna entre administrador, vendedor y tecnico para mostrar en vivo qué módulos responden 200 OK y cuáles devuelven 403 SIN_PERMISO.',
    tagsStack: ['betterauth', 'zod', 'rest', 'soap'],
  },
  {
    numero: '16',
    id: 'slide-16',
    categoria: 'Calidad QA',
    bloque: 'seguridad',
    titulo: 'Calidad Verificada: Vitest 93/93 y Cero Deuda',
    resumen: '9 suites automatizadas, 164 casos en matriz y 0 errores en astro check.',
    notaOrador:
      'Presenta la cobertura de pruebas (55 dominio, 22 seguridad, 8 SOAP, 8 colección Postman) y el cumplimiento estricto de cero warnings.',
    tagsStack: ['vitest', 'typescript', 'astro'],
  },
  {
    numero: '17',
    id: 'slide-17',
    categoria: 'Demo & Cierre',
    bloque: 'arquitectura',
    titulo: 'Demo en Vivo y Enlaces de Producción',
    resumen: 'Explora los endpoints REST, contratos WSDL y paneles operativos.',
    notaOrador:
      'Cierra invitando a probar /#explorador, /api/rest/health o los contratos ?wsdl directamente en motored360.innovaweb.pro.',
    tagsStack: ['cloudflare', 'rest', 'soap', 'astro'],
  },
];

export const PILARES_TECNICOS = [
  {
    numero: '01',
    titulo: 'Interoperabilidad Híbrida (REST + SOAP)',
    descripcion:
      'REST en JSON para consultas web ágiles y SOAP en XML con contratos WSDL para transacciones formales de ventas y taller.',
  },
  {
    numero: '02',
    titulo: 'Ejecución Serverless en el Edge',
    descripcion:
      'Astro 7 SSR corriendo sobre Cloudflare Workers con SQLite distribuido (D1), sesiones KV y almacenamiento R2 sin servidores fijos.',
  },
  {
    numero: '03',
    titulo: 'Seguridad Transversal & Contratos Estrictos',
    descripcion:
      'Better Auth + JWT Bearer, control de acceso por rol (RBAC) en cada capa y validación Zod v4 desde la entrada hasta la base de datos.',
  },
] as const;

export const PASOS_FLUJO_SOA: readonly PasoFlujo[] = [
  {
    numero: '01',
    titulo: 'Autenticar',
    subtitulo: 'JWT Bearer / Cookie',
    detalle:
      'El cliente web o consumidor API envía credenciales a /api/rest/auth y recibe un token JWT firmado (1h) o cookie Better Auth.',
    protocolo: 'POST /api/rest/auth',
  },
  {
    numero: '02',
    titulo: 'Validar y Autorizar',
    subtitulo: 'Middleware + RBAC + Zod',
    detalle:
      'middleware.ts verifica origen y sesión; rbac.ts exige rol vendedor o administrador y Zod v4 valida el payload.',
    protocolo: 'src/middleware.ts',
  },
  {
    numero: '03',
    titulo: 'Orquestar Venta',
    subtitulo: 'Fachada + Adaptador',
    detalle:
      'El Adaptador traduce XML SOAP a objetos tipados; la Fachada valida cliente, stock y descuenta en D1 batch() atómico.',
    protocolo: 'POST /api/soap/ventas',
  },
  {
    numero: '04',
    titulo: 'Posventa y Saga',
    subtitulo: 'Cita + Compensación',
    detalle:
      'Se agenda automáticamente el alistamiento a +7 días. Si cualquier paso falla, la Saga revierte citas y stock en orden inverso.',
    protocolo: 'orquestador-venta.ts',
  },
];

export const CAPAS_ARQUITECTURA = [
  {
    codigo: 'CAPA 01',
    titulo: 'Presentación & UI',
    piezas: ['Astro 7 SSR', 'React 19 Islands', 'Tailwind CSS v4', 'Astro Actions'],
    resumen:
      'Páginas delgadas (<150 LOC) renderizadas en el servidor que hidratan únicamente islas React 19 declarativas donde hay interactividad.',
  },
  {
    codigo: 'CAPA 02',
    titulo: 'Servicios & Integración',
    piezas: ['REST JSON', 'SOAP XML + WSDL', 'Fachada & Adaptador', 'Zod v4 Strict'],
    resumen:
      'Endpoints desacoplados de la lógica pura en src/lib/services/, unidos por una capa SOA con conversión XML↔JSON y orquestación transaccional.',
  },
  {
    codigo: 'CAPA 03',
    titulo: 'Edge, Seguridad & Datos',
    piezas: ['Cloudflare Workers', 'D1 + Drizzle ORM', 'R2 + KV', 'Better Auth + JWT'],
    resumen:
      'Persistencia relacional tipada con 10 tablas en D1, sesiones en KV, multimedia en R2 y autorización granular por rol en todo el sistema.',
  },
] as const;

export const MODULOS_SISTEMA: readonly ModuloSistema[] = [
  {
    numero: '01',
    nombre: 'Inventario',
    protocolo: 'REST',
    ruta: '/api/rest/motocicletas',
    operaciones: 'CRUD completo, filtros por marca/cilindraje/precio y control de existencias.',
    roles: 'Lectura: todos · Escritura: admin',
  },
  {
    numero: '02',
    nombre: 'Clientes',
    protocolo: 'REST',
    ruta: '/api/rest/clientes',
    operaciones: 'CRUD de compradores, identificación única e historial de adquisiciones.',
    roles: 'Acceso: admin y vendedor',
  },
  {
    numero: '03',
    nombre: 'Ventas',
    protocolo: 'SOAP',
    ruta: '/api/soap/ventas?wsdl',
    operaciones: 'RegistrarVenta, ConsultarVenta, ListarVentasPorCliente y AnularVenta.',
    roles: 'Acceso: admin y vendedor',
  },
  {
    numero: '04',
    nombre: 'Taller',
    protocolo: 'SOAP',
    ruta: '/api/soap/mantenimiento?wsdl',
    operaciones: 'AgendarCita, RegistrarServicio, ActualizarEstado y ConsultarHistorial.',
    roles: 'Acceso: admin y técnico',
  },
];

export const ENTIDADES_ER: readonly EntidadEr[] = [
  {
    nombre: 'motocicletas',
    grupo: 'Dominio',
    pk: 'id',
    camposClave: ['marca', 'modelo', 'cilindraje', 'precio', 'existencias', 'estado'],
    relacion: '1:N → detalle_venta, citas, mantenimientos',
  },
  {
    nombre: 'clientes',
    grupo: 'Dominio',
    pk: 'id',
    camposClave: ['nombre', 'identificacion (UK)', 'correo', 'telefono'],
    relacion: '1:N → ventas, citas',
  },
  {
    nombre: 'ventas',
    grupo: 'Dominio',
    pk: 'id',
    camposClave: ['cliente_id (FK)', 'vendedor_id (FK)', 'fecha', 'estado', 'total'],
    relacion: '1:N → detalle_venta (cascade)',
  },
  {
    nombre: 'detalle_venta',
    grupo: 'Dominio',
    pk: 'id',
    camposClave: ['venta_id (FK)', 'motocicleta_id (FK)', 'cantidad', 'subtotal'],
    relacion: 'N:1 ← ventas / motocicletas',
  },
  {
    nombre: 'citas + mantenimientos',
    grupo: 'Dominio',
    pk: 'id',
    camposClave: ['cliente_id', 'motocicleta_id', 'tecnico_id', 'servicio', 'estado'],
    relacion: 'citas 1:N → mantenimientos',
  },
  {
    nombre: 'user, session, account, verification',
    grupo: 'Seguridad',
    pk: 'id',
    camposClave: ['email (UK)', 'rol (enum)', 'token (UK)', 'expires_at'],
    relacion: 'Better Auth + Drizzle SQLite Adapter',
  },
];

export const PASOS_SECUENCIA_VENTA: readonly PasoSecuencia[] = [
  {
    desde: 'Cliente SOAP',
    hacia: '/api/soap/ventas',
    mensaje: '1. POST RegistrarVenta (XML + Bearer JWT)',
    tipo: 'sync',
  },
  {
    desde: '/api/soap/ventas',
    hacia: 'Zod + Adaptador',
    mensaje: '2. Validar rol, sobre SOAP y esquema Zod v4',
    tipo: 'sync',
  },
  {
    desde: 'Zod + Adaptador',
    hacia: 'Fachada / Orquestador',
    mensaje: '3. registrarVenta(clienteId, items, vendedorId)',
    tipo: 'sync',
  },
  {
    desde: 'Fachada / Orquestador',
    hacia: 'Ventas + D1',
    mensaje: '4. Validar stock y descontar en db.batch() atómico',
    tipo: 'sync',
  },
  {
    desde: 'Fachada / Orquestador',
    hacia: 'Mantenimiento',
    mensaje: '5. Agendar cita de alistamiento (+7 días)',
    tipo: 'async',
  },
  {
    desde: 'Si falla un paso (alt)',
    hacia: 'Compensación Saga',
    mensaje: '6. Cancelar citas + Anular venta (devuelve stock) + soap:Fault',
    tipo: 'alt',
  },
];

export const MATRIZ_RBAC: readonly FilaRbac[] = [
  { permiso: 'usuarios:leer / escribir', admin: true, vendedor: false, tecnico: false },
  { permiso: 'inventario:leer', admin: true, vendedor: true, tecnico: true },
  { permiso: 'inventario:escribir', admin: true, vendedor: false, tecnico: false },
  { permiso: 'clientes:leer / escribir', admin: true, vendedor: true, tecnico: false },
  { permiso: 'ventas:leer / escribir', admin: true, vendedor: true, tecnico: false },
  { permiso: 'mantenimiento:leer / escribir', admin: true, vendedor: false, tecnico: true },
];

export const DESGLOSE_PRUEBAS = [
  { suite: 'Dominio (services)', cantidad: 55, porcentaje: 100, estado: 'PASS' },
  { suite: 'Seguridad (entradas + RBAC)', cantidad: 22, porcentaje: 40, estado: 'PASS' },
  { suite: 'SOAP (adaptador + respuestas)', cantidad: 8, porcentaje: 18, estado: 'PASS' },
  { suite: 'Colección Postman (estructura)', cantidad: 8, porcentaje: 18, estado: 'PASS' },
] as const;

export const ENTREGABLES_PROYECTO: readonly EntregableItem[] = [
  { codigo: '01', carpeta: '01_ANALISIS', contenido: 'Problema, RF/RNF, casos de uso y SOA' },
  { codigo: '02', carpeta: '02_DISENO', contenido: 'Modelo ER, diccionario y diagramas de secuencia' },
  { codigo: '03', carpeta: '03_BASE_DATOS', contenido: 'DDL motored360.sql y datos de prueba' },
  { codigo: '04', carpeta: '04_API_REST', contenido: 'Contratos JSON para motos, clientes y auth' },
  { codigo: '05', carpeta: '05_API_SOAP', contenido: 'WSDL ventas/mantenimiento y ejemplos XML' },
  { codigo: '06', carpeta: '06_APLICACION_CLIENTE', contenido: 'Cliente externo interoperable REST + SOAP' },
  { codigo: '07', carpeta: '07_SEGURIDAD', contenido: 'Matriz RBAC, riesgos y evidencias' },
  { codigo: '08', carpeta: '08_INTEGRACION', contenido: 'Fachada, Adaptador y Orquestación Saga' },
  { codigo: '09', carpeta: '09_PRUEBAS', contenido: 'Colección Postman y 164 casos en matriz' },
  { codigo: '10', carpeta: '10_BITACORA', contenido: 'Seguimiento, actas y evaluación' },
];

export const TABLAS_MODELO_D1 = [
  { nombre: 'motocicletas', grupo: 'Dominio', detalle: 'Marca, modelo, cilindraje, año, precio, stock y estado.' },
  { nombre: 'clientes', grupo: 'Dominio', detalle: 'Nombre, identificación única, correo, teléfono y dirección.' },
  { nombre: 'ventas + detalle_venta', grupo: 'Dominio', detalle: 'Cabecera de venta, vendedor, total y líneas por moto.' },
  { nombre: 'citas + mantenimientos', grupo: 'Dominio', detalle: 'Agenda de alistamiento, servicios ejecutados y técnico.' },
  { nombre: 'user, session, account, verification', grupo: 'Seguridad', detalle: 'Identidad Better Auth con rol (administrador, vendedor, tecnico).' },
] as const;

export const METRICAS_PROYECTO: readonly MetricaBar[] = [
  { etiqueta: 'Módulos', valor: 5, alturaPorcentaje: 32, detalle: '5 módulos SOA activos' },
  { etiqueta: 'Ops SOAP', valor: 8, alturaPorcentaje: 46, detalle: '8 operaciones con WSDL' },
  { etiqueta: 'Tablas D1', valor: 10, alturaPorcentaje: 58, detalle: '6 dominio + 4 Better Auth' },
  { etiqueta: 'Permisos', valor: 10, alturaPorcentaje: 72, detalle: '10 permisos sobre 3 roles' },
  { etiqueta: 'Tests', valor: 93, alturaPorcentaje: 100, detalle: '93 tests en 9 suites Vitest' },
];

export const TECNOLOGIAS_STACK: readonly TecnologiaStack[] = [
  {
    id: 'cloudflare-workers',
    nombre: 'Cloudflare Workers',
    version: 'Edge Runtime',
    categoria: 'edge',
    categoriaLabel: 'Runtime & Edge',
    resumenCorto: 'Ejecución serverless global sin cold starts tradicionales.',
    explicacionClara:
      'Es el motor donde vive toda la aplicación en producción (motored360.innovaweb.pro). En lugar de un servidor Node.js encendido en un solo país, cada petición REST, SOAP o HTML se ejecuta en el nodo de Cloudflare más cercano al usuario mediante bindings nativos de cloudflare:workers.',
    porQueElegida:
      'Elimina administración de servidores, escala automáticamente bajo demanda y unifica base de datos (D1), sesiones (KV) y archivos (R2) dentro del mismo entorno.',
    archivosClave: ['wrangler.jsonc', 'src/worker.ts', 'src/env.d.ts'],
    fraseExposicion:
      'Nuestro backend no corre en un servidor tradicional, sino en el Edge de Cloudflare Workers con acceso directo a D1, KV y R2.',
  },
  {
    id: 'astro-7',
    nombre: 'Astro 7 SSR & Actions',
    version: 'v7.4.14',
    categoria: 'frontend',
    categoriaLabel: 'Framework Fullstack',
    resumenCorto: 'Orquestador server-first para páginas SSR, APIs y mutaciones RPC.',
    explicacionClara:
      'Actúa como columna vertebral fullstack en modo output: "server". Renderiza las páginas web en el servidor enviando HTML limpio con cero JavaScript innecesario, aloja los endpoints REST y SOAP bajo src/pages/api/, y expone Astro Actions tipadas para mutaciones internas del panel.',
    porQueElegida:
      'Permite unir frontend SSR, endpoints REST/SOAP y mutaciones RPC en un único proyecto modular con latencia mínima en el Edge.',
    archivosClave: ['astro.config.mjs', 'src/pages/exponer.astro', 'src/actions/index.ts'],
    fraseExposicion:
      'Astro 7 funciona como nuestro servidor unificado: sirve vistas SSR livianas, endpoints REST/SOAP y Astro Actions tipadas.',
  },
  {
    id: 'react-19',
    nombre: 'React 19 Islands',
    version: 'v19.3.1',
    categoria: 'frontend',
    categoriaLabel: 'Islas Interactivas',
    resumenCorto: 'Interactividad declarativa hidratada solo donde hace falta.',
    explicacionClara:
      'Mientras Astro renderiza la estructura estática, los paneles operativos (inventario, clientes, ventas, taller, usuarios y este explorador) son islas React 19 declarativas. Esto garantiza estado predecible y prohíbe manipular el DOM manualmente con innerHTML o createElement.',
    porQueElegida:
      'Evita cargar un SPA pesado en toda la aplicación: el navegador solo descarga e hidrata los componentes que realmente tienen interacción.',
    archivosClave: [
      'src/components/motored/InventarioPanelIsland.tsx',
      'src/components/motored/VentasPanelIsland.tsx',
      'src/components/exponer/StackExplorerIsland.tsx',
    ],
    fraseExposicion:
      'Aplicamos Arquitectura de Islas con React 19: solo se hidrata lo interactivo, manteniendo el resto de la página liviano.',
  },
  {
    id: 'tailwind-v4',
    nombre: 'Tailwind CSS v4',
    version: 'v4.3.5 (Vite)',
    categoria: 'frontend',
    categoriaLabel: 'Sistema de Diseño',
    resumenCorto: 'Motor de estilos CSS-first compilado nativamente con @tailwindcss/vite.',
    explicacionClara:
      'Centraliza toda la paleta, tipografías y radios como tokens semánticos dentro de @theme en src/styles/global.css, sin archivo tailwind.config.js. Incluye reglas globales de ergonomía móvil (piso de 16px en inputs para evitar zoom en iOS) y foco accesible de alto contraste.',
    porQueElegida:
      'Comparte un único sistema visual entre plantillas .astro e islas .tsx, generando CSS mínimo sin colisiones ni estilos duplicados.',
    archivosClave: ['src/styles/global.css', 'src/layouts/LayoutBase.astro', 'src/layouts/LayoutExponer.astro'],
    fraseExposicion:
      'Con Tailwind v4 definimos tokens semánticos en CSS puro, logrando consistencia visual y cero CSS muerto en producción.',
  },
  {
    id: 'd1-drizzle',
    nombre: 'Cloudflare D1 + Drizzle ORM',
    version: 'Drizzle v0.45.4',
    categoria: 'datos',
    categoriaLabel: 'Base de Datos & ORM',
    resumenCorto: 'SQLite serverless tipado de extremo a extremo con consultas parametrizadas.',
    explicacionClara:
      'D1 provee persistencia relacional SQLite en el Edge con 10 tablas declaradas en TypeScript bajo src/db/schema/. Drizzle ORM infiere automáticamente tipos $inferSelect y $inferInsert, protege contra inyección SQL con consultas parametrizadas y ejecuta db.batch() atómicos al descontar stock en una venta.',
    porQueElegida:
      'Esquema como fuente única de verdad: cualquier cambio en una columna se valida en compilación en servicios, acciones y UI.',
    archivosClave: ['src/db/client.ts', 'src/db/schema/index.ts', 'drizzle.config.ts'],
    fraseExposicion:
      'Usamos Drizzle ORM sobre Cloudflare D1 para tener SQLite transaccional en el Edge con tipado TypeScript de punta a punta.',
  },
  {
    id: 'r2-kv',
    nombre: 'Cloudflare R2 & KV',
    version: 'Bindings Nativos',
    categoria: 'datos',
    categoriaLabel: 'Storage & Sesiones',
    resumenCorto: 'Almacenamiento de objetos R2 y sesiones distribuidas ultrarrápidas en KV.',
    explicacionClara:
      'El Worker declara dos bindings complementarios en wrangler.jsonc: SESSION (Cloudflare KV) para almacenar sesiones distribuidas de Astro/usuarios en baja latencia, y BUCKET_MULTIMEDIA (Cloudflare R2) reservado para activos multimedia y evidencias sin costos de egreso.',
    porQueElegida:
      'Separa datos relacionales transaccionales (D1) de archivos binarios (R2) y estado efímero de sesión (KV).',
    archivosClave: ['wrangler.jsonc', 'src/env.d.ts'],
    fraseExposicion:
      'Cada tipo de dato vive en el almacenamiento óptimo: D1 para relaciones, KV para sesiones y R2 para multimedia.',
  },
  {
    id: 'better-auth-rbac',
    nombre: 'Better Auth + JWT + RBAC',
    version: 'Better Auth v1.7.29',
    categoria: 'datos',
    categoriaLabel: 'Seguridad RA3',
    resumenCorto: 'Autenticación híbrida (cookies web + Bearer JWT) y matriz de 3 roles.',
    explicacionClara:
      'Better Auth gestiona registro, hash de contraseñas y sesiones web con adaptador Drizzle. Para integraciones externas (Postman, SoapUI o clientes API), /api/rest/auth emite un JWT firmado con expiración de 1 hora. middleware.ts resuelve la identidad en cada petición y rbac.ts aplica 10 permisos sobre 3 roles: administrador, vendedor y técnico.',
    porQueElegida:
      'Unifica la seguridad tanto en navegación web como en llamadas API REST y SOAP, previniendo escalación de privilegios y fuga de errores internos.',
    archivosClave: ['src/lib/auth/index.ts', 'src/lib/auth/jwt.ts', 'src/lib/security/rbac.ts', 'src/middleware.ts'],
    fraseExposicion:
      'Un mismo núcleo de seguridad protege vistas SSR, endpoints REST y sobres SOAP mediante cookies Better Auth, JWT y RBAC.',
  },
  {
    id: 'rest-zod',
    nombre: 'API REST + Zod v4',
    version: 'Zod v4.6.7',
    categoria: 'servicios',
    categoriaLabel: 'Servicios REST & Validación',
    resumenCorto: 'Endpoints JSON orientados a recursos con validación estricta en la frontera.',
    explicacionClara:
      'Los módulos de Inventario, Clientes, Usuarios y Auth exponen rutas RESTful (/api/rest/*) con códigos HTTP semánticos (200, 201, 400, 401, 403, 404, 409). Zod v4 valida cada parámetro, query y cuerpo JSON usando z.email() y z.treeifyError() antes de tocar los servicios de negocio.',
    porQueElegida:
      'Garantiza contratos JSON predecibles, errores estructurados sin filtrar trazas del servidor y máxima compatibilidad con navegadores y clientes HTTP.',
    archivosClave: [
      'src/pages/api/rest/motocicletas/index.ts',
      'src/pages/api/rest/clientes/index.ts',
      'src/pages/api/rest/health.ts',
    ],
    fraseExposicion:
      'Todo dato externo pasa por un esquema Zod v4 en la frontera del endpoint antes de alcanzar nuestra lógica de negocio.',
  },
  {
    id: 'soap-wsdl',
    nombre: 'SOAP + WSDL + XML',
    version: 'fast-xml-parser v5',
    categoria: 'servicios',
    categoriaLabel: 'Servicios Empresariales',
    resumenCorto: 'Sobres SOAP 1.1, contratos WSDL descargables y respuestas soap:Fault.',
    explicacionClara:
      'Ventas (/api/soap/ventas) y Mantenimiento (/api/soap/mantenimiento) sirven su contrato XML oficial al consultar ?wsdl y procesan sobres POST <soap:Envelope>. fast-xml-parser y fast-xml-validator leen peticiones XML de forma segura y serializan respuestas tipadas o <soap:Fault> controlados.',
    porQueElegida:
      'Demuestra interoperabilidad empresarial estricta donde el cliente externo descubre tipos y operaciones automáticamente leyendo el WSDL.',
    archivosClave: [
      'src/pages/api/soap/ventas.ts',
      'src/pages/api/soap/mantenimiento.ts',
      'src/lib/soap/contratos/ventas.wsdl',
      'src/lib/soap/contratos/mantenimiento.wsdl',
    ],
    fraseExposicion:
      'Nuestros servicios SOAP publican contratos WSDL reales en ?wsdl y manejan fallos mediante soap:Fault estándar.',
  },
  {
    id: 'integracion-soa-vitest',
    nombre: 'Integración SOA & Vitest',
    version: 'Vitest v4',
    categoria: 'calidad',
    categoriaLabel: 'Integración & Calidad',
    resumenCorto: 'Patrones Fachada/Adaptador/Saga y 93 tests automatizados.',
    explicacionClara:
      'La capa src/lib/integration/ implementa Fachada, Adaptador (XML↔JSON) y Orquestador con compensación tipo Saga para coordinar clientes, inventario, ventas y taller. Toda la plataforma está protegida por 93 tests automatizados en Vitest y diagnóstico limpio en astro check.',
    porQueElegida:
      'Desacopla los protocolos REST/SOAP del núcleo de negocio y verifica automáticamente cada regla crítica antes de desplegar.',
    archivosClave: [
      'src/lib/integration/fachada.ts',
      'src/lib/integration/adaptador.ts',
      'src/lib/integration/orquestador-venta.ts',
      'tests/',
    ],
    fraseExposicion:
      'Orquestamos la venta mediante Fachada, Adaptador y Saga, respaldado por 93 tests en Vitest y 0 errores en astro check.',
  },
];

export const CATEGORIAS_STACK: ReadonlyArray<{ id: 'todas' | CategoriaStack; label: string }> = [
  { id: 'todas', label: 'Todo el Stack (10)' },
  { id: 'edge', label: 'Edge' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'servicios', label: 'REST & SOAP' },
  { id: 'datos', label: 'Datos & Auth' },
  { id: 'calidad', label: 'Integración & QA' },
];
