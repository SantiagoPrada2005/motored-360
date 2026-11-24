# Rule: UX Copywriting & Human-Centric Communication in MOTORED 360

**Código:** RUL-MTR-006  
**Proyecto:** MOTORED 360 — Plataforma Interoperable para la Gestión Comercial y Posventa de Motocicletas  
**Ámbito:** Todos los textos visibles al usuario (UI web, cliente CLI, mensajes de validación y respuestas de error REST/SOAP).

---

## 1. Principio Fundamental

Los mensajes hacia el usuario final y hacia los consumidores de servicios deben ser **claros, humanos y accionables**. Nunca se deben exponer términos internos de infraestructura (`D1_ERROR`, `SQLITE_CONSTRAINT`, `ZodError`, trazas de pila o nombres de bindings).

---

## 2. Términos Clave del Negocio (Dominio MOTORED 360)

- **Inventario de Motocicletas:** Marca, modelo, cilindraje, año, precio, existencias, disponibilidad (`Disponible`, `Agotada`, `Inactiva`).
- **Clientes:** Nombre completo, identificación, teléfono, correo electrónico, historial de compras.
- **Ventas:** Cliente, motocicleta, cantidad, precio unitario, total, estado (`Confirmada`, `Pendiente`, `Anulada`).
- **Mantenimiento y Posventa:** Motocicleta atendida, fecha de cita, servicio realizado, observaciones, estado (`Programada`, `En proceso`, `Finalizada`, `Cancelada`).
- **Seguridad:** Roles (`Administrador`, `Vendedor`, `Técnico`), sesión expirada, permisos insuficientes.

---

## 3. Manejo Controlado de Errores (RF13)

- ❌ Prohibido: `"SQLITE_CONSTRAINT: UNIQUE constraint failed: clientes.identificacion"`
- ✅ Canónico: `"Ya existe un cliente registrado con esa identificación."`
- ❌ Prohibido: `"Cannot read properties of undefined (reading 'existencias')"`
- ✅ Canónico: `"La motocicleta seleccionada no se encuentra disponible en inventario."`
