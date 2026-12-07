"""Interfaz interactiva en consola para el cliente interoperable MOTORED 360."""

from __future__ import annotations

from datetime import datetime, timedelta
from getpass import getpass
from typing import Any

from .config import cargar_perfiles_prueba
from .demo import ejecutar_demo_automatica
from .exceptions import ErrorMotored, ErrorRestMotored, ErrorSoapMotored
from .rest_service import ServicioRestMotored
from .session import SesionMotored
from .soap_service import ServicioSoapMotored


class MenuInteractivoMotored:
    """Menú por consola para operar los módulos de seguridad, REST y SOAP."""

    def __init__(
        self,
        sesion: SesionMotored,
        rest: ServicioRestMotored,
        soap: ServicioSoapMotored,
    ) -> None:
        self.sesion = sesion
        self.rest = rest
        self.soap = soap

    def ejecutar(self) -> None:
        while True:
            self._mostrar_encabezado()
            print("  1. Iniciar sesión / Cambiar rol (JWT Bearer)")
            print("  2. [REST] Listar catálogo de motocicletas")
            print("  3. [REST] Registrar nueva motocicleta")
            print("  4. [REST] Listar clientes y consultar compras")
            print("  5. [REST] Registrar nuevo cliente")
            print("  6. [SOAP] Registrar venta desde WSDL (RegistrarVenta)")
            print("  7. [SOAP] Consultar o anular venta (ConsultarVenta / AnularVenta)")
            print("  8. [SOAP] Agendar cita de mantenimiento desde WSDL (AgendarCita)")
            print("  9. [SOAP] Consultar historial posventa o registrar servicio")
            print(" 10. Ejecutar demostración automática completa (--demo)")
            print("  0. Salir")

            try:
                opcion = input("\nSelecciona una opción: ").strip()
            except (EOFError, KeyboardInterrupt):
                print("\nSaliendo del cliente MOTORED 360.")
                return

            if opcion == "0":
                print("Sesión finalizada.")
                return

            self._despachar_opcion(opcion)

    def _mostrar_encabezado(self) -> None:
        print("\n" + "-" * 72)
        print(f"MOTORED 360 · Cliente Interoperable Python ({self.sesion.config.base_url})")
        if self.sesion.usuario:
            u = self.sesion.usuario
            print(f"Sesión activa: {u.nombre} <{u.email}> · Rol: {u.rol.upper()}")
        else:
            print("Sesión activa: SIN AUTENTICAR (usa la opción 1 para obtener token Bearer)")
        print("-" * 72)

    def _despachar_opcion(self, opcion: str) -> None:
        acciones = {
            "1": self._accion_login,
            "2": self._accion_listar_motos,
            "3": self._accion_crear_moto,
            "4": self._accion_listar_clientes,
            "5": self._accion_crear_cliente,
            "6": self._accion_registrar_venta_soap,
            "7": self._accion_consultar_anular_venta_soap,
            "8": self._accion_agendar_cita_soap,
            "9": self._accion_historial_servicio_soap,
            "10": lambda: ejecutar_demo_automatica(self.sesion, self.rest, self.soap),
        }
        accion = acciones.get(opcion)
        if accion is None:
            print("Opción no reconocida. Ingresa un número del 0 al 10.")
            return

        try:
            accion()
        except ErrorRestMotored as err:
            print(f"\n  Error REST: {err.formatear()}")
        except ErrorSoapMotored as err:
            print(f"\n  Error SOAP: {err.formatear()}")
        except ErrorMotored as err:
            print(f"\n  Error de comunicación: {err}")
        except ValueError as err:
            print(f"\n  Dato inválido: {err}")

    def _accion_login(self) -> None:
        perfiles = cargar_perfiles_prueba()
        if perfiles:
            print("\nPerfiles locales disponibles:")
            for idx, perfil in enumerate(perfiles, start=1):
                print(f"  {idx}. {perfil.alias:<14} ({perfil.email}) — {perfil.permisos_resumen}")
            print("  M. Ingresar credenciales manualmente")

            seleccion = input("Elige un perfil [1]: ").strip() or "1"
            if seleccion.isdigit() and 1 <= int(seleccion) <= len(perfiles):
                elegido = perfiles[int(seleccion) - 1]
                password = getpass(
                    f"Contraseña para {elegido.email} [Enter usa contraseña configurada]: "
                )
                clave = password if password else self.sesion.config.password_defecto
                usuario = self.sesion.iniciar_sesion(elegido.email, clave)
                print(f"\n  Token Bearer activo para {usuario.nombre} (rol: {usuario.rol}).")
                return

        email = input(f"Correo electrónico [{self.sesion.config.email_defecto}]: ").strip()
        email_final = email or self.sesion.config.email_defecto
        password = getpass("Contraseña [Enter usa contraseña configurada]: ")
        clave_final = password if password else self.sesion.config.password_defecto

        usuario = self.sesion.iniciar_sesion(email_final, clave_final)
        print(f"\n  Token Bearer activo para {usuario.nombre} (rol: {usuario.rol}).")

    def _accion_listar_motos(self) -> None:
        marca = input("Filtrar por marca (Enter para todas): ").strip() or None
        solo_disp = input("¿Solo disponibles con stock? (s/N): ").strip().lower()
        disponible = True if solo_disp in {"s", "si", "sí", "y"} else None

        motos = self.rest.listar_motocicletas(marca=marca, disponible=disponible)
        if not motos:
            print("\n  No se encontraron motocicletas con esos criterios.")
            return

        print(f"\n  Motocicletas encontradas ({len(motos)}):")
        for m in motos:
            print(
                f"  - [{m['id']}] {m['marca']} {m['modelo']} ({m['anio']}) · "
                f"{m['cilindraje']}cc · ${float(m['precio']):,.0f} · "
                f"Stock: {m['existencias']} · Estado: {m['estado']}"
            )

    def _accion_crear_moto(self) -> None:
        print("\nRegistro de motocicleta (requiere rol administrador):")
        marca = _leer_obligatorio("Marca: ")
        modelo = _leer_obligatorio("Modelo: ")
        cilindraje = int(_leer_obligatorio("Cilindraje (cc): "))
        anio = int(_leer_obligatorio("Año (ej. 2026): "))
        precio = float(_leer_obligatorio("Precio COP: "))
        existencias = int(input("Existencias iniciales [1]: ").strip() or "1")

        creada = self.rest.crear_motocicleta(
            marca=marca,
            modelo=modelo,
            cilindraje=cilindraje,
            anio=anio,
            precio=precio,
            existencias=existencias,
        )
        print(
            f"\n  Motocicleta creada: [{creada['id']}] {creada['marca']} {creada['modelo']} "
            f"(Stock: {creada['existencias']})."
        )

    def _accion_listar_clientes(self) -> None:
        clientes = self.rest.listar_clientes()
        if not clientes:
            print("\n  No hay clientes registrados.")
            return

        print(f"\n  Clientes registrados ({len(clientes)}):")
        for c in clientes:
            print(
                f"  - [{c['id']}] {c['nombre']} · ID: {c['identificacion']} · "
                f"{c['correo']} · Tel: {c['telefono']}"
            )

        cliente_id = input("\nIngresa un ID de cliente para ver sus compras (Enter para omitir): ").strip()
        if cliente_id:
            compras = self.rest.listar_compras_cliente(cliente_id)
            print(f"  Compras registradas para {cliente_id}: {len(compras)}")
            for v in compras:
                print(
                    f"    * [{v['id']}] Fecha={v['fecha']} · Estado={v['estado']} · "
                    f"Total=${float(v['total']):,.0f}"
                )

    def _accion_crear_cliente(self) -> None:
        print("\nRegistro de cliente (roles administrador o vendedor):")
        nombre = _leer_obligatorio("Nombre completo: ")
        identificacion = _leer_obligatorio("Identificación: ")
        correo = _leer_obligatorio("Correo electrónico: ")
        telefono = _leer_obligatorio("Teléfono: ")
        direccion = input("Dirección (opcional): ").strip() or None

        creado = self.rest.crear_cliente(
            nombre=nombre,
            identificacion=identificacion,
            correo=correo,
            telefono=telefono,
            direccion=direccion,
        )
        print(f"\n  Cliente registrado: [{creado['id']}] {creado['nombre']}.")

    def _accion_registrar_venta_soap(self) -> None:
        print("\nRegistrar venta vía SOAP (roles vendedor o administrador):")
        cliente_id = _leer_obligatorio("ID del cliente (ej. CLI-1001): ")
        items: list[dict[str, Any]] = []

        while True:
            moto_id = _leer_obligatorio("ID de motocicleta (ej. MOTO-001): ")
            cantidad = int(input("Cantidad [1]: ").strip() or "1")
            items.append({"motocicletaId": moto_id, "cantidad": cantidad})
            otro = input("¿Agregar otra motocicleta a la venta? (s/N): ").strip().lower()
            if otro not in {"s", "si", "sí", "y"}:
                break

        venta = self.soap.registrar_venta(cliente_id=cliente_id, items=items)
        print(
            f"\n  Venta SOAP registrada: [{venta.get('id')}] "
            f"Estado={venta.get('estado')} · Total=${float(venta.get('total', 0)):,.2f}"
        )
        for det in venta.get("detalles", []):
            print(
                f"    * Moto {det.get('motocicletaId')} x{det.get('cantidad')} "
                f"-> Subtotal=${float(det.get('subtotal', 0)):,.2f}"
            )

    def _accion_consultar_anular_venta_soap(self) -> None:
        sub = input("\n¿Deseas (1) Consultar una venta o (2) Anular una venta? [1]: ").strip() or "1"
        venta_id = _leer_obligatorio("ID de la venta: ")
        if sub == "2":
            venta = self.soap.anular_venta(venta_id)
            print(f"\n  Venta [{venta.get('id')}] actualizada a estado '{venta.get('estado')}'.")
        else:
            venta = self.soap.consultar_venta(venta_id)
            print(
                f"\n  Venta [{venta.get('id')}] · Cliente={venta.get('clienteId')} · "
                f"Estado={venta.get('estado')} · Total=${float(venta.get('total', 0)):,.2f}"
            )

    def _accion_agendar_cita_soap(self) -> None:
        print("\nAgendar cita posventa vía SOAP (roles tecnico o administrador):")
        cliente_id = _leer_obligatorio("ID del cliente (ej. CLI-1001): ")
        moto_id = _leer_obligatorio("ID de la motocicleta (ej. MOTO-001): ")
        sugerida = (
            datetime.now(tz=self.sesion.config.zona_horaria)
            .replace(microsecond=0)
            + timedelta(days=3)
        ).isoformat()
        fecha_txt = input(f"Fecha ISO 8601 [{sugerida}]: ").strip() or sugerida
        observaciones = input("Observaciones (opcional): ").strip() or None

        cita = self.soap.agendar_cita(
            cliente_id=cliente_id,
            motocicleta_id=moto_id,
            fecha_programada=fecha_txt,
            observaciones=observaciones,
        )
        print(
            f"\n  Cita SOAP agendada: [{cita.get('id')}] "
            f"Estado={cita.get('estado')} · Fecha={cita.get('fechaProgramada')}"
        )

    def _accion_historial_servicio_soap(self) -> None:
        sub = input(
            "\n¿Deseas (1) Consultar historial de un cliente o (2) Registrar servicio técnico? [1]: "
        ).strip() or "1"
        if sub == "2":
            moto_id = _leer_obligatorio("ID de motocicleta: ")
            servicio = _leer_obligatorio("Descripción del servicio realizado: ")
            cita_id = input("ID de cita asociada (opcional): ").strip() or None
            obs = input("Observaciones (opcional): ").strip() or None
            mant = self.soap.registrar_servicio(
                motocicleta_id=moto_id,
                servicio=servicio,
                cita_id=cita_id,
                observaciones=obs,
            )
            print(
                f"\n  Servicio registrado: [{mant.get('id')}] "
                f"Estado={mant.get('estado')} · Servicio='{mant.get('servicio')}'"
            )
        else:
            cliente_id = _leer_obligatorio("ID del cliente: ")
            moto_id = input("Filtrar por ID de motocicleta (opcional): ").strip() or None
            historial = self.soap.consultar_historial(
                cliente_id=cliente_id,
                motocicleta_id=moto_id,
            )
            print(
                f"\n  Historial de {historial['clienteId']}: "
                f"{len(historial['citas'])} cita(s), "
                f"{len(historial['mantenimientos'])} mantenimiento(s)."
            )
            for c in historial["citas"]:
                print(
                    f"    * Cita [{c.get('id')}] Moto={c.get('motocicletaId')} · "
                    f"Fecha={c.get('fechaProgramada')} · Estado={c.get('estado')}"
                )
            for m in historial["mantenimientos"]:
                print(
                    f"    * Mant [{m.get('id')}] Moto={m.get('motocicletaId')} · "
                    f"Servicio='{m.get('servicio')}' · Estado={m.get('estado')}"
                )


def _leer_obligatorio(etiqueta: str) -> str:
    valor = input(etiqueta).strip()
    if not valor:
        raise ValueError("Este campo es obligatorio.")
    return valor
