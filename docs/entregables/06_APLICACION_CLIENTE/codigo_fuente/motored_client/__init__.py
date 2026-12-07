"""Cliente interoperable en Python para MOTORED 360 (REST JSON + SOAP 1.1 WSDL)."""

from .config import ConfiguracionCliente, cargar_configuracion
from .exceptions import (
    ErrorConexionMotored,
    ErrorMotored,
    ErrorRestMotored,
    ErrorSoapMotored,
)
from .rest_service import ServicioRestMotored
from .session import SesionMotored, UsuarioAutenticado
from .soap_service import ServicioSoapMotored

__all__ = [
    "ConfiguracionCliente",
    "ErrorConexionMotored",
    "ErrorMotored",
    "ErrorRestMotored",
    "ErrorSoapMotored",
    "ServicioRestMotored",
    "ServicioSoapMotored",
    "SesionMotored",
    "UsuarioAutenticado",
    "cargar_configuracion",
]
