import { useState } from "react";

export default function Settings() {
  const [settings, setSettings] = useState({
    platformFee: "12",
    urgentFee: "18",
    gymCommission: "22",
    minWithdraw: "50",
    payoutDays: "2",
    responseTime: "15",
    autoAccept: true,
    counterOffer: true,
    urgency: true,
    maintenance: false,
    openSignup: true,
    newPartners: true,
    globalNotifications: true,
    regions: "São Paulo, Campinas, Santos, ABC Paulista",
  });

  const [plans, setPlans] = useState({
    "39,90": true,
    "69,90": true,
    "99,90": true,
    "129,90": true,
    "169,90": true,
  });

  function update(key, value) {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }

  function togglePlan(plan) {
    setPlans((prev) => ({ ...prev, [plan]: !prev[plan] }));
  }

  return (
    <div>
      <div className="page-title">
        <h2>Configurações globais</h2>
        <p>Controle regras financeiras, operacionais e comerciais da plataforma Avity.</p>
      </div>

      <div className="grid">
        <div className="card stat">
          <span>Taxa plataforma</span>
          <strong>{settings.platformFee}%</strong>
        </div>

        <div className="card stat">
          <span>Saque mínimo</span>
          <strong>R$ {settings.minWithdraw}</strong>
        </div>

        <div className="card stat">
          <span>Repasse</span>
          <strong>D+{settings.payoutDays}</strong>
        </div>
      </div>

      <div className="settings-layout">
        <div className="card settings-card">
          <h3>Financeiro</h3>

          <SettingInput
            label="Taxa padrão da plataforma (%)"
            value={settings.platformFee}
            onChange={(v) => update("platformFee", v)}
          />

          <SettingInput
            label="Taxa de urgência (%)"
            value={settings.urgentFee}
            onChange={(v) => update("urgentFee", v)}
          />

          <SettingInput
            label="Comissão academias (%)"
            value={settings.gymCommission}
            onChange={(v) => update("gymCommission", v)}
          />

          <SettingInput
            label="Saque mínimo (R$)"
            value={settings.minWithdraw}
            onChange={(v) => update("minWithdraw", v)}
          />

          <SettingInput
            label="Prazo de repasse em dias"
            value={settings.payoutDays}
            onChange={(v) => update("payoutDays", v)}
          />
        </div>

        <div className="card settings-card">
          <h3>Operacional</h3>

          <SettingInput
            label="Tempo máximo de resposta do parceiro (min)"
            value={settings.responseTime}
            onChange={(v) => update("responseTime", v)}
          />

          <SwitchRow
            label="Aceite automático habilitado"
            active={settings.autoAccept}
            onClick={() => update("autoAccept", !settings.autoAccept)}
          />

          <SwitchRow
            label="Contraproposta habilitada"
            active={settings.counterOffer}
            onClick={() => update("counterOffer", !settings.counterOffer)}
          />

          <SwitchRow
            label="Urgência habilitada"
            active={settings.urgency}
            onClick={() => update("urgency", !settings.urgency)}
          />
        </div>

        <div className="card settings-card">
          <h3>Plataforma</h3>

          <SwitchRow
            label="Modo manutenção"
            active={settings.maintenance}
            onClick={() => update("maintenance", !settings.maintenance)}
            danger
          />

          <SwitchRow
            label="Cadastro aberto"
            active={settings.openSignup}
            onClick={() => update("openSignup", !settings.openSignup)}
          />

          <SwitchRow
            label="Novos parceiros permitidos"
            active={settings.newPartners}
            onClick={() => update("newPartners", !settings.newPartners)}
          />

          <SwitchRow
            label="Notificações globais"
            active={settings.globalNotifications}
            onClick={() => update("globalNotifications", !settings.globalNotifications)}
          />

          <label className="settings-label">Regiões atendidas</label>
          <textarea
            value={settings.regions}
            onChange={(e) => update("regions", e.target.value)}
            className="settings-textarea"
          />
        </div>

        <div className="card settings-card">
          <h3>Planos de academias</h3>

          <p className="settings-description">
            Defina quais planos aparecem para academias e alunos no app.
          </p>

          <div className="plan-list">
            {Object.keys(plans).map((plan) => (
              <button
                key={plan}
                className={`plan-toggle ${plans[plan] ? "active" : ""}`}
                onClick={() => togglePlan(plan)}
              >
                R$ {plan}
              </button>
            ))}
          </div>

          <div className="modal-warning inline-warning">
            <strong>Atenção</strong>
            <p>
              Alterar planos pode afetar visibilidade de academias, repasses e
              acesso dos alunos no aplicativo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingInput({ label, value, onChange }) {
  return (
    <div className="setting-field">
      <label>{label}</label>
      <input value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

function SwitchRow({ label, active, onClick, danger }) {
  return (
    <div className="switch-row">
      <div>
        <strong>{label}</strong>
        <span>{active ? "Ativado" : "Desativado"}</span>
      </div>

      <button
        onClick={onClick}
        className={`switch ${active ? "active" : ""} ${danger ? "danger-switch" : ""}`}
      >
        <span />
      </button>
    </div>
  );
}