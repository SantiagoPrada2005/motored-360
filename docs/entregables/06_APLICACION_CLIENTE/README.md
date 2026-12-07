# Entregable 06 · Aplicación Cliente Interoperable (Python) — MOTORED 360

Esta carpeta contiene la aplicación cliente de la **Fase 7**, construida en **Python 3.11+** para demostrar interoperabilidad real frente al backend de **MOTORED 360** (desarrollado en TypeScript sobre Astro 7 y Cloudflare Workers). El cliente autentica mediante **JWT Bearer**, consume los recursos **REST (JSON)** con `requests` e invoca los servicios **SOAP 1.1 (XML)** descubriendo dinámicamente sus contratos **WSDL** con `zeep`.

## 1. Contenido del entregable

| Ruta | Descripción |
| :--- | :--- |
| [`codigo_fuente/main.py`](./codigo_fuente/main.py) | Punto de entrada CLI (menú interactivo y modo `--demo` automático). |
| [`codigo_fuente/requirements.txt`](./codigo_fuente/requirements.txt) | Dependencias externas (`requests` y `zeep`). |
| [`codigo_fuente/motored_client/`](./codigo_fuente/motored_client/) | Paquete modular por capas (configuración, sesión Bearer, REST, SOAP, CLI y demo). |
| [`codigo_fuente/tests/test_cliente.py`](./codigo_fuente/tests/test_cliente.py) | Pruebas unitarias y validación contra los contratos WSDL locales. |
| [`configuracion/.env.example`](./configuracion/.env.example) | Plantilla de variables de entorno (`MOTORED_BASE_URL`, timeouts y cuenta local). |
| [`configuracion/perfiles_usuarios.json`](./configuracion/perfiles_usuarios.json) | Perfiles RBAC de prueba (`administrador`, `vendedor`, `tecnico`) para cambio rápido en consola. |

## 2. Arquitectura modular del cliente (`codigo_fuente/motored_client/`)

| Módulo | Responsabilidad |
| :--- | :--- |
| `config.py` | Lee `configuracion/.env`, variables del sistema y argumentos CLI; valida URL base, timeouts y desplazamiento horario ISO (`-05:00`, `Z`). |
| `exceptions.py` | Jerarquía de errores controlados (`ErrorConexionMotored`, `ErrorRestMotored` con soporte para `z.treeifyError()` y `ErrorSoapMotored`). |
| `session.py` | Ejecuta `POST /api/rest/auth`, limpia cookies y fija `Authorization: Bearer <jwt>` en un `requests.Session` compartido entre REST y SOAP. |
| `rest_service.py` | Consume `/api/rest/motocicletas` (listado con filtros, detalle, alta, edición, baja) y `/api/rest/clientes` (CRUD + historial `/compras`). |
| `soap_service.py` | Carga `/api/soap/ventas?wsdl` y `/api/soap/mantenimiento?wsdl` en `zeep`, enlaza el endpoint al `MOTORED_BASE_URL` activo, asegura fechas ISO 8601 con zona horaria y extrae `<m:codigo>` / `<m:estadoHttp>` de `<soap:Fault>`. |
| `demo.py` | Recorrido automático de 8 pasos que integra autenticación, inventario REST, clientes REST, venta SOAP, verificación de descuento de stock, cita SOAP y captura controlada de `soap:Fault`. |
| `cli.py` | Menú interactivo numerado en consola para operar paso a paso y alternar entre roles RBAC. |

## 3. Servicios consumidos e interoperabilidad

| Protocolo | Endpoint / Contrato | Operaciones implementadas en Python | Roles permitidos |
| :--- | :--- | :--- | :--- |
| **REST · Auth** | `POST /api/rest/auth` | Emisión de token `Bearer` (HS256) | Todos los usuarios registrados |
| **REST · JSON** | `/api/rest/motocicletas` | `GET` (filtros), `GET /{id}`, `POST`, `PUT`, `PATCH`, `DELETE` | Lectura: todos · Escritura: `administrador` |
| **REST · JSON** | `/api/rest/clientes` | `GET`, `GET /{id}`, `POST`, `PUT`, `PATCH`, `DELETE`, `GET /{id}/compras` | `administrador`, `vendedor` |
| **SOAP 1.1 · WSDL** | `/api/soap/ventas?wsdl` | `RegistrarVenta`, `ConsultarVenta`, `ListarVentasPorCliente`, `AnularVenta` | `vendedor`, `administrador` |
| **SOAP 1.1 · WSDL** | `/api/soap/mantenimiento?wsdl` | `AgendarCita`, `RegistrarServicio`, `ActualizarEstado`, `ConsultarHistorial` | `tecnico`, `administrador` |

## 4. Requisitos previos e instalación

1. Tener **Python 3.11 o superior** instalado (`python --version`).
2. Tener el servidor de **MOTORED 360** en ejecución (por defecto en `http://localhost:4321` con la base de datos local migrada y poblada con [`03_BASE_DATOS/datos_prueba.sql`](../03_BASE_DATOS/datos_prueba.sql)).
3. Configurar el archivo `.env` y el entorno virtual:

### En Windows (PowerShell)

```powershell
cd docs/entregables/06_APLICACION_CLIENTE
Copy-Item configuracion/.env.example configuracion/.env

cd codigo_fuente
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

### En Linux / macOS

```bash
cd docs/entregables/06_APLICACION_CLIENTE
cp configuracion/.env.example configuracion/.env

cd codigo_fuente
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## 5. Ejecución del cliente

Ubicado dentro de `docs/entregables/06_APLICACION_CLIENTE/codigo_fuente/`:

### 5.1 Modo demostración automática (`--demo`)

Ejecuta sin intervención humana el ciclo completo **Salud → Login Bearer → Motocicletas REST → Clientes REST → Descubrimiento WSDL → `RegistrarVenta` SOAP → Verificación de stock REST → `AgendarCita` SOAP → Prueba de `<soap:Fault>`**:

```bash
python main.py --demo
```

Si deseas que al terminar la demostración se anule automáticamente la venta creada para dejar intacto el stock de prueba:

```bash
python main.py --demo --revertir-venta
```

También puedes apuntar a otro servidor o usuario sin editar `.env`:

```bash
python main.py --demo --base-url http://localhost:4321 --email admin@motored360.local
```

### 5.2 Modo menú interactivo en consola

```bash
python main.py
```

Desde el menú puedes cambiar en caliente entre `administrador`, `vendedor` y `tecnico` para evidenciar las reglas de autorización RBAC (`403 SIN_PERMISO` en REST y `<soap:Fault>` `SIN_PERMISO` en SOAP).

### 5.3 Pruebas unitarias y de contrato WSDL (sin servidor activo)

Valida la configuración, el transporte Bearer, los filtros REST y el parseo real de `ventas.wsdl` y `mantenimiento.wsdl` con `zeep`:

```bash
python -m unittest discover -s tests -v
```

## 6. Decisiones técnicas clave

1. **Sesión HTTP única sin cookies:** `SesionMotored` limpia cualquier cookie tras el login y envía exclusivamente `Authorization: Bearer <jwt>`, cumpliendo la política del módulo SOAP que rechaza autenticación basada en cookies.
2. **Reescritura dinámica del endpoint SOAP:** los contratos estáticos declaran `http://localhost:4321/api/soap/...`; `ServicioSoapMotored` usa `client.create_service(binding, endpoint)` para respetar cualquier `MOTORED_BASE_URL` local o desplegado en Cloudflare Workers.
3. **Fechas ISO 8601 con zona horaria obligatoria:** el validador Zod del servidor (`z.iso.datetime({ offset: true })`) exige desplazamiento horario explícito; `normalizar_fecha_iso()` asegura que toda fecha enviada por `zeep` incluya su offset (por defecto `-05:00`).
4. **Serialización booleana compatible con Zod:** los filtros REST booleanos (`disponible`) se envían explícitamente como `"true"` / `"false"` en minúsculas.

## 7. Enlaces relacionados

- Contratos REST de referencia: [`../04_API_REST/documentacion/README.md`](../04_API_REST/documentacion/README.md)
- Contratos SOAP y WSDL de referencia: [`../05_API_SOAP/README.md`](../05_API_SOAP/README.md)
- Autenticación JWT Bearer y RBAC: [`../07_SEGURIDAD/autenticacion/README.md`](../07_SEGURIDAD/autenticacion/README.md)
- Datos semilla y credenciales locales: [`../03_BASE_DATOS/datos_prueba.sql`](../03_BASE_DATOS/datos_prueba.sql)
