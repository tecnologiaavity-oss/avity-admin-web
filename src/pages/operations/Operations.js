import { useState } from "react";

const initialOperations = [
  {
    id: 1,
    category: "Consulta",
    patient: "Mariana Silva",
    partner: "Clínica Prime Saúde",
    service: "Clínico geral",
    value: "R$ 180,00",
    status: "Confirmado",
    priority: "Normal",
    origin: "Avity Negocia",
    time: "Hoje · 15:30",
  },
  {
    id: 2,
    category: "Exame",
    patient: "Carlos Augusto",
    partner: "VidaLab Diagnósticos",
    service: "Hemograma + Glicemia",
    value: "R$ 118,00",
    status: "Aguardando aceite",
    priority: "Urgência",
    origin: "Busca por laboratório",
    time: "Hoje · 16:00",
  },
  {
    id: 3,
    category: "Check-in",
    patient: "Fernanda Lima",
    partner: "Alpha Fit Club",
    service: "Plano R$ 99,90",
    value: "Repasse automático",
    status: "Realizado",
    priority: "Normal",
    origin: "QR Code",
    time: "Hoje · 08:12",
  },
  {
    id: 4,
    category: "Contraproposta",
    patient: "João Martins",
    partner: "Clínica Prime Saúde",
    service: "Dermatologia",
    value: "R$ 230,00",
    status: "Em negociação",
    priority: "Normal",
    origin: "Avity Negocia",
    time: "Amanhã · 10:00",
  },
];

export default function Operations() {
  const [operations, setOperations] = useState(initialOperations);
  const [filter, setFilter] = useState("Todos");
  const [selected, setSelected] = useState(null);

  const filtered =
    filter === "Todos"
      ? operations
      : operations.filter((item) => item.category === filter);

  function updateStatus(id, status) {
    setOperations((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  }

  return (
    <div>
      <div className="page-title">
        <h2>Operações</h2>
        <p>Monitore consultas, exames, urgências, check-ins e negociações da plataforma.</p>
      </div>

      <div className="grid">
        <div className="card stat">
          <span>Operações hoje</span>
          <strong>284</strong>
        </div>

        <div className="card stat">
          <span>Urgências abertas</span>
          <strong>12</strong>
        </div>

        <div className="card stat">
          <span>Negociações ativas</span>
          <strong>43</strong>
        </div>
      </div>

      <div className="filters">
        {["Todos", "Consulta", "Exame", "Check-in", "Contraproposta"].map((item) => (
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
        {filtered.map((item) => (
          <div className="card request-card" key={item.id}>
            <div className="request-header">
              <div>
                <h3>{item.category}</h3>
                <p>{item.patient} · {item.partner}</p>
              </div>

              <span
                className={`badge ${
                  item.priority === "Urgência"
                    ? "danger"
                    : item.status === "Realizado" || item.status === "Confirmado"
                    ? "success"
                    : "warning"
                }`}
              >
                {item.priority === "Urgência" ? "Urgência" : item.status}
              </span>
            </div>

            <div className="details">
              <div>
                <span>Serviço</span>
                <strong>{item.service}</strong>
              </div>

              <div>
                <span>Valor</span>
                <strong>{item.value}</strong>
              </div>

              <div>
                <span>Origem</span>
                <strong>{item.origin}</strong>
              </div>

              <div>
                <span>Horário</span>
                <strong>{item.time}</strong>
              </div>
            </div>

            <div className="actions">
              <button
                className="admin-button"
                onClick={() => updateStatus(item.id, "Confirmado")}
              >
                Confirmar
              </button>

              <button
                className="admin-button secondary"
                onClick={() => updateStatus(item.id, "Em andamento")}
              >
                Em andamento
              </button>

              <button
                className="admin-button dark"
                onClick={() => updateStatus(item.id, "Revisão manual")}
              >
                Revisão manual
              </button>

              <button
                className="admin-button danger"
                onClick={() => updateStatus(item.id, "Cancelado")}
              >
                Cancelar
              </button>

              <button
                className="admin-button outline"
                onClick={() => setSelected(item)}
              >
                Ver operação
              </button>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>{selected.category}</h3>
            <p>{selected.patient} · {selected.partner}</p>

            <div className="modal-grid">
              <div>
                <span>Paciente</span>
                <strong>{selected.patient}</strong>
              </div>

              <div>
                <span>Parceiro</span>
                <strong>{selected.partner}</strong>
              </div>

              <div>
                <span>Serviço</span>
                <strong>{selected.service}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>{selected.status}</strong>
              </div>

              <div>
                <span>Origem</span>
                <strong>{selected.origin}</strong>
              </div>

              <div>
                <span>Horário</span>
                <strong>{selected.time}</strong>
              </div>
            </div>

            <div className="modal-warning">
              <strong>Controle operacional</strong>
              <p>
                Use revisão manual quando houver divergência de valor, falha de aceite,
                urgência sem parceiro disponível ou conflito entre paciente e parceiro.
              </p>
            </div>

            <button className="admin-button" onClick={() => setSelected(null)}>
              Fechar operação
            </button>
          </div>
        </div>
      )}
    </div>
  );
}