"""Punto de entrada del cliente interoperable Python — MOTORED 360 (Fase 7)."""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

from motored_client.cli import MenuInteractivoMotored
from motored_client.config import cargar_configuracion
from motored_client.demo import ejecutar_demo_automatica
from motored_client.rest_service import ServicioRestMotored
from motored_client.session import SesionMotored
from motored_client.soap_service import ServicioSoapMotored


def _configurar_salida_utf8() -> None:
    for flujo in (sys.stdout, sys.stderr):
        reconfigure = getattr(flujo, "reconfigure", None)
        if callable(reconfigure):
            reconfigure(encoding="utf-8")


def construir_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        prog="motored-cliente",
        description=(
            "Cliente interoperable en Python para MOTORED 360. "
            "Consume autenticación JWT Bearer, API REST (motocicletas, clientes) "
            "y servicios SOAP desde WSDL (ventas, mantenimiento)."
        ),
    )
    parser.add_argument(
        "--demo",
        action="store_true",
        help="Ejecuta el flujo automático completo (Login -> REST -> SOAP WSDL) sin menú.",
    )
    parser.add_argument(
        "--revertir-venta",
        action="store_true",
        help="En modo --demo, anula al final la venta creada para restaurar el stock.",
    )
    parser.add_argument(
        "--base-url",
        dest="base_url",
        default=None,
        help="URL raíz del servidor (por defecto lee MOTORED_BASE_URL o http://localhost:4321).",
    )
    parser.add_argument(
        "--email",
        default=None,
        help="Correo de autenticación para --demo o valor sugerido en el menú.",
    )
    parser.add_argument(
        "--password",
        default=None,
        help="Contraseña de autenticación para --demo o valor sugerido en el menú.",
    )
    parser.add_argument(
        "--env",
        dest="ruta_env",
        type=Path,
        default=None,
        help="Ruta personalizada al archivo .env (por defecto ../configuracion/.env).",
    )
    return parser


def main(argv: list[str] | None = None) -> int:
    _configurar_salida_utf8()
    args = construir_parser().parse_args(argv)

    try:
        config = cargar_configuracion(
            ruta_env=args.ruta_env,
            base_url_override=args.base_url,
            email_override=args.email,
            password_override=args.password,
        )
    except ValueError as err:
        print(f"Error de configuración: {err}", file=sys.stderr)
        return 2

    sesion = SesionMotored(config)
    rest = ServicioRestMotored(sesion)
    soap = ServicioSoapMotored(sesion)

    if args.demo:
        exito = ejecutar_demo_automatica(
            sesion,
            rest,
            soap,
            revertir_venta=args.revertir_venta,
        )
        return 0 if exito else 1

    menu = MenuInteractivoMotored(sesion, rest, soap)
    menu.ejecutar()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
