"""Gestión de sesión HTTP y autenticación JWT Bearer contra `/api/rest/auth`."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Any

import requests

from .config import ConfiguracionCliente
from .exceptions import ErrorConexionMotored, ErrorRestMotored


@dataclass(frozen=True)
class UsuarioAutenticado:
    id: str
    nombre: str
    email: str
    rol: str
    expira_en: int


class SesionMotored:
    """Mantiene un `requests.Session` compartido con `Authorization: Bearer <jwt>`."""

    def __init__(self, config: ConfiguracionCliente, http: requests.Session | None = None) -> None:
        self.config = config
        self.http = http if http is not None else requests.Session()
        self.http.headers.setdefault("User-Agent", "MOTORED-360-PythonClient/1.0")
        self._token: str | None = None
        self._usuario: UsuarioAutenticado | None = None

    @property
    def autenticado(self) -> bool:
        return self._token is not None and self._usuario is not None

    @property
    def token(self) -> str | None:
        return self._token

    @property
    def usuario(self) -> UsuarioAutenticado | None:
        return self._usuario

    def construir_url(self, ruta: str) -> str:
        ruta_limpia = ruta if ruta.startswith("/") else f"/{ruta}"
        return f"{self.config.base_url}{ruta_limpia}"

    def verificar_salud(self) -> dict[str, Any]:
        """Consulta `GET /api/rest/health` para comprobar disponibilidad del servidor."""
        cuerpo = self.peticion_rest("GET", "/api/rest/health")
        if not isinstance(cuerpo, dict):
            raise ErrorRestMotored(500, "Respuesta inesperada del endpoint de salud.")
        return cuerpo

    def iniciar_sesion(self, email: str, password: str) -> UsuarioAutenticado:
        """Autentica en `POST /api/rest/auth` y registra el JWT Bearer en la sesión."""
        cuerpo = self.peticion_rest(
            "POST",
            "/api/rest/auth",
            json_body={"email": email.strip(), "password": password},
        )

        if not isinstance(cuerpo, dict) or not cuerpo.get("token"):
            raise ErrorRestMotored(500, "El servidor no devolvió un token JWT válido.")

        token = str(cuerpo["token"])
        datos_usuario = cuerpo.get("usuario")
        if not isinstance(datos_usuario, dict):
            raise ErrorRestMotored(500, "El servidor no devolvió la información del usuario.")

        usuario = UsuarioAutenticado(
            id=str(datos_usuario.get("id", "")),
            nombre=str(datos_usuario.get("name", "")),
            email=str(datos_usuario.get("email", email)),
            rol=str(datos_usuario.get("rol", "")),
            expira_en=int(cuerpo.get("expiraEn", 3600)),
        )

        # Limpiar cookies para garantizar autenticación pura por cabecera Bearer en REST y SOAP
        self.http.cookies.clear()
        self.http.headers["Authorization"] = f"Bearer {token}"
        self._token = token
        self._usuario = usuario
        return usuario

    def cerrar_sesion(self) -> None:
        """Elimina el token Bearer activo de la sesión local."""
        self.http.headers.pop("Authorization", None)
        self.http.cookies.clear()
        self._token = None
        self._usuario = None

    def peticion_rest(
        self,
        metodo: str,
        ruta: str,
        params: dict[str, str] | None = None,
        json_body: dict[str, Any] | None = None,
    ) -> Any:
        """Ejecuta una solicitud HTTP REST y valida el sobre JSON de MOTORED 360."""
        url = self.construir_url(ruta)
        cabeceras = {"Accept": "application/json"}

        try:
            respuesta = self.http.request(
                method=metodo.upper(),
                url=url,
                params=params,
                json=json_body,
                headers=cabeceras,
                timeout=self.config.timeout_segundos,
            )
        except requests.RequestException as exc:
            raise ErrorConexionMotored(
                f"No fue posible conectar con {url}. Verifica que el servidor esté activo ({exc})."
            ) from exc

        if respuesta.status_code == 204:
            return None

        try:
            cuerpo = respuesta.json()
        except ValueError as exc:
            if not respuesta.ok:
                raise ErrorRestMotored(
                    respuesta.status_code,
                    f"El servidor respondió con estado HTTP {respuesta.status_code} sin cuerpo JSON.",
                ) from exc
            raise ErrorRestMotored(
                500,
                "El servidor devolvió una respuesta que no es JSON válido.",
            ) from exc

        if not respuesta.ok or (isinstance(cuerpo, dict) and cuerpo.get("ok") is False):
            mensaje = "Solicitud rechazada por el servidor."
            codigo: str | None = None
            detalles: Any = None

            if isinstance(cuerpo, dict):
                if isinstance(cuerpo.get("error"), str):
                    mensaje = cuerpo["error"]
                if isinstance(cuerpo.get("codigo"), str):
                    codigo = cuerpo["codigo"]
                detalles = cuerpo.get("detalles")

            raise ErrorRestMotored(
                estado_http=respuesta.status_code,
                mensaje=mensaje,
                codigo=codigo,
                detalles=detalles,
            )

        return cuerpo
