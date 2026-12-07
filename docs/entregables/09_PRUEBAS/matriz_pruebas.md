# Matriz de pruebas — Fase 8

Fecha de generación: 2026-12-07

Resultados automatizados tomados de la salida real de `pnpm test` (Vitest + SQLite temporal). Los casos Postman están definidos y listos para ejecución manual; no se ejecutó el servidor en esta fase y no se incluyen capturas de pantalla.

## Resumen

| Categoría | Casos | Estado |
| :--- | ---: | :--- |
| Dominio (tests/dominio) | 55 | PASS |
| SOAP automatizado (tests/soap) | 8 | PASS |
| Seguridad automatizada (tests/seguridad) | 22 | PASS |
| Estructura de colección (tests/postman) | 8 | PASS |
| Postman REST | 40 | Definido (manual) |
| Postman SOAP | 21 | Definido (manual) |
| Postman Seguridad | 10 | Definido (manual) |
| **Total** | **164** | — |

## Dominio

| ID | Tipo | Origen | Grupo / Petición | Caso | Método | URL | Estado esperado | Código esperado | Resultado | Evidencia |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| DOM-001 | Automatizada | tests/dominio/clientes.test.ts | servicio de clientes | crea un cliente y normaliza el correo a minúsculas |  |  |  |  | PASS | pnpm test · tests/dominio/clientes.test.ts |
| DOM-002 | Automatizada | tests/dominio/clientes.test.ts | servicio de clientes | rechaza una identificación duplicada al crear |  |  |  |  | PASS | pnpm test · tests/dominio/clientes.test.ts |
| DOM-003 | Automatizada | tests/dominio/clientes.test.ts | servicio de clientes | actualiza campos parciales sin alterar el resto |  |  |  |  | PASS | pnpm test · tests/dominio/clientes.test.ts |
| DOM-004 | Automatizada | tests/dominio/clientes.test.ts | servicio de clientes | responde 404 al actualizar un cliente inexistente |  |  |  |  | PASS | pnpm test · tests/dominio/clientes.test.ts |
| DOM-005 | Automatizada | tests/dominio/clientes.test.ts | servicio de clientes | rechaza cambiar la identificación a la de otro cliente |  |  |  |  | PASS | pnpm test · tests/dominio/clientes.test.ts |
| DOM-006 | Automatizada | tests/dominio/clientes.test.ts | servicio de clientes | elimina un cliente sin relaciones |  |  |  |  | PASS | pnpm test · tests/dominio/clientes.test.ts |
| DOM-007 | Automatizada | tests/dominio/clientes.test.ts | servicio de clientes | no elimina un cliente con citas asociadas |  |  |  |  | PASS | pnpm test · tests/dominio/clientes.test.ts |
| DOM-008 | Automatizada | tests/dominio/clientes.test.ts | servicio de clientes | no elimina un cliente con ventas asociadas |  |  |  |  | PASS | pnpm test · tests/dominio/clientes.test.ts |
| DOM-009 | Automatizada | tests/dominio/clientes.test.ts | servicio de clientes | responde 404 al eliminar un cliente inexistente |  |  |  |  | PASS | pnpm test · tests/dominio/clientes.test.ts |
| DOM-010 | Automatizada | tests/dominio/clientes.test.ts | servicio de clientes | lista los clientes ordenados por nombre |  |  |  |  | PASS | pnpm test · tests/dominio/clientes.test.ts |
| DOM-011 | Automatizada | tests/dominio/clientes.test.ts | servicio de clientes | lista las compras de un cliente |  |  |  |  | PASS | pnpm test · tests/dominio/clientes.test.ts |
| DOM-012 | Automatizada | tests/dominio/clientes.test.ts | servicio de clientes | responde 404 al listar compras de un cliente inexistente |  |  |  |  | PASS | pnpm test · tests/dominio/clientes.test.ts |
| DOM-013 | Automatizada | tests/dominio/inventario.test.ts | servicio de inventario | crea una motocicleta con existencias y estado por defecto |  |  |  |  | PASS | pnpm test · tests/dominio/inventario.test.ts |
| DOM-014 | Automatizada | tests/dominio/inventario.test.ts | servicio de inventario | actualiza campos parciales sin alterar el resto |  |  |  |  | PASS | pnpm test · tests/dominio/inventario.test.ts |
| DOM-015 | Automatizada | tests/dominio/inventario.test.ts | servicio de inventario | responde 404 al actualizar una motocicleta inexistente |  |  |  |  | PASS | pnpm test · tests/dominio/inventario.test.ts |
| DOM-016 | Automatizada | tests/dominio/inventario.test.ts | servicio de inventario | descuenta existencias sin agotar la motocicleta |  |  |  |  | PASS | pnpm test · tests/dominio/inventario.test.ts |
| DOM-017 | Automatizada | tests/dominio/inventario.test.ts | servicio de inventario | marca la motocicleta como agotada al llegar a cero |  |  |  |  | PASS | pnpm test · tests/dominio/inventario.test.ts |
| DOM-018 | Automatizada | tests/dominio/inventario.test.ts | servicio de inventario | rechaza cantidades no válidas |  |  |  |  | PASS | pnpm test · tests/dominio/inventario.test.ts |
| DOM-019 | Automatizada | tests/dominio/inventario.test.ts | servicio de inventario | rechaza stock insuficiente |  |  |  |  | PASS | pnpm test · tests/dominio/inventario.test.ts |
| DOM-020 | Automatizada | tests/dominio/inventario.test.ts | servicio de inventario | rechaza motocicletas no disponibles |  |  |  |  | PASS | pnpm test · tests/dominio/inventario.test.ts |
| DOM-021 | Automatizada | tests/dominio/inventario.test.ts | servicio de inventario | responde 404 al descontar stock de una motocicleta inexistente |  |  |  |  | PASS | pnpm test · tests/dominio/inventario.test.ts |
| DOM-022 | Automatizada | tests/dominio/inventario.test.ts | servicio de inventario | elimina una motocicleta sin relaciones |  |  |  |  | PASS | pnpm test · tests/dominio/inventario.test.ts |
| DOM-023 | Automatizada | tests/dominio/inventario.test.ts | servicio de inventario | no elimina una motocicleta con citas asociadas |  |  |  |  | PASS | pnpm test · tests/dominio/inventario.test.ts |
| DOM-024 | Automatizada | tests/dominio/inventario.test.ts | servicio de inventario | responde 404 al eliminar una motocicleta inexistente |  |  |  |  | PASS | pnpm test · tests/dominio/inventario.test.ts |
| DOM-025 | Automatizada | tests/dominio/inventario.test.ts | servicio de inventario | filtra por marca, estado y disponibilidad |  |  |  |  | PASS | pnpm test · tests/dominio/inventario.test.ts |
| DOM-026 | Automatizada | tests/dominio/inventario.test.ts | servicio de inventario | trata los comodines de SQL como texto literal en los filtros |  |  |  |  | PASS | pnpm test · tests/dominio/inventario.test.ts |
| DOM-027 | Automatizada | tests/dominio/mantenimiento.test.ts | servicio de mantenimiento | agenda una cita para un cliente y una motocicleta existentes |  |  |  |  | PASS | pnpm test · tests/dominio/mantenimiento.test.ts |
| DOM-028 | Automatizada | tests/dominio/mantenimiento.test.ts | servicio de mantenimiento | responde 404 al agendar para un cliente inexistente |  |  |  |  | PASS | pnpm test · tests/dominio/mantenimiento.test.ts |
| DOM-029 | Automatizada | tests/dominio/mantenimiento.test.ts | servicio de mantenimiento | responde 404 al agendar para una motocicleta inexistente |  |  |  |  | PASS | pnpm test · tests/dominio/mantenimiento.test.ts |
| DOM-030 | Automatizada | tests/dominio/mantenimiento.test.ts | servicio de mantenimiento | registra un servicio sin cita asociada |  |  |  |  | PASS | pnpm test · tests/dominio/mantenimiento.test.ts |
| DOM-031 | Automatizada | tests/dominio/mantenimiento.test.ts | servicio de mantenimiento | registra un servicio asociado a una cita programada |  |  |  |  | PASS | pnpm test · tests/dominio/mantenimiento.test.ts |
| DOM-032 | Automatizada | tests/dominio/mantenimiento.test.ts | servicio de mantenimiento | responde 404 cuando la cita indicada no existe |  |  |  |  | PASS | pnpm test · tests/dominio/mantenimiento.test.ts |
| DOM-033 | Automatizada | tests/dominio/mantenimiento.test.ts | servicio de mantenimiento | rechaza registrar un servicio sobre una cita cancelada |  |  |  |  | PASS | pnpm test · tests/dominio/mantenimiento.test.ts |
| DOM-034 | Automatizada | tests/dominio/mantenimiento.test.ts | servicio de mantenimiento | rechaza registrar un servicio con una cita de otra motocicleta |  |  |  |  | PASS | pnpm test · tests/dominio/mantenimiento.test.ts |
| DOM-035 | Automatizada | tests/dominio/mantenimiento.test.ts | servicio de mantenimiento | actualiza el estado de una cita programada |  |  |  |  | PASS | pnpm test · tests/dominio/mantenimiento.test.ts |
| DOM-036 | Automatizada | tests/dominio/mantenimiento.test.ts | servicio de mantenimiento | rechaza actualizar una cita al mismo estado |  |  |  |  | PASS | pnpm test · tests/dominio/mantenimiento.test.ts |
| DOM-037 | Automatizada | tests/dominio/mantenimiento.test.ts | servicio de mantenimiento | rechaza cambiar el estado de una cita finalizada |  |  |  |  | PASS | pnpm test · tests/dominio/mantenimiento.test.ts |
| DOM-038 | Automatizada | tests/dominio/mantenimiento.test.ts | servicio de mantenimiento | responde 404 al actualizar una cita inexistente |  |  |  |  | PASS | pnpm test · tests/dominio/mantenimiento.test.ts |
| DOM-039 | Automatizada | tests/dominio/mantenimiento.test.ts | servicio de mantenimiento | actualiza el estado de un mantenimiento |  |  |  |  | PASS | pnpm test · tests/dominio/mantenimiento.test.ts |
| DOM-040 | Automatizada | tests/dominio/mantenimiento.test.ts | servicio de mantenimiento | responde 404 al actualizar un mantenimiento inexistente |  |  |  |  | PASS | pnpm test · tests/dominio/mantenimiento.test.ts |
| DOM-041 | Automatizada | tests/dominio/mantenimiento.test.ts | servicio de mantenimiento | consulta el historial de un cliente y permite filtrar por motocicleta |  |  |  |  | PASS | pnpm test · tests/dominio/mantenimiento.test.ts |
| DOM-042 | Automatizada | tests/dominio/mantenimiento.test.ts | servicio de mantenimiento | responde 404 al consultar el historial de un cliente inexistente |  |  |  |  | PASS | pnpm test · tests/dominio/mantenimiento.test.ts |
| DOM-043 | Automatizada | tests/dominio/ventas.test.ts | servicio de ventas | registra una venta, calcula el total y descuenta el stock |  |  |  |  | PASS | pnpm test · tests/dominio/ventas.test.ts |
| DOM-044 | Automatizada | tests/dominio/ventas.test.ts | servicio de ventas | rechaza una venta sin detalle |  |  |  |  | PASS | pnpm test · tests/dominio/ventas.test.ts |
| DOM-045 | Automatizada | tests/dominio/ventas.test.ts | servicio de ventas | rechaza motocicletas repetidas en el detalle |  |  |  |  | PASS | pnpm test · tests/dominio/ventas.test.ts |
| DOM-046 | Automatizada | tests/dominio/ventas.test.ts | servicio de ventas | responde 404 cuando el cliente no existe |  |  |  |  | PASS | pnpm test · tests/dominio/ventas.test.ts |
| DOM-047 | Automatizada | tests/dominio/ventas.test.ts | servicio de ventas | responde 404 cuando la motocicleta no existe |  |  |  |  | PASS | pnpm test · tests/dominio/ventas.test.ts |
| DOM-048 | Automatizada | tests/dominio/ventas.test.ts | servicio de ventas | rechaza motocicletas que no están disponibles |  |  |  |  | PASS | pnpm test · tests/dominio/ventas.test.ts |
| DOM-049 | Automatizada | tests/dominio/ventas.test.ts | servicio de ventas | rechaza cantidades superiores al stock |  |  |  |  | PASS | pnpm test · tests/dominio/ventas.test.ts |
| DOM-050 | Automatizada | tests/dominio/ventas.test.ts | servicio de ventas | anula una venta y repone el inventario |  |  |  |  | PASS | pnpm test · tests/dominio/ventas.test.ts |
| DOM-051 | Automatizada | tests/dominio/ventas.test.ts | servicio de ventas | reactiva una motocicleta agotada al anular la venta |  |  |  |  | PASS | pnpm test · tests/dominio/ventas.test.ts |
| DOM-052 | Automatizada | tests/dominio/ventas.test.ts | servicio de ventas | rechaza anular una venta que no está confirmada |  |  |  |  | PASS | pnpm test · tests/dominio/ventas.test.ts |
| DOM-053 | Automatizada | tests/dominio/ventas.test.ts | servicio de ventas | responde 404 al consultar una venta inexistente |  |  |  |  | PASS | pnpm test · tests/dominio/ventas.test.ts |
| DOM-054 | Automatizada | tests/dominio/ventas.test.ts | servicio de ventas | lista las ventas de un cliente con su número de ítems |  |  |  |  | PASS | pnpm test · tests/dominio/ventas.test.ts |
| DOM-055 | Automatizada | tests/dominio/ventas.test.ts | servicio de ventas | responde 404 al listar ventas de un cliente inexistente |  |  |  |  | PASS | pnpm test · tests/dominio/ventas.test.ts |

## SOAP

| ID | Tipo | Origen | Grupo / Petición | Caso | Método | URL | Estado esperado | Código esperado | Resultado | Evidencia |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| SOAP-A-001 | Automatizada | tests/soap/adaptador.test.ts | adaptador XML ↔ tipado ↔ JSON | hace round-trip de una venta entre XML y el modelo tipado |  |  |  |  | PASS | pnpm test · tests/soap/adaptador.test.ts |
| SOAP-A-002 | Automatizada | tests/soap/adaptador.test.ts | adaptador XML ↔ tipado ↔ JSON | rechaza parámetros de venta inválidos |  |  |  |  | PASS | pnpm test · tests/soap/adaptador.test.ts |
| SOAP-A-003 | Automatizada | tests/soap/respuestas.test.ts | respuestas SOAP | envuelve una respuesta exitosa en un sobre SOAP |  |  |  |  | PASS | pnpm test · tests/soap/respuestas.test.ts |
| SOAP-A-004 | Automatizada | tests/soap/respuestas.test.ts | respuestas SOAP | convierte un error de autenticación en un Fault de cliente |  |  |  |  | PASS | pnpm test · tests/soap/respuestas.test.ts |
| SOAP-A-005 | Automatizada | tests/soap/respuestas.test.ts | respuestas SOAP | conserva el código de un conflicto de dominio |  |  |  |  | PASS | pnpm test · tests/soap/respuestas.test.ts |
| SOAP-A-006 | Automatizada | tests/soap/respuestas.test.ts | respuestas SOAP | convierte un error de Zod en SOAP_DATOS_INVALIDOS |  |  |  |  | PASS | pnpm test · tests/soap/respuestas.test.ts |
| SOAP-A-007 | Automatizada | tests/soap/respuestas.test.ts | respuestas SOAP | oculta los detalles de un error inesperado |  |  |  |  | PASS | pnpm test · tests/soap/respuestas.test.ts |
| SOAP-A-008 | Automatizada | tests/soap/respuestas.test.ts | respuestas SOAP | rechaza operaciones de venta no soportadas |  |  |  |  | PASS | pnpm test · tests/soap/respuestas.test.ts |
| SOAP-P-001 | Postman | SOAP · Ventas | WSDL de ventas | WSDL de ventas | GET | {{baseUrl}}/api/soap/ventas?wsdl | 200 |  | Definido (manual) | coleccion_postman.json · SOAP · Ventas |
| SOAP-P-002 | Postman | SOAP · Ventas | RegistrarVenta exitosa | RegistrarVenta exitosa | POST | {{baseUrl}}/api/soap/ventas | 200 |  | Definido (manual) | coleccion_postman.json · SOAP · Ventas |
| SOAP-P-003 | Postman | SOAP · Ventas | RegistrarVenta sin stock | RegistrarVenta sin stock | POST | {{baseUrl}}/api/soap/ventas | 500 | MOTOCICLETA_NO_DISPONIBLE | Definido (manual) | coleccion_postman.json · SOAP · Ventas |
| SOAP-P-004 | Postman | SOAP · Ventas | ConsultarVenta | ConsultarVenta | POST | {{baseUrl}}/api/soap/ventas | 200 |  | Definido (manual) | coleccion_postman.json · SOAP · Ventas |
| SOAP-P-005 | Postman | SOAP · Ventas | ListarVentasPorCliente | ListarVentasPorCliente | POST | {{baseUrl}}/api/soap/ventas | 200 |  | Definido (manual) | coleccion_postman.json · SOAP · Ventas |
| SOAP-P-006 | Postman | SOAP · Ventas | AnularVenta exitosa | AnularVenta exitosa | POST | {{baseUrl}}/api/soap/ventas | 200 |  | Definido (manual) | coleccion_postman.json · SOAP · Ventas |
| SOAP-P-007 | Postman | SOAP · Ventas | AnularVenta no anulable | AnularVenta no anulable | POST | {{baseUrl}}/api/soap/ventas | 500 | VENTA_NO_ANULABLE | Definido (manual) | coleccion_postman.json · SOAP · Ventas |
| SOAP-P-008 | Postman | SOAP · Ventas | Operación SOAP inexistente | Operación SOAP inexistente | POST | {{baseUrl}}/api/soap/ventas | 500 | OPERACION_NO_SOPORTADA | Definido (manual) | coleccion_postman.json · SOAP · Ventas |
| SOAP-P-009 | Postman | SOAP · Ventas | XML mal formado | XML mal formado | POST | {{baseUrl}}/api/soap/ventas | 500 | SOAP_XML_INVALIDO | Definido (manual) | coleccion_postman.json · SOAP · Ventas |
| SOAP-P-010 | Postman | SOAP · Ventas | Content-Type no XML | Content-Type no XML | POST | {{baseUrl}}/api/soap/ventas | 500 | SOAP_CONTENT_TYPE_INVALIDO | Definido (manual) | coleccion_postman.json · SOAP · Ventas |
| SOAP-P-011 | Postman | SOAP · Ventas | SOAP sin token | SOAP sin token | POST | {{baseUrl}}/api/soap/ventas | 500 | NO_AUTENTICADO | Definido (manual) | coleccion_postman.json · SOAP · Ventas |
| SOAP-P-012 | Postman | SOAP · Ventas | SOAP con rol técnico | SOAP con rol técnico | POST | {{baseUrl}}/api/soap/ventas | 500 | SIN_PERMISO | Definido (manual) | coleccion_postman.json · SOAP · Ventas |
| SOAP-P-013 | Postman | SOAP · Mantenimiento | WSDL de mantenimiento | WSDL de mantenimiento | GET | {{baseUrl}}/api/soap/mantenimiento?wsdl | 200 |  | Definido (manual) | coleccion_postman.json · SOAP · Mantenimiento |
| SOAP-P-014 | Postman | SOAP · Mantenimiento | AgendarCita exitosa | AgendarCita exitosa | POST | {{baseUrl}}/api/soap/mantenimiento | 200 |  | Definido (manual) | coleccion_postman.json · SOAP · Mantenimiento |
| SOAP-P-015 | Postman | SOAP · Mantenimiento | RegistrarServicio exitoso | RegistrarServicio exitoso | POST | {{baseUrl}}/api/soap/mantenimiento | 200 |  | Definido (manual) | coleccion_postman.json · SOAP · Mantenimiento |
| SOAP-P-016 | Postman | SOAP · Mantenimiento | RegistrarServicio con cita incompatible | RegistrarServicio con cita incompatible | POST | {{baseUrl}}/api/soap/mantenimiento | 500 | CITA_INCOMPATIBLE | Definido (manual) | coleccion_postman.json · SOAP · Mantenimiento |
| SOAP-P-017 | Postman | SOAP · Mantenimiento | ActualizarEstado de la cita | ActualizarEstado de la cita | POST | {{baseUrl}}/api/soap/mantenimiento | 200 |  | Definido (manual) | coleccion_postman.json · SOAP · Mantenimiento |
| SOAP-P-018 | Postman | SOAP · Mantenimiento | ConsultarHistorial | ConsultarHistorial | POST | {{baseUrl}}/api/soap/mantenimiento | 200 |  | Definido (manual) | coleccion_postman.json · SOAP · Mantenimiento |
| SOAP-P-019 | Postman | SOAP · Mantenimiento | AgendarCita con cliente inexistente | AgendarCita con cliente inexistente | POST | {{baseUrl}}/api/soap/mantenimiento | 500 | CLIENTE_NO_ENCONTRADO | Definido (manual) | coleccion_postman.json · SOAP · Mantenimiento |
| SOAP-P-020 | Postman | SOAP · Mantenimiento | SOAP mantenimiento sin token | SOAP mantenimiento sin token | POST | {{baseUrl}}/api/soap/mantenimiento | 500 | NO_AUTENTICADO | Definido (manual) | coleccion_postman.json · SOAP · Mantenimiento |
| SOAP-P-021 | Postman | SOAP · Mantenimiento | SOAP mantenimiento con rol vendedor | SOAP mantenimiento con rol vendedor | POST | {{baseUrl}}/api/soap/mantenimiento | 500 | SIN_PERMISO | Definido (manual) | coleccion_postman.json · SOAP · Mantenimiento |

## Seguridad

| ID | Tipo | Origen | Grupo / Petición | Caso | Método | URL | Estado esperado | Código esperado | Resultado | Evidencia |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| SEG-A-001 | Automatizada | tests/seguridad/entradas.test.ts | entradas SOAP y datos maliciosos | lee un sobre SOAP válido y extrae la operación |  |  |  |  | PASS | pnpm test · tests/seguridad/entradas.test.ts |
| SEG-A-002 | Automatizada | tests/seguridad/entradas.test.ts | entradas SOAP y datos maliciosos | rechaza declaraciones DOCTYPE (XXE) |  |  |  |  | PASS | pnpm test · tests/seguridad/entradas.test.ts |
| SEG-A-003 | Automatizada | tests/seguridad/entradas.test.ts | entradas SOAP y datos maliciosos | rechaza declaraciones ENTITY |  |  |  |  | PASS | pnpm test · tests/seguridad/entradas.test.ts |
| SEG-A-004 | Automatizada | tests/seguridad/entradas.test.ts | entradas SOAP y datos maliciosos | rechaza XML mal formado |  |  |  |  | PASS | pnpm test · tests/seguridad/entradas.test.ts |
| SEG-A-005 | Automatizada | tests/seguridad/entradas.test.ts | entradas SOAP y datos maliciosos | rechaza un sobre sin Body |  |  |  |  | PASS | pnpm test · tests/seguridad/entradas.test.ts |
| SEG-A-006 | Automatizada | tests/seguridad/entradas.test.ts | entradas SOAP y datos maliciosos | rechaza un Body con más de una operación |  |  |  |  | PASS | pnpm test · tests/seguridad/entradas.test.ts |
| SEG-A-007 | Automatizada | tests/seguridad/entradas.test.ts | entradas SOAP y datos maliciosos | rechaza un cuerpo vacío |  |  |  |  | PASS | pnpm test · tests/seguridad/entradas.test.ts |
| SEG-A-008 | Automatizada | tests/seguridad/entradas.test.ts | entradas SOAP y datos maliciosos | rechaza un content-type que no es XML |  |  |  |  | PASS | pnpm test · tests/seguridad/entradas.test.ts |
| SEG-A-009 | Automatizada | tests/seguridad/entradas.test.ts | entradas SOAP y datos maliciosos | rechaza cuerpos que superan el límite permitido |  |  |  |  | PASS | pnpm test · tests/seguridad/entradas.test.ts |
| SEG-A-010 | Automatizada | tests/seguridad/entradas.test.ts | entradas SOAP y datos maliciosos | escapa los caracteres reservados de XML |  |  |  |  | PASS | pnpm test · tests/seguridad/entradas.test.ts |
| SEG-A-011 | Automatizada | tests/seguridad/entradas.test.ts | entradas SOAP y datos maliciosos | almacena una carga de inyección SQL como texto literal |  |  |  |  | PASS | pnpm test · tests/seguridad/entradas.test.ts |
| SEG-A-012 | Automatizada | tests/seguridad/rbac.test.ts | control de acceso basado en roles | mantiene la matriz de permisos por rol |  |  |  |  | PASS | pnpm test · tests/seguridad/rbac.test.ts |
| SEG-A-013 | Automatizada | tests/seguridad/rbac.test.ts | control de acceso basado en roles | responde 401 cuando no hay usuario autenticado |  |  |  |  | PASS | pnpm test · tests/seguridad/rbac.test.ts |
| SEG-A-014 | Automatizada | tests/seguridad/rbac.test.ts | control de acceso basado en roles | devuelve el usuario autenticado cuando existe |  |  |  |  | PASS | pnpm test · tests/seguridad/rbac.test.ts |
| SEG-A-015 | Automatizada | tests/seguridad/rbac.test.ts | control de acceso basado en roles | responde 403 cuando el rol no está autorizado |  |  |  |  | PASS | pnpm test · tests/seguridad/rbac.test.ts |
| SEG-A-016 | Automatizada | tests/seguridad/rbac.test.ts | control de acceso basado en roles | permite el acceso cuando el rol está autorizado |  |  |  |  | PASS | pnpm test · tests/seguridad/rbac.test.ts |
| SEG-A-017 | Automatizada | tests/seguridad/rbac.test.ts | control de acceso basado en roles | exige token Bearer en los servicios SOAP |  |  |  |  | PASS | pnpm test · tests/seguridad/rbac.test.ts |
| SEG-A-018 | Automatizada | tests/seguridad/rbac.test.ts | control de acceso basado en roles | exige un usuario resuelto aunque exista el token |  |  |  |  | PASS | pnpm test · tests/seguridad/rbac.test.ts |
| SEG-A-019 | Automatizada | tests/seguridad/rbac.test.ts | control de acceso basado en roles | rechaza en SOAP un rol sin permiso |  |  |  |  | PASS | pnpm test · tests/seguridad/rbac.test.ts |
| SEG-A-020 | Automatizada | tests/seguridad/rbac.test.ts | control de acceso basado en roles | permite en SOAP un rol autorizado |  |  |  |  | PASS | pnpm test · tests/seguridad/rbac.test.ts |
| SEG-A-021 | Automatizada | tests/seguridad/rbac.test.ts | control de acceso basado en roles | valida y construye el usuario de sesión |  |  |  |  | PASS | pnpm test · tests/seguridad/rbac.test.ts |
| SEG-A-022 | Automatizada | tests/seguridad/rbac.test.ts | control de acceso basado en roles | mapea los errores HTTP a respuestas REST controladas |  |  |  |  | PASS | pnpm test · tests/seguridad/rbac.test.ts |
| SEG-P-001 | Postman | Seguridad | REST sin token | REST sin token | GET | {{baseUrl}}/api/rest/usuarios | 401 | NO_AUTENTICADO | Definido (manual) | coleccion_postman.json · Seguridad |
| SEG-P-002 | Postman | Seguridad | REST con rol incorrecto | REST con rol incorrecto | GET | {{baseUrl}}/api/rest/usuarios | 403 | SIN_PERMISO | Definido (manual) | coleccion_postman.json · Seguridad |
| SEG-P-003 | Postman | Seguridad | REST con token inválido | REST con token inválido | GET | {{baseUrl}}/api/rest/motocicletas | 401 | NO_AUTENTICADO | Definido (manual) | coleccion_postman.json · Seguridad |
| SEG-P-004 | Postman | Seguridad | REST con Origin ajeno | REST con Origin ajeno | POST | {{baseUrl}}/api/rest/clientes | 403 | ORIGEN_NO_PERMITIDO | Definido (manual) | coleccion_postman.json · Seguridad |
| SEG-P-005 | Postman | Seguridad | REST con identificación duplicada | REST con identificación duplicada | POST | {{baseUrl}}/api/rest/clientes | 409 | IDENTIFICACION_DUPLICADA | Definido (manual) | coleccion_postman.json · Seguridad |
| SEG-P-006 | Postman | Seguridad | REST con intento de inyección SQL | REST con intento de inyección SQL | GET | {{baseUrl}}/api/rest/motocicletas?marca='%20OR%201%3D1%20-- | 200 |  | Definido (manual) | coleccion_postman.json · Seguridad |
| SEG-P-007 | Postman | Seguridad | SOAP sin token | SOAP sin token | POST | {{baseUrl}}/api/soap/ventas | 500 | NO_AUTENTICADO | Definido (manual) | coleccion_postman.json · Seguridad |
| SEG-P-008 | Postman | Seguridad | SOAP con rol incorrecto | SOAP con rol incorrecto | POST | {{baseUrl}}/api/soap/ventas | 500 | SIN_PERMISO | Definido (manual) | coleccion_postman.json · Seguridad |
| SEG-P-009 | Postman | Seguridad | SOAP con XXE | SOAP con XXE | POST | {{baseUrl}}/api/soap/ventas | 500 | SOAP_XML_NO_PERMITIDO | Definido (manual) | coleccion_postman.json · Seguridad |
| SEG-P-010 | Postman | Seguridad | SOAP con Content-Type inválido | SOAP con Content-Type inválido | POST | {{baseUrl}}/api/soap/ventas | 500 | SOAP_CONTENT_TYPE_INVALIDO | Definido (manual) | coleccion_postman.json · Seguridad |

## REST

| ID | Tipo | Origen | Grupo / Petición | Caso | Método | URL | Estado esperado | Código esperado | Resultado | Evidencia |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| REST-001 | Postman | REST · Autenticación | Login administrador | Login administrador | POST | {{baseUrl}}/api/rest/auth | 200 |  | Definido (manual) | coleccion_postman.json · REST · Autenticación |
| REST-002 | Postman | REST · Autenticación | Login vendedor | Login vendedor | POST | {{baseUrl}}/api/rest/auth | 200 |  | Definido (manual) | coleccion_postman.json · REST · Autenticación |
| REST-003 | Postman | REST · Autenticación | Login técnico | Login técnico | POST | {{baseUrl}}/api/rest/auth | 200 |  | Definido (manual) | coleccion_postman.json · REST · Autenticación |
| REST-004 | Postman | REST · Autenticación | Credenciales inválidas | Credenciales inválidas | POST | {{baseUrl}}/api/rest/auth | 401 | CREDENCIALES_INVALIDAS | Definido (manual) | coleccion_postman.json · REST · Autenticación |
| REST-005 | Postman | REST · Autenticación | Body de login inválido | Body de login inválido | POST | {{baseUrl}}/api/rest/auth | 400 |  | Definido (manual) | coleccion_postman.json · REST · Autenticación |
| REST-006 | Postman | REST · Motocicletas | Listar motocicletas (administrador) | Listar motocicletas (administrador) | GET | {{baseUrl}}/api/rest/motocicletas | 200 |  | Definido (manual) | coleccion_postman.json · REST · Motocicletas |
| REST-007 | Postman | REST · Motocicletas | Listar motocicletas (vendedor) | Listar motocicletas (vendedor) | GET | {{baseUrl}}/api/rest/motocicletas | 200 |  | Definido (manual) | coleccion_postman.json · REST · Motocicletas |
| REST-008 | Postman | REST · Motocicletas | Filtrar motocicletas disponibles | Filtrar motocicletas disponibles | GET | {{baseUrl}}/api/rest/motocicletas?disponible=true | 200 |  | Definido (manual) | coleccion_postman.json · REST · Motocicletas |
| REST-009 | Postman | REST · Motocicletas | Obtener motocicleta existente | Obtener motocicleta existente | GET | {{baseUrl}}/api/rest/motocicletas/MOTO-001 | 200 |  | Definido (manual) | coleccion_postman.json · REST · Motocicletas |
| REST-010 | Postman | REST · Motocicletas | Obtener motocicleta inexistente | Obtener motocicleta inexistente | GET | {{baseUrl}}/api/rest/motocicletas/MOTO-999 | 404 | MOTOCICLETA_NO_ENCONTRADA | Definido (manual) | coleccion_postman.json · REST · Motocicletas |
| REST-011 | Postman | REST · Motocicletas | Crear motocicleta (administrador) | Crear motocicleta (administrador) | POST | {{baseUrl}}/api/rest/motocicletas | 201 |  | Definido (manual) | coleccion_postman.json · REST · Motocicletas |
| REST-012 | Postman | REST · Motocicletas | Crear motocicleta con rol vendedor | Crear motocicleta con rol vendedor | POST | {{baseUrl}}/api/rest/motocicletas | 403 | SIN_PERMISO | Definido (manual) | coleccion_postman.json · REST · Motocicletas |
| REST-013 | Postman | REST · Motocicletas | Crear motocicleta con datos inválidos | Crear motocicleta con datos inválidos | POST | {{baseUrl}}/api/rest/motocicletas | 400 |  | Definido (manual) | coleccion_postman.json · REST · Motocicletas |
| REST-014 | Postman | REST · Motocicletas | Actualizar motocicleta | Actualizar motocicleta | PATCH | {{baseUrl}}/api/rest/motocicletas/MOTO-004 | 200 |  | Definido (manual) | coleccion_postman.json · REST · Motocicletas |
| REST-015 | Postman | REST · Motocicletas | Eliminar motocicleta en uso | Eliminar motocicleta en uso | DELETE | {{baseUrl}}/api/rest/motocicletas/MOTO-001 | 409 | MOTOCICLETA_EN_USO | Definido (manual) | coleccion_postman.json · REST · Motocicletas |
| REST-016 | Postman | REST · Motocicletas | Eliminar motocicleta creada | Eliminar motocicleta creada | DELETE | {{baseUrl}}/api/rest/motocicletas/{{motoCreadaId}} | 204 |  | Definido (manual) | coleccion_postman.json · REST · Motocicletas |
| REST-017 | Postman | REST · Motocicletas | Listar motocicletas sin token | Listar motocicletas sin token | GET | {{baseUrl}}/api/rest/motocicletas | 401 | NO_AUTENTICADO | Definido (manual) | coleccion_postman.json · REST · Motocicletas |
| REST-018 | Postman | REST · Motocicletas | Listar motocicletas con token inválido | Listar motocicletas con token inválido | GET | {{baseUrl}}/api/rest/motocicletas | 401 | NO_AUTENTICADO | Definido (manual) | coleccion_postman.json · REST · Motocicletas |
| REST-019 | Postman | REST · Motocicletas | Inyección SQL en filtro de marca | Inyección SQL en filtro de marca | GET | {{baseUrl}}/api/rest/motocicletas?marca='%20OR%201%3D1%20-- | 200 |  | Definido (manual) | coleccion_postman.json · REST · Motocicletas |
| REST-020 | Postman | REST · Clientes | Listar clientes (vendedor) | Listar clientes (vendedor) | GET | {{baseUrl}}/api/rest/clientes | 200 |  | Definido (manual) | coleccion_postman.json · REST · Clientes |
| REST-021 | Postman | REST · Clientes | Listar clientes con rol técnico | Listar clientes con rol técnico | GET | {{baseUrl}}/api/rest/clientes | 403 | SIN_PERMISO | Definido (manual) | coleccion_postman.json · REST · Clientes |
| REST-022 | Postman | REST · Clientes | Obtener cliente existente | Obtener cliente existente | GET | {{baseUrl}}/api/rest/clientes/CLI-1001 | 200 |  | Definido (manual) | coleccion_postman.json · REST · Clientes |
| REST-023 | Postman | REST · Clientes | Obtener cliente inexistente | Obtener cliente inexistente | GET | {{baseUrl}}/api/rest/clientes/CLI-9999 | 404 | CLIENTE_NO_ENCONTRADO | Definido (manual) | coleccion_postman.json · REST · Clientes |
| REST-024 | Postman | REST · Clientes | Crear cliente | Crear cliente | POST | {{baseUrl}}/api/rest/clientes | 201 |  | Definido (manual) | coleccion_postman.json · REST · Clientes |
| REST-025 | Postman | REST · Clientes | Crear cliente con identificación duplicada | Crear cliente con identificación duplicada | POST | {{baseUrl}}/api/rest/clientes | 409 | IDENTIFICACION_DUPLICADA | Definido (manual) | coleccion_postman.json · REST · Clientes |
| REST-026 | Postman | REST · Clientes | Actualizar cliente | Actualizar cliente | PATCH | {{baseUrl}}/api/rest/clientes/CLI-1002 | 200 |  | Definido (manual) | coleccion_postman.json · REST · Clientes |
| REST-027 | Postman | REST · Clientes | Eliminar cliente en uso | Eliminar cliente en uso | DELETE | {{baseUrl}}/api/rest/clientes/CLI-1001 | 409 | CLIENTE_EN_USO | Definido (manual) | coleccion_postman.json · REST · Clientes |
| REST-028 | Postman | REST · Clientes | Eliminar cliente creado | Eliminar cliente creado | DELETE | {{baseUrl}}/api/rest/clientes/{{clienteCreadoId}} | 204 |  | Definido (manual) | coleccion_postman.json · REST · Clientes |
| REST-029 | Postman | REST · Clientes | Listar compras del cliente | Listar compras del cliente | GET | {{baseUrl}}/api/rest/clientes/CLI-1001/compras | 200 |  | Definido (manual) | coleccion_postman.json · REST · Clientes |
| REST-030 | Postman | REST · Clientes | Listar compras de cliente inexistente | Listar compras de cliente inexistente | GET | {{baseUrl}}/api/rest/clientes/CLI-9999/compras | 404 | CLIENTE_NO_ENCONTRADO | Definido (manual) | coleccion_postman.json · REST · Clientes |
| REST-031 | Postman | REST · Clientes | Crear cliente sin token | Crear cliente sin token | POST | {{baseUrl}}/api/rest/clientes | 401 | NO_AUTENTICADO | Definido (manual) | coleccion_postman.json · REST · Clientes |
| REST-032 | Postman | REST · Usuarios | Listar usuarios (administrador) | Listar usuarios (administrador) | GET | {{baseUrl}}/api/rest/usuarios | 200 |  | Definido (manual) | coleccion_postman.json · REST · Usuarios |
| REST-033 | Postman | REST · Usuarios | Listar usuarios con rol vendedor | Listar usuarios con rol vendedor | GET | {{baseUrl}}/api/rest/usuarios | 403 | SIN_PERMISO | Definido (manual) | coleccion_postman.json · REST · Usuarios |
| REST-034 | Postman | REST · Usuarios | Crear usuario | Crear usuario | POST | {{baseUrl}}/api/rest/usuarios | 201 |  | Definido (manual) | coleccion_postman.json · REST · Usuarios |
| REST-035 | Postman | REST · Usuarios | Crear usuario con correo duplicado | Crear usuario con correo duplicado | POST | {{baseUrl}}/api/rest/usuarios | 409 | CORREO_DUPLICADO | Definido (manual) | coleccion_postman.json · REST · Usuarios |
| REST-036 | Postman | REST · Usuarios | Actualizar usuario | Actualizar usuario | PATCH | {{baseUrl}}/api/rest/usuarios/{{usuarioCreadoId}} | 200 |  | Definido (manual) | coleccion_postman.json · REST · Usuarios |
| REST-037 | Postman | REST · Usuarios | Eliminar usuario creado | Eliminar usuario creado | DELETE | {{baseUrl}}/api/rest/usuarios/{{usuarioCreadoId}} | 204 |  | Definido (manual) | coleccion_postman.json · REST · Usuarios |
| REST-038 | Postman | REST · Usuarios | Eliminar usuario propio | Eliminar usuario propio | DELETE | {{baseUrl}}/api/rest/usuarios/USR-ADMIN-001 | 409 | OPERACION_NO_PERMITIDA | Definido (manual) | coleccion_postman.json · REST · Usuarios |
| REST-039 | Postman | REST · Usuarios | Cambiar el rol propio | Cambiar el rol propio | PATCH | {{baseUrl}}/api/rest/usuarios/USR-ADMIN-001 | 409 | OPERACION_NO_PERMITIDA | Definido (manual) | coleccion_postman.json · REST · Usuarios |
| REST-040 | Postman | REST · Salud | Estado del API Gateway | Estado del API Gateway | GET | {{baseUrl}}/api/rest/health | 200 |  | Definido (manual) | coleccion_postman.json · REST · Salud |

## Colección Postman (estructura)

| ID | Tipo | Origen | Grupo / Petición | Caso | Método | URL | Estado esperado | Código esperado | Resultado | Evidencia |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| COL-001 | Automatizada | tests/postman/coleccion.test.ts | colección Postman de la Fase 8 | declara las carpetas REST, SOAP y Seguridad |  |  |  |  | PASS | pnpm test · tests/postman/coleccion.test.ts |
| COL-002 | Automatizada | tests/postman/coleccion.test.ts | colección Postman de la Fase 8 | define las variables necesarias para autenticarse |  |  |  |  | PASS | pnpm test · tests/postman/coleccion.test.ts |
| COL-003 | Automatizada | tests/postman/coleccion.test.ts | colección Postman de la Fase 8 | incluye un volumen representativo de peticiones |  |  |  |  | PASS | pnpm test · tests/postman/coleccion.test.ts |
| COL-004 | Automatizada | tests/postman/coleccion.test.ts | colección Postman de la Fase 8 | cada petición tiene método, URL y script de pruebas |  |  |  |  | PASS | pnpm test · tests/postman/coleccion.test.ts |
| COL-005 | Automatizada | tests/postman/coleccion.test.ts | colección Postman de la Fase 8 | cubre los métodos REST utilizados por la API |  |  |  |  | PASS | pnpm test · tests/postman/coleccion.test.ts |
| COL-006 | Automatizada | tests/postman/coleccion.test.ts | colección Postman de la Fase 8 | incluye las operaciones SOAP y sus contratos WSDL |  |  |  |  | PASS | pnpm test · tests/postman/coleccion.test.ts |
| COL-007 | Automatizada | tests/postman/coleccion.test.ts | colección Postman de la Fase 8 | cubre los códigos de error exigidos por la Fase 8 |  |  |  |  | PASS | pnpm test · tests/postman/coleccion.test.ts |
| COL-008 | Automatizada | tests/postman/coleccion.test.ts | colección Postman de la Fase 8 | cubre inyección SQL, XXE y Content-Type inválido |  |  |  |  | PASS | pnpm test · tests/postman/coleccion.test.ts |

