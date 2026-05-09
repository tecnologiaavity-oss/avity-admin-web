import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "./components/layout/AdminLayout";

import Dashboard from "./pages/Dashboard";

import PartnerRequests from "./pages/partners/PartnerRequests";
import Partners from "./pages/partners/Partners";

import Financial from "./pages/financial/Financial";

import Operations from "./pages/operations/Operations";

import Users from "./pages/users/Users";

import Settings from "./pages/settings/Settings";

import AuditLogs from "./pages/audit/AuditLogs";

import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/solicitacoes" element={<PartnerRequests />} />
          <Route path="/parceiros" element={<Partners />} />
          <Route path="/financeiro" element={<Financial />} />
          <Route path="/operacoes" element={<Operations />} />
          <Route path="/usuarios" element={<Users />} />
          <Route path="/configuracoes" element={<Settings />} />
          <Route path="/auditoria" element={<AuditLogs />} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}