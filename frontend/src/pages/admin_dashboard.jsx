import { Link, Outlet, useNavigate } from "react-router-dom";
import "./admin_dashboard.css";

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>Admin</h2>
        <ul>
          <li>
            <Link to="/admin">Dashboard</Link>
          </li>

          <li>
            <Link to="/admin/user">Kelola User</Link>
          </li>

          <li>
            <Link to="/admin/alat">Kelola Alat</Link>
          </li>

          <li>
            <Link to="/admin/peminjam">Data Peminjam</Link>
          </li>

          <li className="logout" onClick={() => navigate("/")}>
            Logout
          </li>
        </ul>
      </aside>

      {/* Content */}
      <main className="content">
        {/* INI YANG PENTING */}
        <Outlet />
      </main>
    </div>
  );
}
