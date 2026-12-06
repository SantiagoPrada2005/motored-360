"""Carga de configuración y perfiles de usuario para el cliente MOTORED 360."""

from __future__ import annotations

import json
import os
import re
from dataclasses import dataclass
from datetime import timedelta, timezone
from pathlib import Path

RAIZ_ENTREGABLE = Path(__file__).resolve().parents[2]
DIR_CONFIGURACION = RAIZ_ENTREGABLE / "configuracion"
ARCHIVO_ENV_DEFECTO = DIR_CONFIGURACION / ".env"
ARCHIVO_PERFILES = DIR_CONFIGURACION / "perfiles_usuarios.json"

_PATRON_ZONA = re.compile(r"^([+-])(\d{2}):(\d{2})$")


@dataclass(frozen=True)
class PerfilUsuario:
    alias: str
    nombre: str
    email: str
    permisos_resumen: str


@dataclass(frozen=True)
class ConfiguracionCliente:
    base_url: str
    timeout_segundos: float
    zona_horaria: timezone
    zona_horaria_texto: str
    email_defecto: str
    password_defecto: str


def leer_archivo_env(ruta: Path) -> dict[str, str]:
    """Lee un archivo `.env` sencillo sin requerir dependencias externas."""
    valores: dict[str, str] = {}
    if not ruta.is_file():
        return valores

    for linea_cruda in ruta.read_text(encoding="utf-8").splitlines():
        linea = linea_cruda.strip()
        if not linea or linea.startswith("#") or "=" not in linea:
            continue
        clave, valor = linea.split("=", 1)
        clave = clave.strip()
        valor = valor.strip()
        if len(valor) >= 2 and valor[0] == valor[-1] and valor[0] in {"'", '"'}:
            valor = valor[1:-1]
        if clave:
            valores[clave] = valor
    return valores


def parsear_zona_horaria(texto: str) -> timezone:
    """Convierte cadenas como `-05:00`, `+00:00` o `Z` en `datetime.timezone`."""
    limpio = texto.strip().upper()
    if limpio in {"Z", "UTC", "+00:00", "-00:00"}:
        return timezone.utc

    coincidencia = _PATRON_ZONA.match(limpio)
    if not coincidencia:
        raise ValueError(
            f"Zona horaria inválida '{texto}'. Usa formato ISO como -05:00 o Z."
        )

    signo, horas_txt, minutos_txt = coincidencia.groups()
    horas = int(horas_txt)
    minutos = int(minutos_txt)
    if horas > 23 or minutos > 59:
        raise ValueError(f"Desplazamiento horario fuera de rango: '{texto}'.")

    delta = timedelta(hours=horas, minutes=minutos)
    return timezone(-delta if signo == "-" else delta)


def cargar_configuracion(
    ruta_env: Path | None = None,
    base_url_override: str | None = None,
    email_override: str | None = None,
    password_override: str | None = None,
) -> ConfiguracionCliente:
    """Construye la configuración priorizando argumentos CLI > variables OS > `.env`."""
    archivo = ruta_env if ruta_env is not None else ARCHIVO_ENV_DEFECTO
    desde_archivo = leer_archivo_env(archivo)

    def obtener(clave: str, defecto: str) -> str:
        return os.environ.get(clave, desde_archivo.get(clave, defecto))

    url_cruda = (base_url_override or obtener("MOTORED_BASE_URL", "http://localhost:4321")).strip()
    base_url = url_cruda.rstrip("/")

    timeout_txt = obtener("MOTORED_TIMEOUT_SEGUNDOS", "15")
    try:
        timeout = float(timeout_txt)
        if timeout <= 0:
            raise ValueError
    except ValueError as exc:
        raise ValueError(
            f"MOTORED_TIMEOUT_SEGUNDOS debe ser un número positivo (recibido: '{timeout_txt}')."
        ) from exc

    zona_txt = obtener("MOTORED_ZONA_HORARIA", "-05:00").strip()
    zona = parsear_zona_horaria(zona_txt)

    email = (email_override or obtener("MOTORED_EMAIL", "admin@motored360.local")).strip()
    password = password_override or obtener("MOTORED_PASSWORD", "Motored360!")

    return ConfiguracionCliente(
        base_url=base_url,
        timeout_segundos=timeout,
        zona_horaria=zona,
        zona_horaria_texto=zona_txt,
        email_defecto=email,
        password_defecto=password,
    )


def cargar_perfiles_prueba(ruta: Path | None = None) -> list[PerfilUsuario]:
    """Lee los perfiles RBAC de referencia desde `configuracion/perfiles_usuarios.json`."""
    archivo = ruta if ruta is not None else ARCHIVO_PERFILES
    if not archivo.is_file():
        return []

    contenido = json.loads(archivo.read_text(encoding="utf-8"))
    perfiles_crudos = contenido.get("perfiles", [])
    perfiles: list[PerfilUsuario] = []
    for item in perfiles_crudos:
        if isinstance(item, dict):
            perfiles.append(
                PerfilUsuario(
                    alias=str(item.get("alias", "")),
                    nombre=str(item.get("nombre", "")),
                    email=str(item.get("email", "")),
                    permisos_resumen=str(item.get("permisosResumen", "")),
                )
            )
    return perfiles
