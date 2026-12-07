# Diagrama de secuencia: agendar cita de mantenimiento

```mermaid
sequenceDiagram
  participant C as Cliente SOAP
  participant E as /api/soap/mantenimiento
  participant S as soap/mantenimiento.ts
  participant M as services/mantenimiento
  participant D as Base de datos
  C->>E: POST AgendarCita (XML)
  E->>E: Sesion y rol (tecnico o administrador)
  E->>S: operacion + parametros
  S->>S: validar con Zod (clienteId, motocicletaId, fechaProgramada ISO 8601, observaciones)
  S->>M: agendarCita
  M->>D: INSERT cita
  D-->>M: cita
  M-->>S: cita
  S-->>C: AgendarCitaResponse (XML)
```
