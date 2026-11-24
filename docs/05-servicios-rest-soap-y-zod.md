# 05. Servicios Web REST, SOAP, WSDL y Zod v4

MOTORED 360 exige implementar y comparar **ambas arquitecturas de servicios web**: **REST (JSON)** y **SOAP (XML + WSDL)**, además de integrar varios servicios en un flujo empresarial.

---

## 1. Validación de entradas con Zod v4

Este proyecto usa **Zod v4** (`zod ^4.6.7`). Ten en cuenta las APIs modernas (algunas de Zod v3 están deprecadas):

```typescript
import { z } from 'zod';

export const crearClienteSchema = z.object({
  nombre: z.string().min(2, { error: 'El nombre debe tener al menos 2 caracteres' }),
  identificacion: z.string().min(5, { error: 'La identificación es obligatoria' }),
  correo: z.email({ error: 'El correo electrónico no es válido' }),
  telefono: z.string().min(7, { error: 'Teléfono no válido' }),
});
```

Cuando la validación falle, usa `z.treeifyError(resultado.error)` o `resultado.error.issues` (no uses `.flatten()` ni `.format()`).

---

## 2. Cómo crear un endpoint API REST (`src/pages/api/rest/`)

En Astro, un archivo `.ts` dentro de `src/pages/api/` exporta funciones con el nombre del método HTTP (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`):

```typescript
// Ejemplo: src/pages/api/rest/motocicletas/index.ts
import type { APIRoute } from 'astro';
import { z } from 'zod';

const crearMotoSchema = z.object({
  marca: z.string().min(1, { error: 'La marca es obligatoria' }),
  modelo: z.string().min(1, { error: 'El modelo es obligatorio' }),
  cilindraje: z.number().int().positive({ error: 'Cilindraje inválido' }),
  anio: z.number().int().min(1990),
  precio: z.number().positive(),
  existencias: z.number().int().min(0),
});

export const GET: APIRoute = async () => {
  // Aquí llamarías a tu servicio en src/lib/services/inventario.ts
  return Response.json({ ok: true, data: [] }, { status: 200 });
};

export const POST: APIRoute = async ({ request }) => {
  const body = await request.json().catch(() => null);
  const parsed = crearMotoSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { ok: false, error: 'Datos inválidos', detalles: z.treeifyError(parsed.error) },
      { status: 400 }
    );
  }

  // Llamar al servicio de negocio para insertar en D1
  return Response.json({ ok: true, data: parsed.data }, { status: 201 });
};
```

### Códigos HTTP recomendados en REST
- `200 OK`: consulta o actualización exitosa.
- `201 Created`: recurso creado correctamente.
- `400 Bad Request`: error de validación (Zod).
- `401 Unauthorized`: falta token/sesión o es inválido.
- `403 Forbidden`: autenticado, pero su rol no tiene permiso.
- `404 Not Found`: motocicleta, cliente o recurso inexistente.
- `409 Conflict`: conflicto de negocio (ej. sin stock suficiente).
- `500 Internal Server Error`: error controlado (sin exponer trazas SQL).

---

## 3. Cómo implementar un Servicio SOAP (`src/pages/api/soap/`)

Un servicio SOAP funciona sobre HTTP intercambiando mensajes **XML** estructurados dentro de un sobre (`soap:Envelope`) y exponiendo su contrato **WSDL** (normalmente al hacer `GET /api/soap/ventas?wsdl`).

### Convención en MOTORED 360
- `GET /api/soap/ventas?wsdl` → Devuelve el documento XML del contrato WSDL (`Content-Type: application/xml; charset=utf-8`).
- `POST /api/soap/ventas` → Recibe un XML SOAP (`text/xml` o `application/soap+xml`), lee la operación del `<soap:Body>`, ejecuta el servicio de negocio en `src/lib/services/` y responde con un `<soap:Envelope>` (o un `<soap:Fault>` si ocurre un error controlado).

Ejemplo de respuesta SOAP:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:m="http://motored360.local/soap/ventas">
  <soap:Body>
    <m:RegistrarVentaResponse>
      <m:ventaId>VNT-001</m:ventaId>
      <m:estado>CONFIRMADA</m:estado>
      <m:total>12500000</m:total>
    </m:RegistrarVentaResponse>
  </soap:Body>
</soap:Envelope>
```

> **Organización:** Coloca las utilidades de generación/lectura de XML y las plantillas WSDL en `src/lib/soap/` y guarda una copia documentada del WSDL y ejemplos XML en `entregables/05_API_SOAP/`.

---

## 4. Patrones de integración (`src/lib/integration/`)

El sílabo exige aplicar al menos **dos patrones de integración** y demostrar **orquestación**:

- **Fachada (`fachada.ts`)**: expone una interfaz unificada para consultar/operar sobre inventario, clientes y ventas sin que el cliente deba conocer cada servicio interno.
- **Adaptador (`adaptador.ts`)**: traduce respuestas XML SOAP al formato JSON esperado por un cliente REST (o viceversa).
- **Orquestación (`orquestador-venta.ts`)**: coordina el flujo completo de negocio:
  1. Verificar cliente (Servicio Clientes).
  2. Validar existencia y stock de motocicleta (Servicio Inventario).
  3. Registrar la venta (Servicio Ventas).
  4. Descontar stock (Servicio Inventario).
  5. Crear cita inicial de alistamiento/mantenimiento (Servicio Mantenimiento).
  6. Si un paso falla, devolver error controlado y evitar inconsistencias.

---

## 5. Regla de interoperabilidad (`entregables/06_APLICACION_CLIENTE/`)

El proyecto exige que **al menos una aplicación cliente esté escrita en un lenguaje diferente** al de los servicios (nuestros servicios están en TypeScript).

- Recomendación: crear un cliente CLI o web ligero en **Python** (usando `requests` o `httpx` + `xml.etree.ElementTree` / `zeep`) dentro de `entregables/06_APLICACION_CLIENTE/codigo_fuente/` que:
  1. Se autentique contra la API de seguridad.
  2. Consuma el API **REST** (listar/crear motocicletas y clientes).
  3. Consuma el servicio **SOAP** (registrar una venta o cita de mantenimiento enviando XML).
