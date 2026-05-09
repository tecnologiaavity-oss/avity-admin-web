import { useState } from "react";

const initialPartners = [
  {
    id: 1,
    name: "Clínica Prime Saúde",
    type: "Clínica",
    city: "São Paulo · SP",
    cnpj: "12.345.678/0001-90",
    status: "Ativo",
    online: true,
    wallet: "R$ 8.420,00",
    services: "Consultas, urgência, Avity Negocia",
    documents: "Completo",
  },
  {
    id: 2,
    name: "VidaLab Diagnósticos",
    type: "Laboratório",
    city: "Campinas · SP",
    cnpj: "44.222.111/0001-70",
    status: "Ativo",
    online: true,
    wallet: "R$ 3.180,00",
    services: "Exames, coleta domiciliar, urgência",
    documents: "Completo",
  },
  {
    id: 3,
    name: "Alpha Fit Club",
    type: "Academia",
    city: "Santos · SP",
    cnpj: "88.120.310/0001-22",
    status: "Suspenso",
    online: false,
    wallet: "R$ 1.240,00",
    services: "Check-in, planos, aulas",
    documents: "Pendente",
  },
];

export default function Partners() {
  const [partners, setPartners] = useState(initialPartners);
  const [filter, setFilter] = useState("Todos");
  const [selected, setSelected] = useState(null);

  const filtered =
    filter === "Todos"
      ? partners
      : partners.filter((partner) => partner.type === filter);

  function updateStatus(id, status) {
    setPartners((prev) =>
      prev.map((partner) =>
        partner.id === id
          ? {
              ...partner,
              status,
              online: status === "Ativo",
            }
          : partner
      )
    );
  }

  return (
    <div>
      <div className="page-title">
        <h2>Parceiros</h2>
        <p>Gerencie clínicas, laboratórios e academias aprovadas na Avity.</p>
      </div>

      <div className="filters">
        {["Todos", "Clínica", "Laboratório", "Academia"].map((item) => (
          <button
            key={item}
            className={`filter-button ${filter === item ? "active" : ""}`}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="partners-grid">
        {filtered.map((partner) => (
          <div className="card partner-card" key={partner.id}>
            <div className="request-header">
              <div>
                <h3>{partner.name}</h3>
                <p>{partner.type} · {partner.city}</p>
              </div>

              <span
                className={`badge ${
                  partner.status === "Ativo"
                    ? "success"
                    : partner.status === "Suspenso"
                    ? "warning"
                    : "danger"
                }`}
              >
                {partner.status}
              </span>
            </div>

            <div className="partner-status-line">
              <span className={partner.online ? "online-dot" : "offline-dot"} />
              <strong>{partner.online ? "Online agora" : "Offline"}</strong>
            </div>

            <div className="details">
              <div>
                <span>CNPJ</span>
                <strong>{partner.cnpj}</strong>
              </div>

              <div>
                <span>Carteira</span>
                <strong>{partner.wallet}</strong>
              </div>

              <div>
                <span>Serviços</span>
                <strong>{partner.services}</strong>
              </div>

              <div>
                <span>Documentos</span>
                <strong>{partner.documents}</strong>
              </div>
            </div>

            <div className="actions">
              <button className="admin-button" onClick={() => updateStatus(partner.id, "Ativo")}>
                Reativar
              </button>

              <button className="admin-button dark" onClick={() => updateStatus(partner.id, "Suspenso")}>
                Suspender
              </button>

              <button className="admin-button danger" onClick={() => updateStatus(partner.id, "Bloqueado")}>
                Bloquear
              </button>

              <button className="admin-button outline" onClick={() => setSelected(partner)}>
                Ver perfil
              </button>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>{selected.name}</h3>
            <p>{selected.type} · {selected.city}</p>

            <div className="modal-grid">
              <div>
                <span>CNPJ</span>
                <strong>{selected.cnpj}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>{selected.status}</strong>
              </div>

              <div>
                <span>Carteira</span>
                <strong>{selected.wallet}</strong>
              </div>

              <div>
                <span>Online</span>
                <strong>{selected.online ? "Sim" : "Não"}</strong>
              </div>

              <div>
                <span>Serviços / planos</span>
                <strong>{selected.services}</strong>
              </div>

              <div>
                <span>Documentos</span>
                <strong>{selected.documents}</strong>
              </div>
            </div>

            <div className="modal-warning">
              <strong>Ações sensíveis</strong>
              <p>
                Bloquear ou suspender um parceiro impede que ele apareça no app dos pacientes
                e pode interromper recebimentos, negociações e check-ins.
              </p>
            </div>

            <button className="admin-button" onClick={() => setSelected(null)}>
              Fechar perfil
            </button>
          </div>
        </div>
      )}
    </div>
  );
}