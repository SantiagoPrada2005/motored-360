"""Jerarquía de errores controlados del cliente interoperable MOTORED 360."""

from __future__ import annotations

from typing import Any


class ErrorMotored(Exception):
    """Error base del cliente MOTORED 360."""


class ErrorConexionMotored(ErrorMotored):
    """Fallo de red o indisponibilidad del servidor de MOTORED 360."""


class ErrorRestMotored(ErrorMotored):
    """Error HTTP controlado devuelto por los endpoints REST (`/api/rest/*`)."""

    def __init__(
        self,
        estado_http: int,
        mensaje: str,
        codigo: str | None = None,
        detalles: Any = None,
    ) -> None:
        super().__init__(mensaje)
        self.estado_http = estado_http
        self.mensaje = mensaje
        self.codigo = codigo
        self.detalles = detalles

    def formatear(self) -> str:
        etiqueta = f"HTTP {self.estado_http}"
        if self.codigo:
            etiqueta = f"{etiqueta} · {self.codigo}"
        texto = f"[{etiqueta}] {self.mensaje}"
        if self.detalles:
            resumen = _extraer_mensajes_zod(self.detalles)
            if resumen:
                texto = f"{texto} ({'; '.join(resumen)})"
        return texto


class ErrorSoapMotored(ErrorMotored):
    """Error `<soap:Fault>` devuelto por los servicios SOAP (`/api/soap/*`)."""

    def __init__(
        self,
        mensaje: str,
        faultcode: str = "soap:Client",
        codigo: str | None = None,
        estado_http: int | None = None,
    ) -> None:
        super().__init__(mensaje)
        self.mensaje = mensaje
        self.faultcode = faultcode
        self.codigo = codigo
        self.estado_http = estado_http

    def formatear(self) -> str:
        partes = [self.faultcode]
        if self.estado_http is not None:
            partes.append(f"HTTP {self.estado_http}")
        if self.codigo:
            partes.append(self.codigo)
        return f"[{' · '.join(partes)}] {self.mensaje}"


def _extraer_mensajes_zod(nodo: Any) -> list[str]:
    """Extrae mensajes legibles del árbol `z.treeifyError()` de Zod v4."""
    mensajes: list[str] = []
    if not isinstance(nodo, dict):
        return mensajes

    errores_raiz = nodo.get("errors")
    if isinstance(errores_raiz, list):
        for err in errores_raiz:
            if isinstance(err, str) and err:
                mensajes.append(err)

    propiedades = nodo.get("properties")
    if isinstance(propiedades, dict):
        for campo, subnodo in propiedades.items():
            for sub in _extraer_mensajes_zod(subnodo):
                mensajes.append(f"{campo}: {sub}")

    items = nodo.get("items")
    if isinstance(items, list):
        for indice, subnodo in enumerate(items):
            for sub in _extraer_mensajes_zod(subnodo):
                mensajes.append(f"[{indice}] {sub}")

    return mensajes
