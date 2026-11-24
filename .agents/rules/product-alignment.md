# Rule: MOTORED 360 Strategic Purpose & Product Alignment Governance

**Código:** RUL-MTR-001  
**Proyecto:** MOTORED 360 — Plataforma Interoperable para la Gestión Comercial y Posventa de Motocicletas (INTEP · Semestre 6)  
**Ámbito:** Todas las decisiones de arquitectura, diseño de servicios web, modelo de datos, seguridad e interfaces.

---

## 1. Propósito Fundamental de MOTORED 360

MOTORED 360 es una plataforma basada en **Arquitectura Orientada a Servicios (SOA)** diseñada para integrar los procesos de una empresa comercializadora de motocicletas mediante servicios web **REST** y **SOAP**, estándares de intercambio (**JSON**, **XML**, **WSDL**) y mecanismos de seguridad (**JWT / Better Auth + RBAC**).

### MOTORED 360 NO es:
- Un sistema de alquiler de vehículos o rent-a-car.
- Un monolito donde el frontend accede directamente a tablas sin pasar por servicios bien definidos.
- Un proyecto de un solo protocolo (debe demostrar tanto REST como SOAP funcionando e integrados).

### MOTORED 360 ES:
Una plataforma modular compuesta por **5 módulos funcionales obligatorios**:
1. **Gestión de motocicletas (Inventario — REST):** catálogo, marcas, modelos, cilindraje, año, precio, disponibilidad y existencias (CRUD obligatorio).
2. **Gestión de clientes (REST):** registro de clientes, datos de contacto, identificación, historial de compras y consultas (CRUD obligatorio).
3. **Gestión de ventas (SOAP + WSDL):** registro de ventas, selección de motocicletas, asociación de clientes, validación de existencias y descuento de inventario (integración entre servicios).
4. **Mantenimiento y posventa (SOAP + WSDL):** registro de motocicletas atendidas, citas, servicios realizados, fechas, observaciones, estado e historial.
5. **Seguridad y administración (REST / Transversal):** gestión de usuarios, roles (`administrador`, `vendedor`, `tecnico`), permisos, autenticación, autorización y protección de endpoints REST y operaciones SOAP.

---

## 2. Regla de Interoperabilidad Obligatoria

- Al menos una aplicación cliente en [`entregables/06_APLICACION_CLIENTE/`](../../entregables/06_APLICACION_CLIENTE) debe estar implementada en un **lenguaje diferente** al de los servicios (los servicios están en TypeScript/Astro; el cliente interoperable puede estar en Python, Java o C#).
- Dicha aplicación cliente debe consumir **tanto los servicios REST (JSON) como los servicios SOAP (XML)**.
