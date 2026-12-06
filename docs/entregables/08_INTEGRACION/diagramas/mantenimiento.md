# Diagrama de secuencia: agendar cita de mantenimiento

> Verificar nombres de operacion y campos contra `src/lib/soap/mantenimiento.ts`.

```mermaid
sequenceDiagram
  participant C as Cliente SOAP
  participant E as /api/soap/mantenimiento
  participant S as soap/mantenimiento.ts
  participant M as services/mantenimiento
  participant D as Base de datos
  C->>E: POST AgendarCita (XML)
  E->>E: Sesion y rol (tecnico/administrador)
  E->>S: operacion + parametros
  S->>M: agendarCita(datos, tecnicoId)
  M->>D: INSERT cita
  D-->>M: cita
  M-->>S: cita
  S-->>C: AgendarCitaResponse (XML)
```
