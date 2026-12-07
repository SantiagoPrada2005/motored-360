"""Flujo automático `--demo` de extremo a extremo (Login Bearer → REST → SOAP WSDL)."""

from __future__ import annotations

from datetime import datetime, timedelta
from typing import Any

from .exceptions import ErrorMotored, ErrorRestMotored, ErrorSoapMotored
from .rest_service import ServicioRestMotored
from .session import SesionMotored
from .soap_service import ServicioSoapMotored

IDENTIFICACION_DEMO = "9003607001"


def ejecutar_demo_automatica(
    sesion: SesionMotored,
    rest: ServicioRestMotored,
    soap: ServicioSoapMotored,
    *,
    revertir_venta: bool = False,
) -> bool:
    """Ejecuta y muestra en consola el recorrido interoperable completo de Fase 7."""
    _imprimir_titulo("DEMO INTEROPERABLE AUTOMÁTICA — MOTORED 360 (Python · REST + SOAP)")
    print(f"Servidor objetivo : {sesion.config.base_url}")
    print(f"Cuenta configurada: {sesion.config.email_defecto}")

    try:
        # 1. Salud del gateway
        _imprimir_paso(1, "Verificando disponibilidad del servidor (GET /api/rest/health)")
        salud = sesion.verificar_salud()
        print(f"  Estado del gateway: {salud.get('estado', 'DESCONOCIDO')} · {salud.get('servicio', '')}")

        # 2. Login -> Token Bearer
        _imprimir_paso(2, "Autenticación externa JWT Bearer (POST /api/rest/auth)")
        usuario = sesion.iniciar_sesion(
            sesion.config.email_defecto,
            sesion.config.password_defecto,
        )
        token_vista = f"{(sesion.token or '')[:24]}..."
        print(f"  Usuario autenticado: {usuario.nombre} <{usuario.email}>")
        print(f"  Rol RBAC activo    : {usuario.rol} (expira en {usuario.expira_en}s)")
        print(f"  Cabecera activa    : Authorization: Bearer {token_vista}")

        # 3. Consumo REST: Inventario de motocicletas
        _imprimir_paso(3, "Consumo REST — Catálogo de motocicletas disponibles (GET /api/rest/motocicletas)")
        disponibles = rest.listar_motocicletas(disponible=True)
        moto_elegida = _asegurar_moto_demo(rest, disponibles, usuario.rol)
        stock_inicial = int(moto_elegida.get("existencias", 0))
        print(f"  Motocicletas disponibles encontradas: {len(disponibles)}")
        print(
            f"  Seleccionada para la prueba: [{moto_elegida['id']}] "
            f"{moto_elegida['marca']} {moto_elegida['modelo']} ({moto_elegida['anio']}) "
            f"· Stock inicial: {stock_inicial} · Precio: ${float(moto_elegida['precio']):,.0f}"
        )

        # 4. Consumo REST: Clientes
        _imprimir_paso(4, "Consumo REST — Gestión de clientes (GET + POST /api/rest/clientes)")
        clientes = rest.listar_clientes()
        cliente_elegido, fue_creado = _asegurar_cliente_demo(rest, clientes)
        accion_txt = "Creado nuevo cliente" if fue_creado else "Cliente existente reutilizado"
        print(f"  Total clientes registrados: {len(clientes) + (1 if fue_creado else 0)}")
        print(
            f"  {accion_txt}: [{cliente_elegido['id']}] {cliente_elegido['nombre']} "
            f"(ID: {cliente_elegido['identificacion']} · {cliente_elegido['correo']})"
        )

        # 5. Descubrimiento WSDL con zeep
        _imprimir_paso(5, "Descubrimiento dinámico de contratos WSDL con zeep")
        contratos = soap.inspeccionar_contratos()
        print(f"  ventas.wsdl        -> {', '.join(contratos['ventas'])}")
        print(f"  mantenimiento.wsdl -> {', '.join(contratos['mantenimiento'])}")

        # 6. Consumo SOAP: RegistrarVenta
        _imprimir_paso(6, "Consumo SOAP — RegistrarVenta (/api/soap/ventas)")
        venta = soap.registrar_venta(
            cliente_id=str(cliente_elegido["id"]),
            items=[{"motocicletaId": str(moto_elegida["id"]), "cantidad": 1}],
        )
        moto_actualizada = rest.obtener_motocicleta(str(moto_elegida["id"]))
        compras_cliente = rest.listar_compras_cliente(str(cliente_elegido["id"]))
        print(
            f"  Venta confirmada   : [{venta.get('id')}] Estado={venta.get('estado')} "
            f"· Total=${float(venta.get('total', 0)):,.2f}"
        )
        print(
            f"  Verificación REST  : Stock de {moto_elegida['marca']} {moto_elegida['modelo']} "
            f"pasó de {stock_inicial} -> {moto_actualizada.get('existencias')} "
            f"(compras acumuladas del cliente: {len(compras_cliente)})"
        )

        # 7. Consumo SOAP: AgendarCita
        _imprimir_paso(7, "Consumo SOAP — AgendarCita (/api/soap/mantenimiento)")
        fecha_cita = datetime.now(tz=sesion.config.zona_horaria).replace(
            microsecond=0
        ) + timedelta(days=7)
        cita = soap.agendar_cita(
            cliente_id=str(cliente_elegido["id"]),
            motocicleta_id=str(moto_elegida["id"]),
            fecha_programada=fecha_cita,
            observaciones="Alistamiento de entrega y revisión de 1.000 km agendada desde Python.",
        )
        historial = soap.consultar_historial(
            cliente_id=str(cliente_elegido["id"]),
            motocicleta_id=str(moto_elegida["id"]),
        )
        print(
            f"  Cita programada    : [{cita.get('id')}] Estado={cita.get('estado')} "
            f"· Fecha={cita.get('fechaProgramada')}"
        )
        print(
            f"  Historial SOAP     : {len(historial['citas'])} cita(s) y "
            f"{len(historial['mantenimientos'])} mantenimiento(s) asociados."
        )

        # 8. Manejo controlado de soap:Fault (y reversión opcional)
        _imprimir_paso(8, "Verificación de manejo controlado de errores (<soap:Fault>)")
        try:
            soap.registrar_venta(
                cliente_id=str(cliente_elegido["id"]),
                items=[{"motocicletaId": str(moto_elegida["id"]), "cantidad": 999}],
            )
        except ErrorSoapMotored as fault_esperado:
            print(f"  Fault capturado OK : {fault_esperado.formatear()}")

        if revertir_venta and venta.get("id"):
            venta_anulada = soap.anular_venta(str(venta["id"]))
            print(
                f"  Venta revertida    : [{venta_anulada.get('id')}] "
                f"Estado={venta_anulada.get('estado')} (stock restaurado)."
            )

        print("\n" + "=" * 74)
        print("RESULTADO: Flujo interoperable Python (Bearer + REST + SOAP WSDL) exitoso.")
        print("=" * 74)
        return True

    except ErrorRestMotored as err:
        print(f"\n[ERROR REST] {err.formatear()}")
        return False
    except ErrorSoapMotored as err:
        print(f"\n[ERROR SOAP] {err.formatear()}")
        return False
    except ErrorMotored as err:
        print(f"\n[ERROR CONEXIÓN] {err}")
        return False


def _asegurar_moto_demo(
    rest: ServicioRestMotored,
    disponibles: list[dict[str, Any]],
    rol_activo: str,
) -> dict[str, Any]:
    for moto in disponibles:
        if int(moto.get("existencias", 0)) >= 1:
            return moto

    if rol_activo != "administrador":
        raise ErrorRestMotored(
            409,
            "No hay motocicletas con existencias disponibles y el rol actual no puede crear inventario.",
            codigo="STOCK_INSUFICIENTE",
        )

    return rest.crear_motocicleta(
        marca="Yamaha",
        modelo="XTZ 250 Demo",
        cilindraje=249,
        anio=2026,
        precio=24900000,
        existencias=3,
        estado="disponible",
    )


def _asegurar_cliente_demo(
    rest: ServicioRestMotored,
    clientes: list[dict[str, Any]],
) -> tuple[dict[str, Any], bool]:
    for cliente in clientes:
        if str(cliente.get("identificacion")) == IDENTIFICACION_DEMO:
            return cliente, False

    creado = rest.crear_cliente(
        nombre="Valentina Ríos Demo",
        identificacion=IDENTIFICACION_DEMO,
        correo="valentina.demo@motored360.local",
        telefono="3154409988",
        direccion="Av. Santander # 18-40",
    )
    return creado, True


def _imprimir_titulo(texto: str) -> None:
    print("\n" + "=" * 74)
    print(texto)
    print("=" * 74)


def _imprimir_paso(numero: int, descripcion: str) -> None:
    print(f"\n[{numero}/8] {descripcion}")
