# Modelo Entidad-Relacion — MOTORED 360

Fuente de verdad: `src/db/schema/`. Diagrama en Mermaid para versionado; puede exportarse a PNG desde cualquier visor compatible.

```mermaid
erDiagram
    USER ||--o{ SESSION : "abre"
    USER ||--o{ ACCOUNT : "vincula"
    USER ||--o{ VENTAS : "registra como vendedor"
    USER ||--o{ CITAS : "atiende como tecnico"
    USER ||--o{ MANTENIMIENTOS : "realiza"
    CLIENTES ||--o{ VENTAS : "compra"
    CLIENTES ||--o{ CITAS : "agenda"
    MOTOCICLETAS ||--o{ DETALLE_VENTA : "se incluye en"
    VENTAS ||--|{ DETALLE_VENTA : "contiene"
    MOTOCICLETAS ||--o{ CITAS : "recibe"
    MOTOCICLETAS ||--o{ MANTENIMIENTOS : "recibe"
    CITAS ||--o{ MANTENIMIENTOS : "origina"

    USER {
        text id PK
        text name
        text email UK
        integer email_verified
        text image
        text rol
        integer created_at
        integer updated_at
    }

    SESSION {
        text id PK
        integer expires_at
        text token UK
        integer created_at
        integer updated_at
        text ip_address
        text user_agent
        text user_id FK
    }

    ACCOUNT {
        text id PK
        text account_id
        text provider_id
        text user_id FK
        text access_token
        text refresh_token
        text id_token
        integer access_token_expires_at
        integer refresh_token_expires_at
        text scope
        text password
        integer created_at
        integer updated_at
    }

    VERIFICATION {
        text id PK
        text identifier
        text value
        integer expires_at
        integer created_at
        integer updated_at
    }

    CLIENTES {
        text id PK
        text nombre
        text identificacion UK
        text correo
        text telefono
        text direccion
        integer creado_en
        integer actualizado_en
    }

    MOTOCICLETAS {
        text id PK
        text marca
        text modelo
        integer cilindraje
        integer anio
        real precio
        integer existencias
        text estado
        integer creado_en
        integer actualizado_en
    }

    VENTAS {
        text id PK
        text cliente_id FK
        text vendedor_id FK
        integer fecha
        text estado
        real total
        integer creado_en
        integer actualizado_en
    }

    DETALLE_VENTA {
        text id PK
        text venta_id FK
        text motocicleta_id FK
        integer cantidad
        real precio_unitario
        real subtotal
    }

    CITAS {
        text id PK
        text cliente_id FK
        text motocicleta_id FK
        text tecnico_id FK
        integer fecha_programada
        text estado
        text observaciones
        integer creado_en
        integer actualizado_en
    }

    MANTENIMIENTOS {
        text id PK
        text cita_id FK
        text motocicleta_id FK
        text tecnico_id FK
        text servicio
        integer fecha
        text estado
        text observaciones
        integer creado_en
        integer actualizado_en
    }
```

## Cardinalidades

- Un usuario puede tener muchas sesiones y muchas cuentas de autenticacion.
- Un usuario con rol `vendedor` puede registrar muchas ventas.
- Un usuario con rol `tecnico` puede atender muchas citas y realizar muchos mantenimientos.
- Un cliente puede tener muchas ventas y muchas citas.
- Una venta tiene al menos un detalle; cada detalle referencia una motocicleta.
- Una motocicleta puede aparecer en muchos detalles de venta, citas y mantenimientos.
- Una cita puede originar varios mantenimientos; un mantenimiento puede existir sin cita previa.
