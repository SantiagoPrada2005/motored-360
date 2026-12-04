-- MOTORED 360 - Datos de prueba
-- Solo para desarrollo local. No ejecutar en produccion.
-- Usuarios de prueba: admin@motored360.local, vendedor@motored360.local, tecnico@motored360.local
-- Contrasena de prueba para los tres usuarios: Motored360!
-- La contrasena se almacena como hash de Better Auth, no en texto plano.

PRAGMA foreign_keys = ON;

INSERT OR IGNORE INTO `user` (`id`, `name`, `email`, `email_verified`, `image`, `rol`, `created_at`, `updated_at`) VALUES
	('USR-ADMIN-001', 'Administrador MOTORED', 'admin@motored360.local', 1, NULL, 'administrador', unixepoch('2026-01-02T08:00:00Z'), unixepoch('2026-01-02T08:00:00Z')),
	('USR-VEND-001', 'Vendedor MOTORED', 'vendedor@motored360.local', 1, NULL, 'vendedor', unixepoch('2026-01-02T08:05:00Z'), unixepoch('2026-01-02T08:05:00Z')),
	('USR-TEC-001', 'Tecnico MOTORED', 'tecnico@motored360.local', 1, NULL, 'tecnico', unixepoch('2026-01-02T08:10:00Z'), unixepoch('2026-01-02T08:10:00Z'));

INSERT OR IGNORE INTO `account` (`id`, `account_id`, `provider_id`, `user_id`, `access_token`, `refresh_token`, `id_token`, `access_token_expires_at`, `refresh_token_expires_at`, `scope`, `password`, `created_at`, `updated_at`) VALUES
	('ACC-ADMIN-001', 'USR-ADMIN-001', 'credential', 'USR-ADMIN-001', NULL, NULL, NULL, NULL, NULL, NULL, 'db8daa07a4251f74ca07431375bfb0ec:4c1b0e22280435ec0a598bf7f67c26080b6cc3a29b971424b56fae8f022cd43b99237b699340712489913d5acab658edd35c7d6b4d7188b574468eade37b523b', unixepoch('2026-01-02T08:00:00Z'), unixepoch('2026-01-02T08:00:00Z')),
	('ACC-VEND-001', 'USR-VEND-001', 'credential', 'USR-VEND-001', NULL, NULL, NULL, NULL, NULL, NULL, 'db8daa07a4251f74ca07431375bfb0ec:4c1b0e22280435ec0a598bf7f67c26080b6cc3a29b971424b56fae8f022cd43b99237b699340712489913d5acab658edd35c7d6b4d7188b574468eade37b523b', unixepoch('2026-01-02T08:05:00Z'), unixepoch('2026-01-02T08:05:00Z')),
	('ACC-TEC-001', 'USR-TEC-001', 'credential', 'USR-TEC-001', NULL, NULL, NULL, NULL, NULL, NULL, 'db8daa07a4251f74ca07431375bfb0ec:4c1b0e22280435ec0a598bf7f67c26080b6cc3a29b971424b56fae8f022cd43b99237b699340712489913d5acab658edd35c7d6b4d7188b574468eade37b523b', unixepoch('2026-01-02T08:10:00Z'), unixepoch('2026-01-02T08:10:00Z'));

INSERT OR IGNORE INTO `clientes` (`id`, `nombre`, `identificacion`, `correo`, `telefono`, `direccion`, `creado_en`, `actualizado_en`) VALUES
	('CLI-1001', 'Ana Maria Gomez', '1098765432', 'ana.gomez@example.com', '3001234567', 'Calle 10 # 20-30', unixepoch('2026-01-05T09:00:00Z'), unixepoch('2026-01-05T09:00:00Z')),
	('CLI-1002', 'Carlos Andres Ruiz', '1087654321', 'carlos.ruiz@example.com', '3109876543', 'Carrera 15 # 45-67', unixepoch('2026-01-06T10:30:00Z'), unixepoch('2026-01-06T10:30:00Z')),
	('CLI-1003', 'Laura Sofia Martinez', '1076543210', 'laura.martinez@example.com', '3207654321', NULL, unixepoch('2026-01-07T11:15:00Z'), unixepoch('2026-01-07T11:15:00Z'));

INSERT OR IGNORE INTO `motocicletas` (`id`, `marca`, `modelo`, `cilindraje`, `anio`, `precio`, `existencias`, `estado`, `creado_en`, `actualizado_en`) VALUES
	('MOTO-001', 'Yamaha', 'MT-03', 321, 2026, 28500000, 4, 'disponible', unixepoch('2026-01-10T08:00:00Z'), unixepoch('2026-01-10T08:00:00Z')),
	('MOTO-002', 'Suzuki', 'Gixxer 250', 249, 2026, 16900000, 6, 'disponible', unixepoch('2026-01-10T08:10:00Z'), unixepoch('2026-01-10T08:10:00Z')),
	('MOTO-003', 'Honda', 'CB 190R', 184, 2025, 12500000, 0, 'agotada', unixepoch('2026-01-10T08:20:00Z'), unixepoch('2026-01-10T08:20:00Z')),
	('MOTO-004', 'Bajaj', 'Pulsar NS 200', 199, 2025, 14500000, 2, 'disponible', unixepoch('2026-01-10T08:30:00Z'), unixepoch('2026-01-10T08:30:00Z')),
	('MOTO-005', 'Yamaha', 'FZ 25', 249, 2024, 15500000, 1, 'inactiva', unixepoch('2026-01-10T08:40:00Z'), unixepoch('2026-01-10T08:40:00Z'));

INSERT OR IGNORE INTO `ventas` (`id`, `cliente_id`, `vendedor_id`, `fecha`, `estado`, `total`, `creado_en`, `actualizado_en`) VALUES
	('VNT-2026-001', 'CLI-1001', 'USR-VEND-001', unixepoch('2026-02-10T15:30:00Z'), 'confirmada', 28500000, unixepoch('2026-02-10T15:30:00Z'), unixepoch('2026-02-10T15:30:00Z')),
	('VNT-2026-002', 'CLI-1002', 'USR-VEND-001', unixepoch('2026-02-12T10:15:00Z'), 'pendiente', 16900000, unixepoch('2026-02-12T10:15:00Z'), unixepoch('2026-02-12T10:15:00Z'));

INSERT OR IGNORE INTO `detalle_venta` (`id`, `venta_id`, `motocicleta_id`, `cantidad`, `precio_unitario`, `subtotal`) VALUES
	('DET-2026-001', 'VNT-2026-001', 'MOTO-001', 1, 28500000, 28500000),
	('DET-2026-002', 'VNT-2026-002', 'MOTO-002', 1, 16900000, 16900000);

INSERT OR IGNORE INTO `citas` (`id`, `cliente_id`, `motocicleta_id`, `tecnico_id`, `fecha_programada`, `estado`, `observaciones`, `creado_en`, `actualizado_en`) VALUES
	('CIT-2026-001', 'CLI-1001', 'MOTO-001', 'USR-TEC-001', unixepoch('2026-03-01T09:00:00Z'), 'programada', 'Primer mantenimiento de 1.000 km', unixepoch('2026-02-15T09:00:00Z'), unixepoch('2026-02-15T09:00:00Z')),
	('CIT-2026-002', 'CLI-1002', 'MOTO-002', 'USR-TEC-001', unixepoch('2026-02-20T14:00:00Z'), 'finalizada', 'Cambio de aceite y revision general', unixepoch('2026-02-18T16:00:00Z'), unixepoch('2026-02-20T16:00:00Z'));

INSERT OR IGNORE INTO `mantenimientos` (`id`, `cita_id`, `motocicleta_id`, `tecnico_id`, `servicio`, `fecha`, `estado`, `observaciones`, `creado_en`, `actualizado_en`) VALUES
	('MNT-2026-001', 'CIT-2026-002', 'MOTO-002', 'USR-TEC-001', 'Cambio de aceite y revision de frenos', unixepoch('2026-02-20T15:30:00Z'), 'finalizada', 'Servicio completado sin novedades', unixepoch('2026-02-20T15:30:00Z'), unixepoch('2026-02-20T15:30:00Z')),
	('MNT-2026-002', NULL, 'MOTO-004', 'USR-TEC-001', 'Ajuste de cadena', unixepoch('2026-02-22T11:00:00Z'), 'finalizada', NULL, unixepoch('2026-02-22T11:00:00Z'), unixepoch('2026-02-22T11:00:00Z'));
