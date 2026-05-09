import { useState } from "react";

const initialRequests = [
  {
    id: 1,
    name: "Clínica Prime Saúde",
    type: "Clínica",
    cnpj: "12.345.678/0001-90",
    city: "São Paulo · SP",
    responsible: "Dra. Mariana Alves",
    phone: "(11) 99922-1000",
    email: "contato@prime.com",
    status: "Em análise",
    risk: "Baixo",
    documents: ["CNPJ", "Contrato Social", "Alvará"],
    missing: ["Comprovante bancário"],
  },
  {
    id: 2,
    name: "VidaLab Diagnósticos",
    type: "Laboratório",
    cnpj: "44.222.111/0001-70",
    city: "Campinas · SP",
    responsible: "Carlos Mendes",
    phone: "(19) 98888-4400",
    email: "admin@vidalab.com",
    status: "Pendente",
    risk: "Médio",
    documents: ["CNPJ", "Responsável técnico"],
    missing: ["Alvará", "Pix CNPJ"],
  },
  {
    id: 3,
    name: "Alpha Fit Club",
    type: "Academia",
    cnpj: "88.120.310/0001-22",
    city: "Santos · SP",
    responsible: "Fernanda Costa",
    phone: "(13) 97777-9000",
    email: "gestao@alphafit.com",
    status: "Correção solicitada",
    risk: "Alto",
    documents: ["CNPJ"],
    missing: ["Contrato Social", "Endereço", "Conta bancária"],
  },
];

export default function PartnerRequests() {
  const [requests, setRequests] = useState(initialRequests);
  const [selected, setSelected] = useState(null);

  function updateStatus(id, status) {
    setRequests((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  }

  return (
    <div>
      <div className="page-title">
        <h2>Solicitações de cadastro</h2>
        <p>Analise documentos, inconsistências e aprove parceiros na plataforma.</p>
      </div>

      <div className="requests">
        {requests.map((item) => (
          <div className="card request-card" key={item.id}>
            <div className="request-header">
              <div>
                <h3>{item.name}</h3>
                <p>{item.type} · {item.city}</p>
              </div>

              <span className={`badge ${item.risk === "Alto" ? "danger" : item.risk === "Médio" ? "warning" : "success"}`}>
                Risco {item.risk}
              </span>
            </div>

            <div className="details">
              <div>
                <span>CNPJ</span>
                <strong>{item.cnpj}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>{item.status}</strong>
              </div>

              <div>
                <span>Responsável</span>
                <strong>{item.responsible}</strong>
              </div>

              <div>
                <span>Contato</span>
                <strong>{item.phone}</strong>
              </div>
            </div>

            <div className="docs">
              <div>
                <span>Documentos enviados</span>
                <p>{item.documents.join(", ")}</p>
              </div>

              <div>
                <span>Faltando / inconsistências</span>
                <p className="danger-text">{item.missing.join(", ")}</p>
              </div>
            </div>

            <div className="actions">
              <button className="admin-button" onClick={() => updateStatus(item.id, "Aprovado")}>
                Aprovar
              </button>

              <button className="admin-button secondary" onClick={() => updateStatus(item.id, "Correção solicitada")}>
                Solicitar correção
              </button>

              <button className="admin-button danger" onClick={() => updateStatus(item.id, "Reprovado")}>
                Reprovar
              </button>

              <button className="admin-button dark" onClick={() => updateStatus(item.id, "Suspenso")}>
                Suspender
              </button>

              <button className="admin-button outline" onClick={() => setSelected(item)}>
                Ver detalhes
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
                <span>E-mail</span>
                <strong>{selected.email}</strong>
              </div>

              <div>
                <span>Responsável</span>
                <strong>{selected.responsible}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>{selected.status}</strong>
              </div>
            </div>

            <div className="modal-warning">
              <strong>Pontos de atenção</strong>
              <p>{selected.missing.join(", ")}</p>
            </div>

            <button className="admin-button" onClick={() => setSelected(null)}>
              Fechar análise
            </button>
          </div>
        </div>
      )}
    </div>
  );
}