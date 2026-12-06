"""Cliente REST (JSON) para los módulos de motocicletas y clientes de MOTORED 360."""

from __future__ import annotations

from typing import Any

from .exceptions import ErrorRestMotored
from .session import SesionMotored


class ServicioRestMotored:
    """Encapsula las operaciones REST de `/api/rest/motocicletas` y `/api/rest/clientes`."""

    def __init__(self, sesion: SesionMotored) -> None:
        self.sesion = sesion

    # ------------------------------------------------------------------
    # Inventario de motocicletas (`/api/rest/motocicletas`)
    # ------------------------------------------------------------------

    def listar_motocicletas(
        self,
        *,
        marca: str | None = None,
        modelo: str | None = None,
        estado: str | None = None,
        anio: int | None = None,
        cilindraje: int | None = None,
        precio_min: float | None = None,
        precio_max: float | None = None,
        disponible: bool | None = None,
    ) -> list[dict[str, Any]]:
        params: dict[str, str] = {}
        if marca:
            params["marca"] = marca.strip()
        if modelo:
            params["modelo"] = modelo.strip()
        if estado:
            params["estado"] = estado.strip()
        if anio is not None:
            params["anio"] = str(anio)
        if cilindraje is not None:
            params["cilindraje"] = str(cilindraje)
        if precio_min is not None:
            params["precioMin"] = str(precio_min)
        if precio_max is not None:
            params["precioMax"] = str(precio_max)
        if disponible is not None:
            # Zod en el servidor exige minúsculas ('true' | 'false')
            params["disponible"] = "true" if disponible else "false"

        respuesta = self.sesion.peticion_rest(
            "GET",
            "/api/rest/motocicletas",
            params=params or None,
        )
        return _extraer_lista(respuesta)

    def obtener_motocicleta(self, motocicleta_id: str) -> dict[str, Any]:
        respuesta = self.sesion.peticion_rest(
            "GET",
            f"/api/rest/motocicletas/{motocicleta_id.strip()}",
        )
        return _extraer_objeto(respuesta)

    def crear_motocicleta(
        self,
        *,
        marca: str,
        modelo: str,
        cilindraje: int,
        anio: int,
        precio: float,
        existencias: int = 0,
        estado: str = "disponible",
    ) -> dict[str, Any]:
        payload: dict[str, Any] = {
            "marca": marca.strip(),
            "modelo": modelo.strip(),
            "cilindraje": int(cilindraje),
            "anio": int(anio),
            "precio": float(precio),
            "existencias": int(existencias),
            "estado": estado.strip(),
        }
        respuesta = self.sesion.peticion_rest(
            "POST",
            "/api/rest/motocicletas",
            json_body=payload,
        )
        return _extraer_objeto(respuesta)

    def actualizar_motocicleta(self, motocicleta_id: str, **campos: Any) -> dict[str, Any]:
        payload = {clave: valor for clave, valor in campos.items() if valor is not None}
        respuesta = self.sesion.peticion_rest(
            "PATCH",
            f"/api/rest/motocicletas/{motocicleta_id.strip()}",
            json_body=payload,
        )
        return _extraer_objeto(respuesta)

    def reemplazar_motocicleta(
        self,
        motocicleta_id: str,
        *,
        marca: str,
        modelo: str,
        cilindraje: int,
        anio: int,
        precio: float,
        existencias: int,
        estado: str,
    ) -> dict[str, Any]:
        payload: dict[str, Any] = {
            "marca": marca.strip(),
            "modelo": modelo.strip(),
            "cilindraje": int(cilindraje),
            "anio": int(anio),
            "precio": float(precio),
            "existencias": int(existencias),
            "estado": estado.strip(),
        }
        respuesta = self.sesion.peticion_rest(
            "PUT",
            f"/api/rest/motocicletas/{motocicleta_id.strip()}",
            json_body=payload,
        )
        return _extraer_objeto(respuesta)

    def eliminar_motocicleta(self, motocicleta_id: str) -> None:
        self.sesion.peticion_rest("DELETE", f"/api/rest/motocicletas/{motocicleta_id.strip()}")

    # ------------------------------------------------------------------
    # Gestión de clientes (`/api/rest/clientes`)
    # ------------------------------------------------------------------

    def listar_clientes(self) -> list[dict[str, Any]]:
        respuesta = self.sesion.peticion_rest("GET", "/api/rest/clientes")
        return _extraer_lista(respuesta)

    def obtener_cliente(self, cliente_id: str) -> dict[str, Any]:
        respuesta = self.sesion.peticion_rest(
            "GET",
            f"/api/rest/clientes/{cliente_id.strip()}",
        )
        return _extraer_objeto(respuesta)

    def crear_cliente(
        self,
        *,
        nombre: str,
        identificacion: str,
        correo: str,
        telefono: str,
        direccion: str | None = None,
    ) -> dict[str, Any]:
        payload: dict[str, Any] = {
            "nombre": nombre.strip(),
            "identificacion": identificacion.strip(),
            "correo": correo.strip(),
            "telefono": telefono.strip(),
        }
        if direccion is not None and direccion.strip():
            payload["direccion"] = direccion.strip()

        respuesta = self.sesion.peticion_rest(
            "POST",
            "/api/rest/clientes",
            json_body=payload,
        )
        return _extraer_objeto(respuesta)

    def actualizar_cliente(self, cliente_id: str, **campos: Any) -> dict[str, Any]:
        payload = {clave: valor for clave, valor in campos.items() if valor is not None}
        respuesta = self.sesion.peticion_rest(
            "PATCH",
            f"/api/rest/clientes/{cliente_id.strip()}",
            json_body=payload,
        )
        return _extraer_objeto(respuesta)

    def reemplazar_cliente(
        self,
        cliente_id: str,
        *,
        nombre: str,
        identificacion: str,
        correo: str,
        telefono: str,
        direccion: str | None = None,
    ) -> dict[str, Any]:
        payload: dict[str, Any] = {
            "nombre": nombre.strip(),
            "identificacion": identificacion.strip(),
            "correo": correo.strip(),
            "telefono": telefono.strip(),
            "direccion": direccion.strip() if direccion and direccion.strip() else None,
        }
        respuesta = self.sesion.peticion_rest(
            "PUT",
            f"/api/rest/clientes/{cliente_id.strip()}",
            json_body=payload,
        )
        return _extraer_objeto(respuesta)

    def eliminar_cliente(self, cliente_id: str) -> None:
        self.sesion.peticion_rest("DELETE", f"/api/rest/clientes/{cliente_id.strip()}")

    def listar_compras_cliente(self, cliente_id: str) -> list[dict[str, Any]]:
        respuesta = self.sesion.peticion_rest(
            "GET",
            f"/api/rest/clientes/{cliente_id.strip()}/compras",
        )
        return _extraer_lista(respuesta)


def _extraer_lista(respuesta: Any) -> list[dict[str, Any]]:
    if isinstance(respuesta, dict) and isinstance(respuesta.get("datos"), list):
        return [item for item in respuesta["datos"] if isinstance(item, dict)]
    raise ErrorRestMotored(500, "El servidor no devolvió una colección válida en 'datos'.")


def _extraer_objeto(respuesta: Any) -> dict[str, Any]:
    if isinstance(respuesta, dict) and isinstance(respuesta.get("datos"), dict):
        return respuesta["datos"]
    raise ErrorRestMotored(500, "El servidor no devolvió un recurso válido en 'datos'.")
