# Entregable 05 · API SOAP (XML + WSDL) — MOTORED 360

Esta carpeta documenta los servicios **SOAP 1.1** de MOTORED 360 implementados en la **Fase 4**: ventas y mantenimiento/posventa. Complementan los servicios REST de inventario y clientes de la Fase 3.

## 1. Contenido del entregable

| Elemento | Ubicación | Descripción |
| :--- | :--- | :--- |
| Código de endpoints | `src/pages/api/soap/` | Rutas `ventas.ts` y `mantenimiento.ts`. |
| Lógica de negocio | `src/lib/services/` | Servicios `ventas.ts` y `mantenimiento.ts`. |
| Utilidades SOAP | `src/lib/soap/` | Parser, serializador, `soap:Fault`, autenticación y contratos canónicos. |
| Contratos WSDL | [`ventas.wsdl`](./ventas.wsdl) · [`mantenimiento.wsdl`](./mantenimiento.wsdl) | Copias de los contratos servidos por los endpoints. |
| Ejemplos XML | [`ejemplos_xml/`](./ejemplos_xml/) | Request/response de cada operación y faults representativos. |
| Carpeta de código fuente | `codigo_fuente/` | Reservada para copias o anexos del código si el docente lo exige. |

> **Fuente de verdad de los WSDL:** `src/lib/soap/contratos/ventas.wsdl` y `src/lib/soap/contratos/mantenimiento.wsdl`. Las copias de esta carpeta deben mantenerse idénticas.

## 2. Módulos SOAP entregados

| Módulo | Endpoint | Protocolo | Requisito |
| :--- | :--- | :--- | :--- |
| Gestión de ventas | `/api/soap/ventas` | SOAP 1.1 · document/literal | RF04 |
| Mantenimiento y posventa | `/api/soap/mantenimiento` | SOAP 1.1 · document/literal | RF05 |

Ambos módulos respetan la arquitectura por capas:

1. **Endpoint** (`src/pages/api/soap/...`): valida el transporte, autoriza con RBAC y serializa XML.
2. **Manejador SOAP** (`src/lib/soap/...`): traduce XML ↔ objetos tipados y aplica Zod v4.
3. **Servicio de dominio** (`src/lib/services/...`): reglas de negocio y transacciones/batches D1.
4. **Persistencia** (`src/db/`): Drizzle ORM sobre Cloudflare D1 con consultas parametrizadas.

## 3. Endpoints y contratos

```http
GET /api/soap/ventas?wsdl
GET /api/soap/mantenimiento?wsdl
```

- Devuelven el WSDL con `Content-Type: application/xml; charset=utf-8`.
- Son públicos: el contrato no contiene datos de negocio.

```http
POST /api/soap/ventas
POST /api/soap/mantenimiento
Content-Type: text/xml; charset=utf-8
Authorization: Bearer <token>
```

- El cuerpo debe ser un `soap:Envelope` con un único elemento dentro de `soap:Body`.
- La operación se identifica por el nombre local del elemento (por ejemplo `RegistrarVenta`).
- Se aceptan `text/xml`, `application/xml` y `application/soap+xml`; la respuesta siempre es SOAP 1.1 (`text/xml`).

## 4. Autenticación y roles

Todas las operaciones `POST` requieren un **JWT Bearer** obtenido en `POST /api/rest/auth`:

```http
Authorization: Bearer <token>
```

- Sin cabecera Bearer o con token inválido: `soap:Fault` con código `NO_AUTENTICADO`.
- Token válido con rol no autorizado: `soap:Fault` con código `SIN_PERMISO`.
- El servicio **no** acepta autenticación por cookie: la única vía es `Authorization: Bearer`.
- El `soap:Header` se ignora. La variante `wsse:Security` no se procesa (ver sección 7).

| Servicio | Operaciones | Roles permitidos |
| :--- | :--- | :--- |
| Ventas | `RegistrarVenta`, `ConsultarVenta`, `ListarVentasPorCliente`, `AnularVenta` | `vendedor`, `administrador` |
| Mantenimiento | `AgendarCita`, `RegistrarServicio`, `ActualizarEstado`, `ConsultarHistorial` | `tecnico`, `administrador` |

La fuente de verdad de la matriz rol → permiso es `src/lib/security/rbac.ts` y la matriz documentada está en [`07_SEGURIDAD/autorizacion/matriz_roles.md`](../07_SEGURIDAD/autorizacion/matriz_roles.md).

## 5. Operaciones

### 5.1 Ventas — `/api/soap/ventas`

| Operación | Entrada | Salida |
| :--- | :--- | :--- |
| `RegistrarVenta` | `clienteId`, `detalles/item[]` con `motocicletaId` y `cantidad` | `venta` con `detalles`, precio histórico y total |
| `ConsultarVenta` | `id` | `venta` con `detalles` |
| `ListarVentasPorCliente` | `clienteId` | `ventas/item[]` con resumen (`id`, `fecha`, `estado`, `total`, `numeroItems`) |
| `AnularVenta` | `id` | `venta` en estado `anulada` con stock repuesto |

Reglas de negocio:

- Se valida que el cliente exista y que cada motocicleta esté `disponible` con existencias suficientes.
- El `precioUnitario` se toma del catálogo al momento de la venta; el XML no puede enviar precios.
- El stock se descuenta en un **batch D1** con actualizaciones condicionales. Si el inventario cambia durante la operación, se compensa y se devuelve `STOCK_CONFLICTO`.
- Si las existencias llegan a cero, la motocicleta pasa a `agotada`.
- `AnularVenta` solo aplica a ventas `confirmada`; repone las unidades y reactiva `agotada → disponible` (respeta `inactiva`).

### 5.2 Mantenimiento — `/api/soap/mantenimiento`

| Operación | Entrada | Salida |
| :--- | :--- | :--- |
| `AgendarCita` | `clienteId`, `motocicletaId`, `fechaProgramada`, `observaciones?` | `cita` en estado `programada` |
| `RegistrarServicio` | `motocicletaId`, `servicio`, `fecha?`, `citaId?`, `observaciones?` | `mantenimiento` en estado `finalizada` |
| `ActualizarEstado` | `tipo` (`cita`\|`mantenimiento`), `id`, `estado` | `tipo`, `id`, `estado`, `actualizadoEn` |
| `ConsultarHistorial` | `clienteId`, `motocicletaId?` | `citas/item[]` y `mantenimientos/item[]` |

Reglas de negocio:

- `AgendarCita` valida cliente y motocicleta; el técnico se toma del token autenticado.
- `RegistrarServicio` valida la motocicleta y, si recibe `citaId`, que la cita exista, no esté cancelada y corresponda a la misma motocicleta.
- `ActualizarEstado` rechaza cambios sin efecto (`SIN_CAMBIOS`) y transiciones desde estados terminales `finalizada`/`cancelada` (`TRANSICION_INVALIDA`).
- `ConsultarHistorial` reúne citas del cliente y mantenimientos de las motocicletas asociadas a sus citas o compras, con filtro opcional por motocicleta.

## 6. Modelo de `soap:Fault`

Todos los faults responden con HTTP **500** (SOAP 1.1) y un sobre XML bien formado:

```xml
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
               xmlns:m="http://motored360.local/soap/ventas">
  <soap:Body>
    <soap:Fault>
      <faultcode>soap:Client</faultcode>
      <faultstring>No hay existencias suficientes...</faultstring>
      <detail>
        <m:error>
          <m:codigo>STOCK_INSUFICIENTE</m:codigo>
          <m:estadoHttp>409</m:estadoHttp>
        </m:error>
      </detail>
    </soap:Fault>
  </soap:Body>
</soap:Envelope>
```

| Código | `estadoHttp` | Causa típica |
| :--- | :---: | :--- |
| `NO_AUTENTICADO` | 401 | Falta el token Bearer o es inválido. |
| `SIN_PERMISO` | 403 | El rol no puede ejecutar la operación. |
| `SOAP_XML_INVALIDO` | 400 | XML mal formado, DOCTYPE o entidades no permitidas. |
| `SOAP_CONTENT_TYPE_INVALIDO` | 415 | El cuerpo no es XML. |
| `SOAP_CUERPO_EXCESIVO` | 413 | El mensaje supera 256 KiB. |
| `SOAP_OPERACION_INVALIDA` / `OPERACION_NO_SOPORTADA` | 400 | El `Body` no contiene una operación válida. |
| `SOAP_DATOS_INVALIDOS` | 400 | Zod rechazó los parámetros. |
| `CLIENTE_NO_ENCONTRADO` / `MOTOCICLETA_NO_ENCONTRADA` | 404 | Referencia inexistente. |
| `STOCK_INSUFICIENTE` / `STOCK_CONFLICTO` / `VENTA_NO_ANULABLE` | 409 | Conflicto de negocio. |
| `SOAP_ERROR_INTERNO` | 500 | Error inesperado; no se exponen detalles internos. |

El `faultcode` es `soap:Client` para errores controlados (`estadoHttp < 500`) y `soap:Server` para errores internos.

## 7. Decisiones de diseño

1. **Dos contratos WSDL** (`ventas.wsdl` y `mantenimiento.wsdl`) porque cada endpoint expone un conjunto de operaciones independiente. El requisito académico `servicio.wsdl` se cubre con este par documentado.
2. **SOAP 1.1 · document/literal wrapped**: interoperable con SoapUI, Postman y `zeep` (cliente de la Fase 7).
3. **Solo Bearer**: la autenticación por `wsse:Security`/`UsernameToken` se descarta para no reenviar contraseñas dentro del XML y mantener el estándar RA3 del proyecto.
4. **HTTP 500 para faults**: es el comportamiento esperado por clientes SOAP; el código semántico viaja en `detail/estadoHttp`.
5. **Precios calculados en servidor** y conservados en `detalle_venta.precio_unitario`.
6. **Atomicidad sin transacciones interactivas**: D1 ofrece `batch`, no `BEGIN/COMMIT` manual. Las ventas usan actualizaciones condicionales + compensación para no dejar stock ni ventas inconsistentes.
7. **Parser sin dependencias nativas**: `fast-xml-parser` + `fast-xml-validator`, compatibles con Cloudflare Workers. Se rechazan `DOCTYPE` y entidades para mitigar XXE y *billion laughs*.

## 8. Ejemplos XML

| Operación | Request | Response |
| :--- | :--- | :--- |
| `RegistrarVenta` | [`ventas-registrar-request.xml`](./ejemplos_xml/ventas-registrar-request.xml) | [`ventas-registrar-response.xml`](./ejemplos_xml/ventas-registrar-response.xml) |
| `ConsultarVenta` | [`ventas-consultar-request.xml`](./ejemplos_xml/ventas-consultar-request.xml) | [`ventas-consultar-response.xml`](./ejemplos_xml/ventas-consultar-response.xml) |
| `ListarVentasPorCliente` | [`ventas-listar-request.xml`](./ejemplos_xml/ventas-listar-request.xml) | [`ventas-listar-response.xml`](./ejemplos_xml/ventas-listar-response.xml) |
| `AnularVenta` | [`ventas-anular-request.xml`](./ejemplos_xml/ventas-anular-request.xml) | [`ventas-anular-response.xml`](./ejemplos_xml/ventas-anular-response.xml) |
| `AgendarCita` | [`mantenimiento-agendar-request.xml`](./ejemplos_xml/mantenimiento-agendar-request.xml) | [`mantenimiento-agendar-response.xml`](./ejemplos_xml/mantenimiento-agendar-response.xml) |
| `RegistrarServicio` | [`mantenimiento-registrar-request.xml`](./ejemplos_xml/mantenimiento-registrar-request.xml) | [`mantenimiento-registrar-response.xml`](./ejemplos_xml/mantenimiento-registrar-response.xml) |
| `ActualizarEstado` | [`mantenimiento-actualizar-request.xml`](./ejemplos_xml/mantenimiento-actualizar-request.xml) | [`mantenimiento-actualizar-response.xml`](./ejemplos_xml/mantenimiento-actualizar-response.xml) |
| `ConsultarHistorial` | [`mantenimiento-historial-request.xml`](./ejemplos_xml/mantenimiento-historial-request.xml) | [`mantenimiento-historial-response.xml`](./ejemplos_xml/mantenimiento-historial-response.xml) |

Faults de ejemplo:

- [`ventas-fault-stock.xml`](./ejemplos_xml/ventas-fault-stock.xml)
- [`ventas-fault-autenticacion.xml`](./ejemplos_xml/ventas-fault-autenticacion.xml)
- [`mantenimiento-fault-rol.xml`](./ejemplos_xml/mantenimiento-fault-rol.xml)

## 9. Cómo probar

### Obtener el WSDL

```bash
curl http://localhost:4321/api/soap/ventas?wsdl
curl http://localhost:4321/api/soap/mantenimiento?wsdl
```

### Invocar una operación

```bash
curl -X POST http://localhost:4321/api/soap/ventas \
  -H "Content-Type: text/xml; charset=utf-8" \
  -H "Authorization: Bearer <token>" \
  --data-binary @ejemplos_xml/ventas-registrar-request.xml
```

### Postman / SoapUI

1. Importar la URL del WSDL (`http://localhost:4321/api/soap/ventas?wsdl`).
2. Agregar la cabecera `Authorization: Bearer <token>` en cada request.
3. Enviar el XML del ejemplo correspondiente.
4. Para probar faults, omitir el token o solicitar más unidades que las existencias.

## 10. Enlaces relacionados

- Reglas de servicios web: [`.agents/rules/web-services-governance.md`](../../../.agents/rules/web-services-governance.md)
- Convenciones SOAP y Zod: [`docs/05-servicios-rest-soap-y-zod.md`](../../05-servicios-rest-soap-y-zod.md)
- Base de datos e integridad de ventas: [`docs/04-base-de-datos-drizzle-d1.md`](../../04-base-de-datos-drizzle-d1.md)
- Entregable REST de referencia: [`../04_API_REST/README.md`](../04_API_REST/README.md)
