import { useState } from 'react';
import clsx from 'clsx';
import { Activity, Code2, ShieldCheck, ArrowRightLeft } from 'lucide-react';

type Protocolo = 'rest' | 'soap' | 'orquestacion';

interface HealthResponse {
  ok: boolean;
  servicio: string;
  estado: string;
  timestamp: string;
  stack: string[];
}

const EJEMPLOS: Record<
  Protocolo,
  {
    titulo: string;
    endpoint: string;
    formato: string;
    payload: string;
  }
> = {
  rest: {
    titulo: 'API REST · Consulta de Inventario (JSON)',
    endpoint: 'GET /api/rest/motocicletas?disponible=true',
    formato: 'application/json',
    payload: JSON.stringify(
      {
        ok: true,
        total: 2,
        data: [
          {
            id: 'MOTO-001',
            marca: 'Yamaha',
            modelo: 'MT-03',
            cilindraje: 321,
            anio: 2026,
            precio: 28500000,
            existencias: 4,
            disponible: true,
          },
          {
            id: 'MOTO-002',
            marca: 'Suzuki',
            modelo: 'Gixxer 250',
            cilindraje: 249,
            anio: 2026,
            precio: 16900000,
            existencias: 6,
            disponible: true,
          },
        ],
      },
      null,
      2
    ),
  },
  soap: {
    titulo: 'Servicio SOAP · Registro de Venta (XML + WSDL)',
    endpoint: 'POST /api/soap/ventas  (Contrato: /api/soap/ventas?wsdl)',
    formato: 'text/xml; charset=utf-8',
    payload: `<?xml version="1.0" encoding="UTF-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
               xmlns:m="http://motored360.local/soap/ventas">
  <soap:Body>
    <m:RegistrarVentaRequest>
      <m:clienteId>CLI-1045</m:clienteId>
      <m:motocicletaId>MOTO-001</m:motocicletaId>
      <m:cantidad>1</m:cantidad>
    </m:RegistrarVentaRequest>
  </soap:Body>
</soap:Envelope>`,
  },
  orquestacion: {
    titulo: 'Capa de Integración · Flujo Orquestado de Venta',
    endpoint: 'Fachada + Adaptador (SOAP ↔ REST) + Orquestador',
    formato: 'Secuencia transaccional',
    payload: `1. [Seguridad]    Validar token JWT y rol ("vendedor" | "administrador")
2. [Clientes]     REST GET /api/rest/clientes/CLI-1045 -> Verificar cliente
3. [Inventario]   REST GET /api/rest/motocicletas/MOTO-001 -> Validar stock >= 1
4. [Ventas]       SOAP RegistrarVenta -> Generar orden VNT-2026-001
5. [Inventario]   Descontar existencia atómicamente en Cloudflare D1
6. [Posventa]     SOAP ProgramarAlistamiento -> Crear cita inicial de entrega`,
  },
};

export default function DemoExplorerIsland() {
  const [tab, setTab] = useState<Protocolo>('rest');
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const actual = EJEMPLOS[tab];

  async function probarHealth() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/rest/health');
      if (!res.ok) {
        throw new Error('No se pudo consultar el servicio de salud.');
      }
      const data: HealthResponse = await res.json();
      setHealth(data);
    } catch {
      setErrorMsg('No fue posible conectar con /api/rest/health en este momento.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="explorador"
      aria-labelledby="explorador-titulo"
      className="flex flex-col gap-5 border-t border-border-subtle py-10"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <h2 id="explorador-titulo" className="text-xl font-semibold tracking-tight text-text-primary">
            Explorador Interactivo de Servicios (Demo Base)
          </h2>
          <p className="text-sm text-text-secondary">
            Isla React 19 para comparar contratos REST/JSON, SOAP/XML y verificar el endpoint en vivo.
          </p>
        </div>

        <button
          type="button"
          onClick={probarHealth}
          disabled={loading}
          className={clsx(
            'inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-control)] border border-border-strong px-4 py-2.5 text-sm font-medium transition-colors duration-150 cursor-pointer',
            loading
              ? 'bg-surface-elevated text-text-secondary opacity-70'
              : 'bg-brand-primary text-text-inverted hover:bg-brand-primary/90'
          )}
        >
          <Activity className="size-4" aria-hidden="true" />
          {loading ? 'Consultando...' : 'Probar /api/rest/health en vivo'}
        </button>
      </div>

      {health && (
        <div
          role="status"
          className="rounded-[var(--radius-card)] border border-status-success/40 bg-status-success/10 p-4 text-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-status-success">
              Respuesta en vivo 200 OK · {health.servicio}
            </span>
            <span className="font-mono text-xs text-text-secondary">{health.timestamp}</span>
          </div>
          <p className="mt-1 font-mono text-xs text-text-primary">
            Estado: {health.estado} · Stack: {health.stack.join(' · ')}
          </p>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="rounded-[var(--radius-card)] border border-status-warning/40 bg-status-warning/10 p-4 text-sm text-status-warning"
        >
          {errorMsg}
        </div>
      )}

      <div className="rounded-[var(--radius-card)] border border-border-subtle bg-surface-card p-4 sm:p-5">
        <div role="tablist" aria-label="Protocolos y flujo SOA" className="flex flex-wrap gap-2 border-b border-border-subtle pb-4">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'rest'}
            onClick={() => setTab('rest')}
            className={clsx(
              'inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-control)] px-3.5 text-sm font-medium transition-colors cursor-pointer',
              tab === 'rest'
                ? 'border border-border-strong bg-surface-elevated text-text-primary'
                : 'text-text-secondary hover:text-text-primary'
            )}
          >
            <Code2 className="size-4" aria-hidden="true" />
            REST (JSON)
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === 'soap'}
            onClick={() => setTab('soap')}
            className={clsx(
              'inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-control)] px-3.5 text-sm font-medium transition-colors cursor-pointer',
              tab === 'soap'
                ? 'border border-border-strong bg-surface-elevated text-text-primary'
                : 'text-text-secondary hover:text-text-primary'
            )}
          >
            <ArrowRightLeft className="size-4" aria-hidden="true" />
            SOAP (XML)
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === 'orquestacion'}
            onClick={() => setTab('orquestacion')}
            className={clsx(
              'inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-control)] px-3.5 text-sm font-medium transition-colors cursor-pointer',
              tab === 'orquestacion'
                ? 'border border-border-strong bg-surface-elevated text-text-primary'
                : 'text-text-secondary hover:text-text-primary'
            )}
          >
            <ShieldCheck className="size-4" aria-hidden="true" />
            Orquestación SOA
          </button>
        </div>

        <div role="tabpanel" className="mt-4 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-text-primary">{actual.titulo}</h3>
            <span className="font-mono text-xs text-text-secondary">{actual.formato}</span>
          </div>
          <p className="rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas px-3 py-2 font-mono text-xs text-text-primary">
            {actual.endpoint}
          </p>
          <pre className="overflow-x-auto rounded-[var(--radius-control)] border border-border-subtle bg-surface-canvas p-4 font-mono text-xs leading-relaxed text-text-primary">
            <code>{actual.payload}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
