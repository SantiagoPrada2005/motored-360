"""Cliente SOAP 1.1 basado en WSDL (`zeep`) para Ventas y Mantenimiento en MOTORED 360."""

from __future__ import annotations

from datetime import datetime, timezone
from decimal import Decimal
from pathlib import Path
from typing import Any, Callable

import requests
from zeep import Client
from zeep.exceptions import Fault, TransportError, XMLSyntaxError
from zeep.helpers import serialize_object
from zeep.transports import Transport

from .exceptions import ErrorConexionMotored, ErrorSoapMotored
from .session import SesionMotored

BINDING_VENTAS = "{http://motored360.local/soap/ventas}VentasBinding"
BINDING_MANTENIMIENTO = "{http://motored360.local/soap/mantenimiento}MantenimientoBinding"


class ServicioSoapMotored:
    """Consume `/api/soap/ventas?wsdl` y `/api/soap/mantenimiento?wsdl` usando `zeep`."""

    def __init__(
        self,
        sesion: SesionMotored,
        *,
        wsdl_ventas_override: str | Path | None = None,
        wsdl_mantenimiento_override: str | Path | None = None,
    ) -> None:
        self.sesion = sesion
        self._wsdl_ventas_override = str(wsdl_ventas_override) if wsdl_ventas_override else None
        self._wsdl_mantenimiento_override = (
            str(wsdl_mantenimiento_override) if wsdl_mantenimiento_override else None
        )
        self._servicio_ventas: Any = None
        self._servicio_mantenimiento: Any = None

    @property
    def url_wsdl_ventas(self) -> str:
        return self._wsdl_ventas_override or self.sesion.construir_url("/api/soap/ventas?wsdl")

    @property
    def url_wsdl_mantenimiento(self) -> str:
        return self._wsdl_mantenimiento_override or self.sesion.construir_url(
            "/api/soap/mantenimiento?wsdl"
        )

    def _crear_transporte(self) -> Transport:
        timeout = self.sesion.config.timeout_segundos
        return Transport(
            session=self.sesion.http,
            timeout=timeout,
            operation_timeout=timeout,
        )

    def _obtener_servicio_ventas(self) -> Any:
        if self._servicio_ventas is None:
            cliente = self._cargar_cliente_wsdl(self.url_wsdl_ventas)
            endpoint = self.sesion.construir_url("/api/soap/ventas")
            self._servicio_ventas = cliente.create_service(BINDING_VENTAS, endpoint)
        return self._servicio_ventas

    def _obtener_servicio_mantenimiento(self) -> Any:
        if self._servicio_mantenimiento is None:
            cliente = self._cargar_cliente_wsdl(self.url_wsdl_mantenimiento)
            endpoint = self.sesion.construir_url("/api/soap/mantenimiento")
            self._servicio_mantenimiento = cliente.create_service(
                BINDING_MANTENIMIENTO,
                endpoint,
            )
        return self._servicio_mantenimiento

    def _cargar_cliente_wsdl(self, origen_wsdl: str) -> Client:
        try:
            return Client(wsdl=origen_wsdl, transport=self._crear_transporte())
        except (requests.RequestException, TransportError) as exc:
            raise ErrorConexionMotored(
                f"No fue posible descargar el contrato WSDL desde '{origen_wsdl}' ({exc})."
            ) from exc
        except XMLSyntaxError as exc:
            raise ErrorSoapMotored(
                f"El contrato WSDL en '{origen_wsdl}' no contiene XML válido ({exc}).",
                codigo="WSDL_INVALIDO",
            ) from exc

    def inspeccionar_contratos(self) -> dict[str, list[str]]:
        """Descarga ambos WSDL y devuelve las operaciones declaradas en cada PortType."""
        cliente_ventas = self._cargar_cliente_wsdl(self.url_wsdl_ventas)
        cliente_mant = self._cargar_cliente_wsdl(self.url_wsdl_mantenimiento)
        return {
            "ventas": _listar_operaciones_wsdl(cliente_ventas),
            "mantenimiento": _listar_operaciones_wsdl(cliente_mant),
        }

    # ------------------------------------------------------------------
    # Módulo SOAP de Ventas (`/api/soap/ventas`)
    # ------------------------------------------------------------------

    def registrar_venta(
        self,
        *,
        cliente_id: str,
        items: list[dict[str, Any]],
    ) -> dict[str, Any]:
        """Invoca `RegistrarVenta` con validación de cliente y descuento de inventario."""
        if not items:
            raise ValueError("Debes incluir al menos un ítem de motocicleta para la venta.")

        items_limpios = [
            {
                "motocicletaId": str(item["motocicletaId"]).strip(),
                "cantidad": int(item["cantidad"]),
            }
            for item in items
        ]

        respuesta = self._invocar_soap(
            lambda: self._obtener_servicio_ventas().RegistrarVenta(
                clienteId=cliente_id.strip(),
                detalles={"item": items_limpios},
            )
        )
        return _normalizar_venta(respuesta)

    def consultar_venta(self, venta_id: str) -> dict[str, Any]:
        """Invoca `ConsultarVenta` por identificador."""
        respuesta = self._invocar_soap(
            lambda: self._obtener_servicio_ventas().ConsultarVenta(id=venta_id.strip())
        )
        return _normalizar_venta(respuesta)

    def listar_ventas_por_cliente(self, cliente_id: str) -> list[dict[str, Any]]:
        """Invoca `ListarVentasPorCliente` y retorna la lista resumida de ventas."""
        respuesta = self._invocar_soap(
            lambda: self._obtener_servicio_ventas().ListarVentasPorCliente(
                clienteId=cliente_id.strip()
            )
        )
        datos = _serializar_a_nativo(respuesta)
        if isinstance(datos, dict):
            contenedor = datos.get("ventas")
            if isinstance(contenedor, dict) and "item" in contenedor:
                return _asegurar_lista_dicts(contenedor["item"])
            if isinstance(contenedor, list):
                return _asegurar_lista_dicts(contenedor)
        return []

    def anular_venta(self, venta_id: str) -> dict[str, Any]:
        """Invoca `AnularVenta` reponiendo existencias en inventario."""
        respuesta = self._invocar_soap(
            lambda: self._obtener_servicio_ventas().AnularVenta(id=venta_id.strip())
        )
        return _normalizar_venta(respuesta)

    # ------------------------------------------------------------------
    # Módulo SOAP de Mantenimiento y Posventa (`/api/soap/mantenimiento`)
    # ------------------------------------------------------------------

    def agendar_cita(
        self,
        *,
        cliente_id: str,
        motocicleta_id: str,
        fecha_programada: str | datetime,
        observaciones: str | None = None,
    ) -> dict[str, Any]:
        """Invoca `AgendarCita` enviando `fechaProgramada` en ISO 8601 con zona horaria."""
        fecha_dt = normalizar_fecha_iso(fecha_programada, self.sesion.config.zona_horaria)
        argumentos: dict[str, Any] = {
            "clienteId": cliente_id.strip(),
            "motocicletaId": motocicleta_id.strip(),
            "fechaProgramada": fecha_dt,
        }
        if observaciones and observaciones.strip():
            argumentos["observaciones"] = observaciones.strip()

        respuesta = self._invocar_soap(
            lambda: self._obtener_servicio_mantenimiento().AgendarCita(**argumentos)
        )
        return _normalizar_recurso_unico(respuesta, clave_envoltura="cita")

    def registrar_servicio(
        self,
        *,
        motocicleta_id: str,
        servicio: str,
        fecha: str | datetime | None = None,
        cita_id: str | None = None,
        observaciones: str | None = None,
    ) -> dict[str, Any]:
        """Invoca `RegistrarServicio` para dejar constancia técnica de mantenimiento."""
        argumentos: dict[str, Any] = {
            "motocicletaId": motocicleta_id.strip(),
            "servicio": servicio.strip(),
        }
        if fecha is not None:
            argumentos["fecha"] = normalizar_fecha_iso(fecha, self.sesion.config.zona_horaria)
        if cita_id and cita_id.strip():
            argumentos["citaId"] = cita_id.strip()
        if observaciones and observaciones.strip():
            argumentos["observaciones"] = observaciones.strip()

        respuesta = self._invocar_soap(
            lambda: self._obtener_servicio_mantenimiento().RegistrarServicio(**argumentos)
        )
        return _normalizar_recurso_unico(respuesta, clave_envoltura="mantenimiento")

    def actualizar_estado(
        self,
        *,
        tipo: str,
        registro_id: str,
        estado: str,
    ) -> dict[str, Any]:
        """Invoca `ActualizarEstado` sobre una `cita` o un `mantenimiento`."""
        respuesta = self._invocar_soap(
            lambda: self._obtener_servicio_mantenimiento().ActualizarEstado(
                tipo=tipo.strip(),
                id=registro_id.strip(),
                estado=estado.strip(),
            )
        )
        datos = _serializar_a_nativo(respuesta)
        return datos if isinstance(datos, dict) else {}

    def consultar_historial(
        self,
        *,
        cliente_id: str,
        motocicleta_id: str | None = None,
    ) -> dict[str, Any]:
        """Invoca `ConsultarHistorial` y retorna citas y mantenimientos del cliente."""
        argumentos: dict[str, Any] = {"clienteId": cliente_id.strip()}
        if motocicleta_id and motocicleta_id.strip():
            argumentos["motocicletaId"] = motocicleta_id.strip()

        respuesta = self._invocar_soap(
            lambda: self._obtener_servicio_mantenimiento().ConsultarHistorial(**argumentos)
        )
        datos = _serializar_a_nativo(respuesta)
        if not isinstance(datos, dict):
            return {"clienteId": cliente_id, "citas": [], "mantenimientos": []}

        citas_nodo = datos.get("citas")
        mant_nodo = datos.get("mantenimientos")
        return {
            "clienteId": str(datos.get("clienteId", cliente_id)),
            "citas": _extraer_items_contenedor(citas_nodo),
            "mantenimientos": _extraer_items_contenedor(mant_nodo),
        }

    # ------------------------------------------------------------------
    # Manejo centralizado de invocaciones y `<soap:Fault>`
    # ------------------------------------------------------------------

    def _invocar_soap(self, llamada: Callable[[], Any]) -> Any:
        try:
            return llamada()
        except Fault as fault:
            codigo, estado_http = _extraer_detalle_fault(fault.detail)
            raise ErrorSoapMotored(
                mensaje=str(fault.message or "Error reportado por el servicio SOAP."),
                faultcode=str(fault.code or "soap:Client"),
                codigo=codigo,
                estado_http=estado_http,
            ) from fault
        except TransportError as exc:
            raise ErrorSoapMotored(
                mensaje=f"Error de transporte SOAP (HTTP {exc.status_code}).",
                faultcode="soap:Server",
                estado_http=exc.status_code,
            ) from exc
        except requests.RequestException as exc:
            raise ErrorConexionMotored(
                f"Fallo de comunicación con el endpoint SOAP ({exc})."
            ) from exc


def normalizar_fecha_iso(valor: str | datetime, zona_defecto: timezone) -> datetime:
    """Garantiza un `datetime` con zona horaria para satisfacer `z.iso.datetime({ offset: true })`."""
    if isinstance(valor, datetime):
        dt = valor
    else:
        texto = valor.strip()
        if not texto:
            raise ValueError("La fecha programada no puede estar vacía.")
        if texto.endswith("Z") or texto.endswith("z"):
            texto = f"{texto[:-1]}+00:00"
        elif " " in texto and "T" not in texto:
            texto = texto.replace(" ", "T", 1)
        try:
            dt = datetime.fromisoformat(texto)
        except ValueError as exc:
            raise ValueError(
                f"Fecha inválida '{valor}'. Usa formato ISO 8601 (ej. 2026-12-15T09:00:00-05:00)."
            ) from exc

    if dt.tzinfo is None or dt.tzinfo.utcoffset(dt) is None:
        dt = dt.replace(tzinfo=zona_defecto)
    return dt


def _listar_operaciones_wsdl(cliente: Client) -> list[str]:
    operaciones: list[str] = []
    for servicio in cliente.wsdl.services.values():
        for puerto in servicio.ports.values():
            for nombre_op in puerto.binding._operations:
                if nombre_op not in operaciones:
                    operaciones.append(nombre_op)
    return operaciones


def _extraer_detalle_fault(nodo_detail: Any) -> tuple[str | None, int | None]:
    """Lee `<m:codigo>` y `<m:estadoHttp>` dentro del bloque `<detail>` del `soap:Fault`."""
    if nodo_detail is None or not hasattr(nodo_detail, "iter"):
        return None, None

    codigo: str | None = None
    estado_http: int | None = None

    for elemento in nodo_detail.iter():
        etiqueta = str(getattr(elemento, "tag", ""))
        nombre_local = etiqueta.rsplit("}", 1)[-1]
        texto = (getattr(elemento, "text", None) or "").strip()
        if not texto:
            continue
        if nombre_local == "codigo":
            codigo = texto
        elif nombre_local == "estadoHttp":
            try:
                estado_http = int(texto)
            except ValueError:
                pass

    return codigo, estado_http


def _serializar_a_nativo(objeto: Any) -> Any:
    """Convierte objetos compuestos de `zeep` (`Decimal`, `datetime`) a tipos Python estándar."""
    crudo = serialize_object(objeto, target_cls=dict)
    return _limpiar_tipos(crudo)


def _limpiar_tipos(valor: Any) -> Any:
    if isinstance(valor, Decimal):
        return float(valor)
    if isinstance(valor, datetime):
        return valor.isoformat()
    if isinstance(valor, dict):
        return {str(k): _limpiar_tipos(v) for k, v in valor.items()}
    if isinstance(valor, (list, tuple)):
        return [_limpiar_tipos(item) for item in valor]
    return valor


def _normalizar_venta(respuesta: Any) -> dict[str, Any]:
    venta = _normalizar_recurso_unico(respuesta, clave_envoltura="venta")
    detalles_nodo = venta.get("detalles")
    if isinstance(detalles_nodo, dict) and "detalle" in detalles_nodo:
        venta["detalles"] = _asegurar_lista_dicts(detalles_nodo["detalle"])
    elif isinstance(detalles_nodo, list):
        venta["detalles"] = _asegurar_lista_dicts(detalles_nodo)
    else:
        venta["detalles"] = []
    return venta


def _normalizar_recurso_unico(respuesta: Any, clave_envoltura: str) -> dict[str, Any]:
    datos = _serializar_a_nativo(respuesta)
    if isinstance(datos, dict):
        if clave_envoltura in datos and "id" not in datos and isinstance(datos[clave_envoltura], dict):
            return datos[clave_envoltura]
        return datos
    return {}


def _extraer_items_contenedor(nodo: Any) -> list[dict[str, Any]]:
    if isinstance(nodo, dict) and "item" in nodo:
        return _asegurar_lista_dicts(nodo["item"])
    if isinstance(nodo, list):
        return _asegurar_lista_dicts(nodo)
    return []


def _asegurar_lista_dicts(valor: Any) -> list[dict[str, Any]]:
    if isinstance(valor, dict):
        return [valor]
    if isinstance(valor, list):
        return [item for item in valor if isinstance(item, dict)]
    return []
