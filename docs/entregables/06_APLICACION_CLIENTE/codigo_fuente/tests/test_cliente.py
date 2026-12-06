"""Pruebas unitarias y de contrato WSDL para el cliente interoperable Python."""

from __future__ import annotations

import json
import sys
import tempfile
import unittest
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import requests

RAIZ_CODIGO = Path(__file__).resolve().parents[1]
if str(RAIZ_CODIGO) not in sys.path:
    sys.path.insert(0, str(RAIZ_CODIGO))

from motored_client.config import cargar_configuracion, parsear_zona_horaria
from motored_client.exceptions import ErrorRestMotored, ErrorSoapMotored
from motored_client.rest_service import ServicioRestMotored
from motored_client.session import SesionMotored
from motored_client.soap_service import ServicioSoapMotored, normalizar_fecha_iso

DIR_ENTREGABLES = RAIZ_CODIGO.parents[1]
WSDL_VENTAS_LOCAL = DIR_ENTREGABLES / "05_API_SOAP" / "ventas.wsdl"
WSDL_MANT_LOCAL = DIR_ENTREGABLES / "05_API_SOAP" / "mantenimiento.wsdl"


class _RespuestaFalsa:
    def __init__(
        self,
        status_code: int,
        cuerpo: str | dict[str, Any] = "",
        content_type: str = "application/json; charset=utf-8",
    ) -> None:
        self.status_code = status_code
        self.ok = 200 <= status_code < 300
        self.headers = {"Content-Type": content_type}
        if isinstance(cuerpo, dict):
            self.text = json.dumps(cuerpo)
        else:
            self.text = cuerpo
        self.content = self.text.encode("utf-8")

    def json(self) -> Any:
        return json.loads(self.text)


class PruebasConfiguracionYFechas(unittest.TestCase):
    def test_lectura_env_y_zona_horaria(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            archivo_env = Path(tmp) / ".env"
            archivo_env.write_text(
                'MOTORED_BASE_URL="http://localhost:8787/"\n'
                "MOTORED_TIMEOUT_SEGUNDOS=20\n"
                "MOTORED_ZONA_HORARIA=-05:00\n"
                "MOTORED_EMAIL=vendedor@motored360.local\n",
                encoding="utf-8",
            )
            cfg = cargar_configuracion(ruta_env=archivo_env)
            self.assertEqual(cfg.base_url, "http://localhost:8787")
            self.assertEqual(cfg.timeout_segundos, 20.0)
            self.assertEqual(cfg.email_defecto, "vendedor@motored360.local")

    def test_normalizar_fecha_iso_agrega_offset(self) -> None:
        zona_colombia = parsear_zona_horaria("-05:00")
        dt = normalizar_fecha_iso("2026-12-15 09:30:00", zona_colombia)
        self.assertIsNotNone(dt.tzinfo)
        self.assertEqual(dt.isoformat(), "2026-12-15T09:30:00-05:00")

        dt_utc = normalizar_fecha_iso("2026-12-15T14:30:00Z", zona_colombia)
        self.assertEqual(dt_utc.tzinfo, timezone.utc)


class PruebasSesionYRest(unittest.TestCase):
    def setUp(self) -> None:
        self.config = cargar_configuracion(base_url_override="http://motored.test")
        self.http = requests.Session()
        self.registro_llamadas: list[dict[str, Any]] = []

        def falso_request(method: str, url: str, **kwargs: Any) -> _RespuestaFalsa:
            self.registro_llamadas.append(
                {
                    "method": method,
                    "url": url,
                    "params": kwargs.get("params"),
                    "json": kwargs.get("json"),
                    "auth": self.http.headers.get("Authorization"),
                }
            )
            if url.endswith("/api/rest/auth"):
                return _RespuestaFalsa(
                    200,
                    {
                        "ok": True,
                        "token": "eyJhbGciOiJIUzI1NiJ9.payload.firma",
                        "tipo": "Bearer",
                        "expiraEn": 3600,
                        "usuario": {
                            "id": "USR-ADMIN-001",
                            "name": "Admin",
                            "email": "admin@motored360.local",
                            "rol": "administrador",
                        },
                    },
                )
            if url.endswith("/api/rest/motocicletas") and method == "GET":
                return _RespuestaFalsa(
                    200,
                    {
                        "ok": True,
                        "datos": [
                            {
                                "id": "MOTO-001",
                                "marca": "Yamaha",
                                "modelo": "MT-03",
                                "cilindraje": 321,
                                "anio": 2026,
                                "precio": 28500000,
                                "existencias": 4,
                                "estado": "disponible",
                            }
                        ],
                    },
                )
            return _RespuestaFalsa(
                403,
                {
                    "ok": False,
                    "error": "No tienes permisos para realizar esta acción.",
                    "codigo": "SIN_PERMISO",
                },
            )

        self.http.request = falso_request  # type: ignore[method-assign]
        self.sesion = SesionMotored(self.config, http=self.http)
        self.rest = ServicioRestMotored(self.sesion)

    def test_login_bearer_y_filtro_booleano_minusculas(self) -> None:
        usuario = self.sesion.iniciar_sesion("admin@motored360.local", "Motored360!")
        self.assertEqual(usuario.rol, "administrador")
        self.assertEqual(
            self.http.headers.get("Authorization"),
            "Bearer eyJhbGciOiJIUzI1NiJ9.payload.firma",
        )

        motos = self.rest.listar_motocicletas(marca="Yamaha", disponible=True)
        self.assertEqual(len(motos), 1)
        ultima = self.registro_llamadas[-1]
        self.assertEqual(ultima["params"], {"marca": "Yamaha", "disponible": "true"})
        self.assertTrue(str(ultima["auth"]).startswith("Bearer "))

    def test_error_rest_conserva_codigo_y_estado(self) -> None:
        with self.assertRaises(ErrorRestMotored) as ctx:
            self.rest.listar_clientes()
        self.assertEqual(ctx.exception.estado_http, 403)
        self.assertEqual(ctx.exception.codigo, "SIN_PERMISO")


class PruebasSoapConWsdlReal(unittest.TestCase):
    def setUp(self) -> None:
        self.config = cargar_configuracion(base_url_override="http://motored.test")
        self.http = requests.Session()
        self.http.headers["Authorization"] = "Bearer token.prueba.jwt"
        self.xml_enviado: list[str] = []
        self.modo_fault = False

        def falso_post(url: str, data: Any = None, headers: Any = None, **kwargs: Any) -> _RespuestaFalsa:
            cuerpo_xml = data.decode("utf-8") if isinstance(data, bytes) else str(data)
            self.xml_enviado.append(cuerpo_xml)

            if self.modo_fault:
                return _RespuestaFalsa(
                    500,
                    (
                        '<?xml version="1.0" encoding="UTF-8"?>'
                        '<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" '
                        'xmlns:m="http://motored360.local/soap/ventas">'
                        "<soap:Body><soap:Fault>"
                        "<faultcode>soap:Client</faultcode>"
                        "<faultstring>Existencias insuficientes.</faultstring>"
                        "<detail><m:error>"
                        "<m:codigo>STOCK_INSUFICIENTE</m:codigo>"
                        "<m:estadoHttp>409</m:estadoHttp>"
                        "</m:error></detail>"
                        "</soap:Fault></soap:Body></soap:Envelope>"
                    ),
                    content_type="text/xml; charset=utf-8",
                )

            if url.endswith("/api/soap/ventas"):
                return _RespuestaFalsa(
                    200,
                    (
                        '<?xml version="1.0" encoding="UTF-8"?>'
                        '<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" '
                        'xmlns:m="http://motored360.local/soap/ventas">'
                        "<soap:Body><m:RegistrarVentaResponse><m:venta>"
                        "<m:id>VNT-001</m:id>"
                        "<m:clienteId>CLI-1001</m:clienteId>"
                        "<m:vendedorId>USR-ADMIN-001</m:vendedorId>"
                        "<m:fecha>2026-12-06T21:00:00.000Z</m:fecha>"
                        "<m:estado>confirmada</m:estado>"
                        "<m:total>28500000.00</m:total>"
                        "<m:detalles><m:detalle>"
                        "<m:id>DET-001</m:id>"
                        "<m:motocicletaId>MOTO-001</m:motocicletaId>"
                        "<m:cantidad>1</m:cantidad>"
                        "<m:precioUnitario>28500000.00</m:precioUnitario>"
                        "<m:subtotal>28500000.00</m:subtotal>"
                        "</m:detalle></m:detalles>"
                        "</m:venta></m:RegistrarVentaResponse></soap:Body></soap:Envelope>"
                    ),
                    content_type="text/xml; charset=utf-8",
                )

            return _RespuestaFalsa(
                200,
                (
                    '<?xml version="1.0" encoding="UTF-8"?>'
                    '<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" '
                    'xmlns:m="http://motored360.local/soap/mantenimiento">'
                    "<soap:Body><m:AgendarCitaResponse><m:cita>"
                    "<m:id>CIT-001</m:id>"
                    "<m:clienteId>CLI-1001</m:clienteId>"
                    "<m:motocicletaId>MOTO-001</m:motocicletaId>"
                    "<m:tecnicoId>USR-ADMIN-001</m:tecnicoId>"
                    "<m:fechaProgramada>2026-12-15T09:00:00.000Z</m:fechaProgramada>"
                    "<m:estado>programada</m:estado>"
                    "<m:observaciones>Revisión inicial</m:observaciones>"
                    "<m:creadoEn>2026-12-06T21:00:00.000Z</m:creadoEn>"
                    "<m:actualizadoEn>2026-12-06T21:00:00.000Z</m:actualizadoEn>"
                    "</m:cita></m:AgendarCitaResponse></soap:Body></soap:Envelope>"
                ),
                content_type="text/xml; charset=utf-8",
            )

        self.http.post = falso_post  # type: ignore[method-assign]
        self.sesion = SesionMotored(self.config, http=self.http)
        self.soap = ServicioSoapMotored(
            self.sesion,
            wsdl_ventas_override=WSDL_VENTAS_LOCAL,
            wsdl_mantenimiento_override=WSDL_MANT_LOCAL,
        )

    def test_registrar_venta_y_agendar_cita_desde_wsdl(self) -> None:
        venta = self.soap.registrar_venta(
            cliente_id="CLI-1001",
            items=[{"motocicletaId": "MOTO-001", "cantidad": 1}],
        )
        self.assertEqual(venta["id"], "VNT-001")
        self.assertEqual(venta["estado"], "confirmada")
        self.assertEqual(len(venta["detalles"]), 1)
        self.assertIn("RegistrarVenta", self.xml_enviado[-1])

        cita = self.soap.agendar_cita(
            cliente_id="CLI-1001",
            motocicleta_id="MOTO-001",
            fecha_programada=datetime(2026, 12, 15, 9, 0, tzinfo=timezone.utc),
            observaciones="Revisión inicial",
        )
        self.assertEqual(cita["id"], "CIT-001")
        self.assertEqual(cita["estado"], "programada")
        self.assertIn("AgendarCita", self.xml_enviado[-1])

    def test_extraccion_de_soap_fault(self) -> None:
        self.modo_fault = True
        with self.assertRaises(ErrorSoapMotored) as ctx:
            self.soap.registrar_venta(
                cliente_id="CLI-1001",
                items=[{"motocicletaId": "MOTO-001", "cantidad": 99}],
            )
        self.assertEqual(ctx.exception.codigo, "STOCK_INSUFICIENTE")
        self.assertEqual(ctx.exception.estado_http, 409)

    def test_inspeccion_operaciones_wsdl(self) -> None:
        contratos = self.soap.inspeccionar_contratos()
        self.assertEqual(
            contratos["ventas"],
            ["RegistrarVenta", "ConsultarVenta", "ListarVentasPorCliente", "AnularVenta"],
        )
        self.assertEqual(
            contratos["mantenimiento"],
            ["AgendarCita", "RegistrarServicio", "ActualizarEstado", "ConsultarHistorial"],
        )


if __name__ == "__main__":
    unittest.main()
