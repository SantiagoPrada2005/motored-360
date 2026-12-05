-- MOTORED 360 - Esquema de base de datos (Cloudflare D1 / SQLite)
-- Generado a partir de drizzle/migrations/0000_modelo_inicial.sql
-- Ejecutar sobre una base de datos vacia.

PRAGMA foreign_keys = ON;

CREATE TABLE `user` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`email_verified` integer DEFAULT false NOT NULL,
	`image` text,
	`rol` text DEFAULT 'vendedor' NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);

CREATE UNIQUE INDEX `user_email_unique` ON `user` (`email`);

CREATE TABLE `session` (
	`id` text PRIMARY KEY NOT NULL,
	`expires_at` integer NOT NULL,
	`token` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`ip_address` text,
	`user_agent` text,
	`user_id` text NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);

CREATE UNIQUE INDEX `session_token_unique` ON `session` (`token`);
CREATE INDEX `session_user_id_idx` ON `session` (`user_id`);

CREATE TABLE `account` (
	`id` text PRIMARY KEY NOT NULL,
	`account_id` text NOT NULL,
	`provider_id` text NOT NULL,
	`user_id` text NOT NULL,
	`access_token` text,
	`refresh_token` text,
	`id_token` text,
	`access_token_expires_at` integer,
	`refresh_token_expires_at` integer,
	`scope` text,
	`password` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);

CREATE INDEX `account_user_id_idx` ON `account` (`user_id`);
CREATE INDEX `account_provider_account_idx` ON `account` (`provider_id`,`account_id`);

CREATE TABLE `verification` (
	`id` text PRIMARY KEY NOT NULL,
	`identifier` text NOT NULL,
	`value` text NOT NULL,
	`expires_at` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);

CREATE INDEX `verification_identifier_idx` ON `verification` (`identifier`);

CREATE TABLE `clientes` (
	`id` text PRIMARY KEY NOT NULL,
	`nombre` text NOT NULL,
	`identificacion` text NOT NULL,
	`correo` text NOT NULL,
	`telefono` text NOT NULL,
	`direccion` text,
	`creado_en` integer NOT NULL,
	`actualizado_en` integer NOT NULL
);

CREATE UNIQUE INDEX `clientes_identificacion_unique` ON `clientes` (`identificacion`);
CREATE INDEX `clientes_correo_idx` ON `clientes` (`correo`);
CREATE INDEX `clientes_nombre_idx` ON `clientes` (`nombre`);

CREATE TABLE `motocicletas` (
	`id` text PRIMARY KEY NOT NULL,
	`marca` text NOT NULL,
	`modelo` text NOT NULL,
	`cilindraje` integer NOT NULL,
	`anio` integer NOT NULL,
	`precio` real NOT NULL,
	`existencias` integer DEFAULT 0 NOT NULL,
	`estado` text DEFAULT 'disponible' NOT NULL,
	`creado_en` integer NOT NULL,
	`actualizado_en` integer NOT NULL
);

CREATE INDEX `motocicletas_marca_idx` ON `motocicletas` (`marca`);
CREATE INDEX `motocicletas_modelo_idx` ON `motocicletas` (`modelo`);
CREATE INDEX `motocicletas_estado_idx` ON `motocicletas` (`estado`);

CREATE TABLE `ventas` (
	`id` text PRIMARY KEY NOT NULL,
	`cliente_id` text NOT NULL,
	`vendedor_id` text NOT NULL,
	`fecha` integer NOT NULL,
	`estado` text DEFAULT 'pendiente' NOT NULL,
	`total` real NOT NULL,
	`creado_en` integer NOT NULL,
	`actualizado_en` integer NOT NULL,
	FOREIGN KEY (`cliente_id`) REFERENCES `clientes`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`vendedor_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE restrict
);

CREATE INDEX `ventas_cliente_id_idx` ON `ventas` (`cliente_id`);
CREATE INDEX `ventas_vendedor_id_idx` ON `ventas` (`vendedor_id`);
CREATE INDEX `ventas_estado_idx` ON `ventas` (`estado`);
CREATE INDEX `ventas_fecha_idx` ON `ventas` (`fecha`);

CREATE TABLE `detalle_venta` (
	`id` text PRIMARY KEY NOT NULL,
	`venta_id` text NOT NULL,
	`motocicleta_id` text NOT NULL,
	`cantidad` integer NOT NULL,
	`precio_unitario` real NOT NULL,
	`subtotal` real NOT NULL,
	FOREIGN KEY (`venta_id`) REFERENCES `ventas`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`motocicleta_id`) REFERENCES `motocicletas`(`id`) ON UPDATE no action ON DELETE restrict
);

CREATE INDEX `detalle_venta_venta_id_idx` ON `detalle_venta` (`venta_id`);
CREATE INDEX `detalle_venta_motocicleta_id_idx` ON `detalle_venta` (`motocicleta_id`);

CREATE TABLE `citas` (
	`id` text PRIMARY KEY NOT NULL,
	`cliente_id` text NOT NULL,
	`motocicleta_id` text NOT NULL,
	`tecnico_id` text,
	`fecha_programada` integer NOT NULL,
	`estado` text DEFAULT 'programada' NOT NULL,
	`observaciones` text,
	`creado_en` integer NOT NULL,
	`actualizado_en` integer NOT NULL,
	FOREIGN KEY (`cliente_id`) REFERENCES `clientes`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`motocicleta_id`) REFERENCES `motocicletas`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`tecnico_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE set null
);

CREATE INDEX `citas_cliente_id_idx` ON `citas` (`cliente_id`);
CREATE INDEX `citas_motocicleta_id_idx` ON `citas` (`motocicleta_id`);
CREATE INDEX `citas_tecnico_id_idx` ON `citas` (`tecnico_id`);
CREATE INDEX `citas_fecha_programada_idx` ON `citas` (`fecha_programada`);
CREATE INDEX `citas_estado_idx` ON `citas` (`estado`);

CREATE TABLE `mantenimientos` (
	`id` text PRIMARY KEY NOT NULL,
	`cita_id` text,
	`motocicleta_id` text NOT NULL,
	`tecnico_id` text NOT NULL,
	`servicio` text NOT NULL,
	`fecha` integer NOT NULL,
	`estado` text DEFAULT 'finalizada' NOT NULL,
	`observaciones` text,
	`creado_en` integer NOT NULL,
	`actualizado_en` integer NOT NULL,
	FOREIGN KEY (`cita_id`) REFERENCES `citas`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`motocicleta_id`) REFERENCES `motocicletas`(`id`) ON UPDATE no action ON DELETE restrict,
	FOREIGN KEY (`tecnico_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE restrict
);

CREATE INDEX `mantenimientos_cita_id_idx` ON `mantenimientos` (`cita_id`);
CREATE INDEX `mantenimientos_motocicleta_id_idx` ON `mantenimientos` (`motocicleta_id`);
CREATE INDEX `mantenimientos_tecnico_id_idx` ON `mantenimientos` (`tecnico_id`);
CREATE INDEX `mantenimientos_fecha_idx` ON `mantenimientos` (`fecha`);
CREATE INDEX `mantenimientos_estado_idx` ON `mantenimientos` (`estado`);
