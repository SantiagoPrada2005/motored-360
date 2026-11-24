# 02. Arquitectura y Mapa de Carpetas

Este repositorio cumple un **doble propósito**:
1. Es una **aplicación web y servidor de servicios reales** construida con el stack de FlotaX (Astro 7 + Cloudflare Workers + D1 + Drizzle).
2. Contiene la **estructura oficial de entregables académicos** exigida en la Sección 9 del proyecto integrador **MOTORED 360** (INTEP · Semestre 6).

---

## 1. Arquitectura general de MOTORED 360

```mermaid
flowchart TD
    subgraph Clientes["Capa de Aplicaciones Cliente"]
        Web["App Web (Astro + React 19)"]
        Cli["Cliente Interoperable (Python / Java en entregables/06_APLICACION_CLIENTE)"]
        Tools["Postman / SoapUI"]
    end

    subgraph Edge["Cloudflare Worker (Astro 7 SSR)"]
        MW["Middleware Seguridad (Auth / JWT / Roles)"]
        REST["API REST (/api/rest/* · JSON)"]
        SOAP["Servicio SOAP (/api/soap/* · XML + WSDL)"]
        INT["Capa de Integración (Fachada · Adaptador · Orquestación)"]
        SRV["Servicios de Negocio (Inventario · Clientes · Ventas · Mantenimiento · Seguridad)"]
    end

    subgraph Persistencia["Capa de Persistencia"]
        D1["Cloudflare D1 (SQLite + Drizzle ORM)"]
        R2["Cloudflare R2 (Multimedia / Evidencias)"]
    end

    Web --> MW
    Cli --> MW
    Tools --> MW
    MW --> REST
    MW --> SOAP
    REST --> INT
    SOAP --> INT
    INT --> SRV
    SRV --> D1
    SRV --> R2
```

---

## 2. Distribución de módulos por protocolo

Según la guía del proyecto (Sección 5.2), el sistema debe demostrar **REST** y **SOAP**:

| Módulo | Protocolo | Ruta base sugerida | Responsabilidad |
| :--- | :--- | :--- | :--- |
| **1. Inventario (Motocicletas)** | REST (JSON) | `/api/rest/motocicletas` | CRUD de catálogo, precio, disponibilidad y stock. |
| **2. Clientes** | REST (JSON) | `/api/rest/clientes` | CRUD de clientes, contacto, identificación e historial. |
| **3. Ventas** | SOAP (XML + WSDL) | `/api/soap/ventas` | Registrar y consultar ventas (integra inventario y clientes). |
| **4. Mantenimiento y Posventa** | SOAP (XML + WSDL) | `/api/soap/mantenimiento` | Registrar citas, servicios realizados e historial por moto. |
| **5. Seguridad y Administración** | REST / Transversal | `/api/rest/auth` + `middleware.ts` | Usuarios, roles (`administrador`, `vendedor`, `tecnico`), JWT/Better Auth. |

---

## 3. ¿Dónde va cada archivo?

### A. Carpetas del código de la aplicación (`src/`)

```text
src/
├── actions/              # Astro Actions (mutaciones RPC tipadas para el frontend)
├── components/
│   ├── ui/               # Primitivas visuales reutilizables (Button, Input, Badge, Card)
│   └── motored/          # Componentes específicos del negocio (TablaMotos, FormVenta, etc.)
├── db/
│   └── schema/           # Tablas Drizzle ORM (fuente única de verdad del modelo de datos)
├── layouts/              # Plantillas HTML base (LayoutBase.astro)
├── lib/
│   ├── auth/             # Configuración de Better Auth, sesiones y verificación de roles
│   ├── services/         # Lógica de negocio pura (separada de HTTP/REST/SOAP)
│   ├── soap/             # Utilidades para construir/parsear sobres XML SOAP y contratos WSDL
│   ├── integration/      # Patrones Fachada, Adaptador, Mediador y Orquestador de ventas
│   └── security/         # Helpers de JWT, sanitización y manejo controlado de errores
├── pages/
│   ├── index.astro       # Páginas web visibles para el usuario
│   └── api/
│       ├── rest/         # Endpoints REST (reciben y devuelven JSON)
│       └── soap/         # Endpoints SOAP (reciben y devuelven XML + ?wsdl)
├── styles/
│   └── global.css        # Entrada de Tailwind CSS v4
├── env.d.ts              # Declaración de tipos de Cloudflare (`DB`, `BUCKET_MULTIMEDIA`, etc.)
├── middleware.ts         # Se ejecuta en cada petición HTTP (ideal para auth y CORS/seguridad)
└── worker.ts             # Punto de entrada de Cloudflare Workers
```

### B. Carpetas de entregables universitarios (`entregables/`)

Para mantener la raíz del proyecto limpia y fiel a Astro/FlotaX, las 10 carpetas de la Sección 9 del sílabo viven organizadas dentro de `entregables/`:

```text
entregables/
├── 01_ANALISIS/              # Planteamiento, requerimientos, casos de uso, diagrama SOA
├── 02_DISENO/                # Modelo ER, diccionario de datos, diagramas de secuencia, contratos
├── 03_BASE_DATOS/            # Scripts SQL exportados (motored360.sql, datos_prueba.sql)
├── 04_API_REST/              # Documentación de endpoints REST (OpenAPI/Markdown) y notas
├── 05_API_SOAP/              # Archivo servicio.wsdl, ejemplos XML de request/response y README
├── 06_APLICACION_CLIENTE/    # Cliente en OTRO lenguaje (ej. Python) consumiendo REST y SOAP
├── 07_SEGURIDAD/             # Matriz de riesgos, evidencias de pruebas de autorización/amenazas
├── 08_INTEGRACION/           # Documentación y diagramas de Fachada, Adaptador y Orquestación
├── 09_PRUEBAS/               # Colección Postman, pruebas SoapUI, matriz de pruebas y capturas
├── 10_BITACORA/              # Seguimiento del equipo, actas y autoevaluación
└── README.md                 # Checklist rápido de entregables
```

> **Consejo práctico:** No dupliques código fuente entre `src/` y `entregables/04_API_REST/codigo_fuente/` o `entregables/05_API_SOAP/codigo_fuente/`. Mantén el código real siempre en `src/` y usa los `README.md` dentro de cada carpeta de `entregables/` para documentar qué rutas de `src/` corresponden a cada servicio.
