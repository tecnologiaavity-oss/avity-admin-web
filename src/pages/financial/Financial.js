import { useState } from "react";

const initialWithdraws = [
  {
    id: 1,
    partner: "Clínica Prime Saúde",
    type: "Clínica",
    value: "R$ 2.430,80",
    cnpj: "12.345.678/0001-90",
    pix: "12.345.678/0001-90",
    bank: "Banco Inter",
    status: "Pendente",
    risk: "Baixo",
  },
  {
    id: 2,
    partner: "VidaLab Diagnósticos",
    type: "Laboratório",
    value: "R$ 5.820,00",
    cnpj: "44.222.111/0001-70",
    pix: "44.222.111/0001-70",
    bank: "Itaú",
    status: "Em análise",
    risk: "Médio",
  },
  {
    id: 3,
    partner: "Alpha Fit Club",
    type: "Academia",
    value: "R$ 1.180,40",
    cnpj: "88.120.310/0001-22",
    pix: "CPF informado",
    bank: "Nubank",
    status: "Bloqueado",
    risk: "Alto",
  },
];

export default function Financial() {
  const [withdraws, setWithdraws] = useState(initialWithdraws);
  const [selected, setSelected] = useState(null);

  function updateStatus(id, status) {
    setWithdraws((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  }

  return (
    <div>
      <div className="page-title">
        <h2>Financeiro</h2>
        <p>Controle de carteiras, saques, repasses, Pix CNPJ e risco financeiro.</p>
      </div>

      <div className="grid">
        <div className="card stat">
          <span>Saldo em carteiras</span>
          <strong>R$ 184.920</strong>
        </div>

        <div className="card stat">
          <span>Saques pendentes</span>
          <strong>R$ 38.420</strong>
        </div>

        <div className="card stat">
          <span>Receita da plataforma</span>
          <strong>R$ 72.890</strong>
        </div>
      </div>

      <div className="page-title compact">
        <h2>Solicitações de saque</h2>
        <p>Valide titularidade, CNPJ, Pix e risco antes de liberar o pagamento.</p>
      </div>

      <div className="requests">
        {withdraws.map((item) => (
          <div className="card request-card" key={item.id}>
            <div className="request-header">
              <div>
                <h3>{item.partner}</h3>
                <p>{item.type} · {item.bank}</p>
              </div>

              <span
                className={`badge ${
                  item.risk === "Alto"
                    ? "danger"
                    : item.risk === "Médio"
                    ? "warning"
                    : "success"
                }`}
              >
                Risco {item.risk}
              </span>
            </div>

            <div className="details">
              <div>
                <span>Valor solicitado</span>
                <strong>{item.value}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>{item.status}</strong>
              </div>

              <div>
                <span>CNPJ do cadastro</span>
                <strong>{item.cnpj}</strong>
              </div>

              <div>
                <span>Pix informado</span>
                <strong>{item.pix}</strong>
              </div>
            </div>

            {item.pix !== item.cnpj && (
              <div className="modal-warning inline-warning">
                <strong>Inconsistência detectada</strong>
                <p>Pix informado não corresponde ao CNPJ do cadastro.</p>
              </div>
            )}

            <div className="actions">
              <button
                className="admin-button"
                onClick={() => updateStatus(item.id, "Aprovado para pagamento")}
              >
                Aprovar saque
              </button>

              <button
                className="admin-button secondary"
                onClick={() => updateStatus(item.id, "Correção solicitada")}
              >
                Solicitar correção
              </button>

              <button
                className="admin-button danger"
                onClick={() => updateStatus(item.id, "Bloqueado")}
              >
                Bloquear saque
              </button>

              <button
                className="admin-button outline"
                onClick={() => setSelected(item)}
              >
                Ver análise
              </button>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>Análise financeira</h3>
            <p>{selected.partner}</p>

            <div className="modal-grid">
              <div>
                <span>Valor</span>
                <strong>{selected.value}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>{selected.status}</strong>
              </div>

              <div>
                <span>CNPJ</span>
                <strong>{selected.cnpj}</strong>
              </div>

              <div>
                <span>Pix</span>
                <strong>{selected.pix}</strong>
              </div>
            </div>

            <div className="modal-warning">
              <strong>Checklist obrigatório</strong>
              <p>
                Confirmar se a conta bancária, titularidade e chave Pix pertencem ao mesmo
                CNPJ cadastrado. Em caso de divergência, bloquear saque e solicitar correção.
              </p>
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