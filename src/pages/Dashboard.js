export default function Dashboard() {
  const stats = [
    ["Solicitações pendentes", "18"],
    ["Parceiros ativos", "342"],
    ["Usuários pacientes", "12.840"],
    ["Saques pendentes", "R$ 38.420"],
    ["GMV mensal", "R$ 842.900"],
    ["Alertas críticos", "6"],
  ];

  return (
    <div>
      <div className="page-title">
        <h2>Visão geral</h2>
        <p>Resumo operacional, financeiro e de risco da plataforma.</p>
      </div>

      <div className="grid">
        {stats.map(([label, value]) => (
          <div className="card stat" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      <div className="card">
        <h3>Alertas importantes</h3>

        <div className="list">
          <div>3 parceiros com documentos vencidos</div>
          <div>2 solicitações com inconsistência de CNPJ</div>
          <div>1 saque aguardando revisão manual</div>
        </div>
      </div>
    </div>
  );
}