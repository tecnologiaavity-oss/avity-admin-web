import { useState } from "react";

const initialUsers = [
  {
    id: 1,
    name: "Nicolas Rocha",
    role: "Super Admin",
    email: "master@avity.com",
    status: "Ativo",
    permissions: [
      "Financeiro",
      "Operações",
      "Parceiros",
      "Auditoria",
      "Usuários",
    ],
    lastAccess: "Hoje · 09:12",
  },
  {
    id: 2,
    name: "Amanda Ferreira",
    role: "Financeiro",
    email: "financeiro@avity.com",
    status: "Ativo",
    permissions: [
      "Carteiras",
      "Saques",
      "Repasses",
    ],
    lastAccess: "Hoje · 08:41",
  },
  {
    id: 3,
    name: "Carlos Mendes",
    role: "Operacional",
    email: "operacoes@avity.com",
    status: "Suspenso",
    permissions: [
      "Consultas",
      "Urgências",
      "Negociações",
    ],
    lastAccess: "Ontem · 22:14",
  },
];

export default function Users() {
  const [users, setUsers] = useState(initialUsers);
  const [selected, setSelected] = useState(null);

  function updateStatus(id, status) {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id
          ? { ...user, status }
          : user
      )
    );
  }

  return (
    <div>
      <div className="page-title">
        <h2>Usuários administrativos</h2>
        <p>
          Controle gestores, colaboradores, permissões e segurança da plataforma.
        </p>
      </div>

      <div className="grid">
        <div className="card stat">
          <span>Administradores ativos</span>
          <strong>18</strong>
        </div>

        <div className="card stat">
          <span>Usuários suspensos</span>
          <strong>3</strong>
        </div>

        <div className="card stat">
          <span>Ações críticas hoje</span>
          <strong>42</strong>
        </div>
      </div>

      <div className="actions" style={{ marginBottom: 24 }}>
        <button className="admin-button">
          Criar administrador
        </button>

        <button className="admin-button secondary">
          Gerenciar permissões
        </button>
      </div>

      <div className="requests">
        {users.map((user) => (
          <div className="card request-card" key={user.id}>
            <div className="request-header">
              <div>
                <h3>{user.name}</h3>
                <p>{user.role} · {user.email}</p>
              </div>

              <span
                className={`badge ${
                  user.status === "Ativo"
                    ? "success"
                    : user.status === "Suspenso"
                    ? "warning"
                    : "danger"
                }`}
              >
                {user.status}
              </span>
            </div>

            <div className="details">
              <div>
                <span>Cargo</span>
                <strong>{user.role}</strong>
              </div>

              <div>
                <span>Último acesso</span>
                <strong>{user.lastAccess}</strong>
              </div>
            </div>

            <div className="docs">
              <div>
                <span>Permissões</span>
                <p>{user.permissions.join(", ")}</p>
              </div>

              <div>
                <span>Segurança</span>
                <p>
                  MFA ativo · Sessão monitorada · Logs habilitados
                </p>
              </div>
            </div>

            <div className="actions">
              <button
                className="admin-button"
                onClick={() => updateStatus(user.id, "Ativo")}
              >
                Reativar
              </button>

              <button
                className="admin-button dark"
                onClick={() => updateStatus(user.id, "Suspenso")}
              >
                Suspender
              </button>

              <button
                className="admin-button danger"
                onClick={() => updateStatus(user.id, "Bloqueado")}
              >
                Bloquear
              </button>

              <button
                className="admin-button outline"
                onClick={() => setSelected(user)}
              >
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
            <p>{selected.role}</p>

            <div className="modal-grid">
              <div>
                <span>E-mail</span>
                <strong>{selected.email}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>{selected.status}</strong>
              </div>

              <div>
                <span>Último acesso</span>
                <strong>{selected.lastAccess}</strong>
              </div>

              <div>
                <span>Permissões</span>
                <strong>{selected.permissions.join(", ")}</strong>
              </div>
            </div>

            <div className="modal-warning">
              <strong>Área sensível</strong>

              <p>
                Administradores possuem acesso a ações críticas da plataforma.
                Toda ação deve ser registrada em logs de auditoria e monitoramento.
              </p>
            </div>

            <button
              className="admin-button"
              onClick={() => setSelected(null)}
            >
              Fechar perfil
            </button>
          </div>
        </div>
      )}
    </div>
  );
}