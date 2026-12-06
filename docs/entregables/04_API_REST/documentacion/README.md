# Documentación de la API REST — MOTORED 360

Contratos de los servicios **REST (JSON)** de la Fase 3: inventario de motocicletas y gestión de clientes. Todos los endpoints viven bajo `/api/rest/` y comparten las mismas convenciones de autenticación, validación y errores.

## 1. Convenciones generales

| Aspecto | Valor |
| :--- | :--- |
| URL base local | `http://localhost:4321` |
| Formato | `application/json; charset=utf-8` |
| Autenticación | `Authorization: Bearer <jwt>` |
| Obtención del token | `POST /api/rest/auth` |
| Fechas | ISO 8601 (`2026-12-05T15:30:00.000Z`) |
| Validación | Zod v4 en cada endpoint (`z.email()`, `z.treeifyError()`) |
| Errores internos | Nunca exponen SQL, trazas ni secretos |

### 1.1 Sobre de respuesta exitosa

```json
{
  "ok": true,
  "datos": {}
}
```

En listados, `datos` es un arreglo. En creaciones y consultas individuales, `datos` es el recurso.

### 1.2 Sobre de error controlado

```json
{
  "ok": false,
  "error": "Mensaje comprensible para el usuario.",
  "codigo": "CODIGO_DE_NEGOCIO"
}
```

Los errores de validación Zod usan `detalles` con el árbol de issues:

```json
{
  "ok": false,
  "error": "Datos inválidos.",
  "detalles": {
    "properties": {
      "correo": {
        "errors": ["Ingresa un correo electrónico válido."]
      }
    }
  }
}
```

### 1.3 Autenticación

```bash
curl -X POST http://localhost:4321/api/rest/auth \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@motored360.local","password":"Admin1234"}'
```

Respuesta:

```json
{
  "ok": true,
  "token": "<jwt>",
  "tipo": "Bearer",
  "expiraEn": 3600,
  "usuario": {
    "id": "...",
    "name": "Administrador",
    "email": "admin@motored360.local",
    "rol": "administrador"
  }
}
```

En los ejemplos siguientes se asume:

```bash
TOKEN="<jwt-obtenido-en-el-login>"
```

## 2. Matriz de roles por endpoint

| Método | Endpoint | Roles permitidos |
| :--- | :--- | :--- |
| `GET` | `/api/rest/motocicletas` | `administrador`, `vendedor`, `tecnico` |
| `POST` | `/api/rest/motocicletas` | `administrador` |
| `GET` | `/api/rest/motocicletas/{id}` | `administrador`, `vendedor`, `tecnico` |
| `PUT` | `/api/rest/motocicletas/{id}` | `administrador` |
| `PATCH` | `/api/rest/motocicletas/{id}` | `administrador` |
| `DELETE` | `/api/rest/motocicletas/{id}` | `administrador` |
| `GET` | `/api/rest/clientes` | `administrador`, `vendedor` |
| `POST` | `/api/rest/clientes` | `administrador`, `vendedor` |
| `GET` | `/api/rest/clientes/{id}` | `administrador`, `vendedor` |
| `PUT` | `/api/rest/clientes/{id}` | `administrador`, `vendedor` |
| `PATCH` | `/api/rest/clientes/{id}` | `administrador`, `vendedor` |
| `DELETE` | `/api/rest/clientes/{id}` | `administrador`, `vendedor` |
| `GET` | `/api/rest/clientes/{id}/compras` | `administrador`, `vendedor` |

## 3. Inventario de motocicletas

Recurso: `/api/rest/motocicletas`

### 3.1 Modelo de motocicleta

| Campo | Tipo | Obligatorio al crear | Reglas |
| :--- | :--- | :---: | :--- |
| `id` | string | Generado por el servidor | UUID |
| `marca` | string | Sí | 1–80 caracteres |
| `modelo` | string | Sí | 1–120 caracteres |
| `cilindraje` | integer | Sí | Entero > 0 |
| `anio` | integer | Sí | 1900–2100 |
| `precio` | number | Sí | > 0 |
| `existencias` | integer | No (por defecto `0`) | ≥ 0 |
| `estado` | string | No (por defecto `disponible`) | `disponible`, `agotada`, `inactiva` |
| `creadoEn` | string | Generado por el servidor | ISO 8601 |
| `actualizadoEn` | string | Generado por el servidor | ISO 8601 |

### 3.2 Listar motocicletas

`GET /api/rest/motocicletas`

Filtros opcionales por query string:

| Parámetro | Tipo | Comportamiento |
| :--- | :--- | :--- |
| `marca` | string | Coincidencia parcial (`LIKE`) |
| `modelo` | string | Coincidencia parcial (`LIKE`) |
| `estado` | string | Coincidencia exacta |
| `anio` | integer | Coincidencia exacta |
| `cilindraje` | integer | Coincidencia exacta |
| `precioMin` | number | Precio ≥ valor |
| `precioMax` | number | Precio ≤ valor |
| `disponible` | `true` \| `false` | `true`: estado `disponible` y existencias > 0 |

```bash
curl "http://localhost:4321/api/rest/motocicletas?marca=yamaha&disponible=true&precioMax=30000000" \
  -H "Authorization: Bearer $TOKEN"
```

Respuesta `200`:

```json
{
  "ok": true,
  "datos": [
    {
      "id": "d3f1...",
      "marca": "Yamaha",
      "modelo": "MT-03",
      "cilindraje": 321,
      "anio": 2026,
      "precio": 28500000,
      "existencias": 4,
      "estado": "disponible",
      "creadoEn": "2026-12-05T15:30:00.000Z",
      "actualizadoEn": "2026-12-05T15:30:00.000Z"
    }
  ]
}
```

### 3.3 Consultar una motocicleta

`GET /api/rest/motocicletas/{id}`

- `200`: motocicleta encontrada.
- `404 MOTOCICLETA_NO_ENCONTRADA`: el identificador no existe.

### 3.4 Crear una motocicleta

`POST /api/rest/motocicletas` · rol `administrador`

```bash
curl -X POST http://localhost:4321/api/rest/motocicletas \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "marca": "Yamaha",
    "modelo": "MT-03",
    "cilindraje": 321,
    "anio": 2026,
    "precio": 28500000,
    "existencias": 4,
    "estado": "disponible"
  }'
```

Respuesta `201`:

```json
{
  "ok": true,
  "datos": {
    "id": "d3f1...",
    "marca": "Yamaha",
    "modelo": "MT-03",
    "cilindraje": 321,
    "anio": 2026,
    "precio": 28500000,
    "existencias": 4,
    "estado": "disponible",
    "creadoEn": "2026-12-05T15:30:00.000Z",
    "actualizadoEn": "2026-12-05T15:30:00.000Z"
  }
}
```

### 3.5 Reemplazar una motocicleta (`PUT`)

`PUT /api/rest/motocicletas/{id}` · rol `administrador`

Requiere el conjunto completo de campos mutables: `marca`, `modelo`, `cilindraje`, `anio`, `precio`, `existencias` y `estado`.

```bash
curl -X PUT http://localhost:4321/api/rest/motocicletas/d3f1... \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "marca": "Yamaha",
    "modelo": "MT-03 ABS",
    "cilindraje": 321,
    "anio": 2026,
    "precio": 29900000,
    "existencias": 3,
    "estado": "disponible"
  }'
```

### 3.6 Actualizar parcialmente una motocicleta (`PATCH`)

`PATCH /api/rest/motocicletas/{id}` · rol `administrador`

```bash
curl -X PATCH http://localhost:4321/api/rest/motocicletas/d3f1... \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"precio": 29500000, "existencias": 2}'
```

- `400`: cuerpo vacío o campos inválidos.
- `404 MOTOCICLETA_NO_ENCONTRADA`: el identificador no existe.

### 3.7 Eliminar una motocicleta

`DELETE /api/rest/motocicletas/{id}` · rol `administrador`

- `204`: eliminada correctamente (sin cuerpo).
- `404 MOTOCICLETA_NO_ENCONTRADA`: no existe.
- `409 MOTOCICLETA_EN_USO`: tiene ventas, citas o mantenimientos asociados.

```bash
curl -X DELETE http://localhost:4321/api/rest/motocicletas/d3f1... \
  -H "Authorization: Bearer $TOKEN"
```

> El descuento de stock es una operación de negocio (`descontarStock`) reutilizada por el módulo de ventas SOAP de la Fase 4; no se expone como endpoint REST independiente.

## 4. Gestión de clientes

Recurso: `/api/rest/clientes`

### 4.1 Modelo de cliente

| Campo | Tipo | Obligatorio al crear | Reglas |
| :--- | :--- | :---: | :--- |
| `id` | string | Generado por el servidor | UUID |
| `nombre` | string | Sí | 2–120 caracteres |
| `identificacion` | string | Sí | 5–30 caracteres, único |
| `correo` | string | Sí | Formato de correo (`z.email()`), se normaliza a minúsculas |
| `telefono` | string | Sí | 7–20 caracteres |
| `direccion` | string \| null | No | Máximo 200 caracteres |
| `creadoEn` | string | Generado por el servidor | ISO 8601 |
| `actualizadoEn` | string | Generado por el servidor | ISO 8601 |

### 4.2 Listar clientes

`GET /api/rest/clientes` · roles `administrador`, `vendedor`

```bash
curl http://localhost:4321/api/rest/clientes \
  -H "Authorization: Bearer $TOKEN"
```

Respuesta `200` con el arreglo de clientes en `datos`.

### 4.3 Consultar un cliente

`GET /api/rest/clientes/{id}`

- `200`: cliente encontrado.
- `404 CLIENTE_NO_ENCONTRADO`: el identificador no existe.

### 4.4 Crear un cliente

`POST /api/rest/clientes` · roles `administrador`, `vendedor`

```bash
curl -X POST http://localhost:4321/api/rest/clientes \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Ana Gómez",
    "identificacion": "1020304050",
    "correo": "ana.gomez@example.com",
    "telefono": "3001234567",
    "direccion": "Calle 10 # 20-30"
  }'
```

- `201`: cliente creado.
- `409 IDENTIFICACION_DUPLICADA`: ya existe un cliente con esa identificación.

### 4.5 Reemplazar un cliente (`PUT`)

`PUT /api/rest/clientes/{id}` · roles `administrador`, `vendedor`

Requiere `nombre`, `identificacion`, `correo`, `telefono` y `direccion` (esta última puede ser `null`).

```bash
curl -X PUT http://localhost:4321/api/rest/clientes/abc123... \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Ana María Gómez",
    "identificacion": "1020304050",
    "correo": "ana.gomez@example.com",
    "telefono": "3009876543",
    "direccion": null
  }'
```

### 4.6 Actualizar parcialmente un cliente (`PATCH`)

`PATCH /api/rest/clientes/{id}` · roles `administrador`, `vendedor`

```bash
curl -X PATCH http://localhost:4321/api/rest/clientes/abc123... \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"telefono": "3009876543", "direccion": "Carrera 45 # 12-34"}'
```

- `400`: cuerpo vacío o campos inválidos.
- `404 CLIENTE_NO_ENCONTRADO`: el identificador no existe.
- `409 IDENTIFICACION_DUPLICADA`: la nueva identificación ya pertenece a otro cliente.

### 4.7 Eliminar un cliente

`DELETE /api/rest/clientes/{id}` · roles `administrador`, `vendedor`

- `204`: eliminado correctamente (sin cuerpo).
- `404 CLIENTE_NO_ENCONTRADO`: no existe.
- `409 CLIENTE_EN_USO`: tiene ventas o citas asociadas.

### 4.8 Historial de compras de un cliente

`GET /api/rest/clientes/{id}/compras` · roles `administrador`, `vendedor`

Devuelve las ventas del cliente ordenadas de la más reciente a la más antigua, con el detalle de motocicletas adquiridas.

```bash
curl http://localhost:4321/api/rest/clientes/abc123.../compras \
  -H "Authorization: Bearer $TOKEN"
```

Respuesta `200`:

```json
{
  "ok": true,
  "datos": [
    {
      "id": "venta-001",
      "clienteId": "abc123...",
      "vendedorId": "user-001",
      "fecha": "2026-11-20T14:00:00.000Z",
      "estado": "confirmada",
      "total": 28500000,
      "creadoEn": "2026-11-20T14:00:00.000Z",
      "actualizadoEn": "2026-11-20T14:00:00.000Z",
      "detalles": [
        {
          "id": "detalle-001",
          "ventaId": "venta-001",
          "motocicletaId": "d3f1...",
          "cantidad": 1,
          "precioUnitario": 28500000,
          "subtotal": 28500000,
          "motocicleta": {
            "id": "d3f1...",
            "marca": "Yamaha",
            "modelo": "MT-03",
            "cilindraje": 321,
            "anio": 2026,
            "precio": 28500000,
            "existencias": 4,
            "estado": "disponible",
            "creadoEn": "2026-12-05T15:30:00.000Z",
            "actualizadoEn": "2026-12-05T15:30:00.000Z"
          }
        }
      ]
    }
  ]
}
```

- `404 CLIENTE_NO_ENCONTRADO`: el identificador no existe.
- Si el cliente existe pero no tiene compras, `datos` es `[]`.

## 5. Códigos HTTP

| Código | Uso en la API |
| :--- | :--- |
| `200 OK` | Consulta o actualización exitosa. |
| `201 Created` | Recurso creado. |
| `204 No Content` | Recurso eliminado. |
| `400 Bad Request` | Error de validación Zod o identificador inválido. |
| `401 Unauthorized` | Falta token, token inválido o cuenta sin rol válido. |
| `403 Forbidden` | Rol autenticado sin permiso para la operación. |
| `404 Not Found` | Motocicleta o cliente inexistente. |
| `409 Conflict` | Conflicto de negocio: identificación duplicada, recurso en uso, stock insuficiente o conflicto de inventario. |
| `500 Internal Server Error` | Error controlado sin detalles internos. |

## 6. Códigos de negocio (`codigo`)

| Código | Significado |
| :--- | :--- |
| `NO_AUTENTICADO` | No se envió sesión ni JWT válido. |
| `SIN_PERMISO` | El rol no tiene permitida la operación. |
| `ID_INVALIDO` | Falta el identificador en la ruta. |
| `MOTOCICLETA_NO_ENCONTRADA` | La motocicleta no existe. |
| `MOTOCICLETA_EN_USO` | La motocicleta tiene ventas, citas o mantenimientos. |
| `MOTOCICLETA_NO_DISPONIBLE` | Se intentó descontar stock de una moto no disponible. |
| `STOCK_INSUFICIENTE` | No hay existencias para la cantidad solicitada. |
| `STOCK_CONFLICTO` | El inventario cambió durante la operación. |
| `CANTIDAD_INVALIDA` | Cantidad de descuento no entera o ≤ 0. |
| `CLIENTE_NO_ENCONTRADO` | El cliente no existe. |
| `CLIENTE_EN_USO` | El cliente tiene ventas o citas asociadas. |
| `IDENTIFICACION_DUPLICADA` | Ya existe un cliente con esa identificación. |
