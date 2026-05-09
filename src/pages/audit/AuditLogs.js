import { useState } from "react";

const initialLogs = [
  {
    id: 1,
    admin: "Nicolas Rocha",
    role: "Super Admin",
    action: "Aprovou parceiro",
    target: "Clínica Prime Saúde",
    module: "Parceiros",
    risk: "Baixo",
    ip: "192.168.0.14",
    device: "Chrome · Windows",
    time: "Hoje · 09:42",
  },
  {
    id: 2,
    admin: "Amanda Ferreira",
    role: "Financeiro",
    action: "Bloqueou saque",
    target: "Alpha Fit Club",
    module: "Financeiro",
    risk: "Alto",
    ip: "192.168.0.22",
    device: "Edge · Windows",
    time: "Hoje · 08:55",
  },
  {
    id: 3,
    admin: "Carlos Mendes",
    role: "Operacional",
    action: "Cancelou operação",
    target: "Consulta · João Martins",
    module: "Operações",
    risk: "Médio",
    ip: "192.168.0.31",
    device: "Chrome · MacOS",
    time: "Ontem · 22:14",
  },
];

export default function AuditLogs() {
  const [logs] = useState(initialLogs);
  const [filter, setFilter] = useState("Todos");
  const [selected, setSelected] = useState(null);

  const filtered =
    filter === "Todos" ? logs : logs.filter((log) => log.module === filter);

  return (
    <div>
      <div className="page-title">
        <h2>Auditoria</h2>
        <p>Rastreamento de ações sensíveis, segurança e compliance da plataforma.</p>
      </div>

      <div className="grid">
        <div className="card stat">
          <span>Ações registradas hoje</span>
          <strong>142</strong>
        </div>

        <div className="card stat">
          <span>Ações críticas</span>
          <strong>9</strong>
        </div>

        <div className="card stat">
          <span>Alertas de risco</span>
          <strong>4</strong>
        </div>
      </div>

      <div className="filters">
        {["Todos", "Parceiros", "Financeiro", "Operações", "Usuários"].map((item) => (
          <button
            key={item}
            className={`filter-button ${filter === item ? "active" : ""}`}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="requests">
        {filtered.map((log) => (
          <div className="card request-card" key={log.id}>
            <div className="request-header">
              <div>
                <h3>{log.action}</h3>
                <p>{log.admin} · {log.role}</p>
              </div>

              <span
                className={`badge ${
                  log.risk === "Alto"
                    ? "danger"
                    : log.risk === "Médio"
                    ? "warning"
                    : "success"
                }`}
              >
                Risco {log.risk}
              </span>
            </div>

            <div className="details">
              <div>
                <span>Alvo</span>
                <strong>{log.target}</strong>
              </div>

              <div>
                <span>Módulo</span>
                <strong>{log.module}</strong>
              </div>

              <div>
                <span>IP</span>
                <strong>{log.ip}</strong>
              </div>

              <div>
                <span>Horário</span>
                <strong>{log.time}</strong>
              </div>
            </div>

            <div className="docs">
              <div>
                <span>Dispositivo</span>
                <p>{log.device}</p>
              </div>

              <div>
                <span>Registro</span>
                <p>Ação sensível registrada para rastreabilidade e compliance.</p>
              </div>
            </div>

            <div className="actions">
              <button className="admin-button outline" onClick={() => setSelected(log)}>
                Ver log completo
              </button>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>Log de auditoria</h3>
            <p>{selected.action}</p>

            <div className="modal-grid">
              <div>
                <span>Administrador</span>
                <strong>{selected.admin}</strong>
              </div>

              <div>
                <span>Cargo</span>
                <strong>{selected.role}</strong>
              </div>

              <div>
                <span>Ação</span>
                <strong>{selected.action}</strong>
              </div>

              <div>
                <span>Alvo</span>
                <strong>{selected.target}</strong>
              </div>

              <div>
                <span>IP</span>
                <strong>{selected.ip}</strong>
              </div>

              <div>
                <span>Dispositivo</span>
                <strong>{selected.device}</strong>
              </div>
            </div>

            <div className="modal-warning">
              <strong>Registro imutável</strong>
              <p>
                Em produção, este log não deve ser editável ou removível pelo painel.
                Ele deve ser armazenado com data, IP, usuário, ação, payload anterior
                e payload novo.
              </p>
            </div>

            <button className="admin-button" onClick={() => setSelected(null)}>
              Fechar log
            </button>
          </div>
        </div>
      )}
    </div>
  );
}