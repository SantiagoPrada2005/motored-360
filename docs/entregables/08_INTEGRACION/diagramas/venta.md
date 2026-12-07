# Diagrama de secuencia: registrar venta

```mermaid
sequenceDiagram
  participant C as Cliente SOAP
  participant E as /api/soap/ventas
  participant S as soap/ventas.ts (Zod + XML)
  participant F as Fachada
  participant O as Orquestador
  participant V as services/ventas
  participant M as services/mantenimiento
  C->>E: POST RegistrarVenta (XML)
  E->>E: Sesion, rol (vendedor/administrador), Content-Type, tamano
  E->>S: operacion + parametros
  S->>S: validar con Zod
  S->>F: registrarVenta(clienteId, items, vendedorId)
  F->>O: ejecutar
  O->>V: registrarVenta (valida cliente y stock, descuenta, confirma)
  loop una cita por motocicleta
    O->>M: agendarCita
  end
  alt falla un paso
    O->>M: cancelar citas creadas (actualizarEstado)
    O->>V: anularVenta (devuelve stock)
    E-->>C: soap:Fault
  else todo bien
    E-->>C: RegistrarVentaResponse (XML)
  end
```
