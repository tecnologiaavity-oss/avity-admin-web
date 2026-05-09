import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardCheck,
  Building2,
  Users,
  Wallet,
  Activity,
  Settings,
  ShieldCheck,
} from "lucide-react";

const items = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/solicitacoes", label: "Solicitações", icon: ClipboardCheck },
  { to: "/parceiros", label: "Parceiros", icon: Building2 },
  { to: "/usuarios", label: "Usuários", icon: Users },
  { to: "/financeiro", label: "Financeiro", icon: Wallet },
  { to: "/operacoes", label: "Operações", icon: Activity },
  { to: "/configuracoes", label: "Configurações", icon: Settings },
  { to: "/auditoria", label: "Auditoria", icon: ShieldCheck },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">A</div>
        <div>
          <h1>Avity</h1>
          <span>Super Admin</span>
        </div>
      </div>

      <nav>
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink key={item.to} to={item.to} className="nav-item">
              <Icon size={19} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}