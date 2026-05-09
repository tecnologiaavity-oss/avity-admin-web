import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function AdminLayout() {
  return (
    <div className="admin-shell">
      <Sidebar />

      <main className="admin-main">
        <Header />

        <section className="admin-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}