import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import AdminDashboard from "./pages/admin_dashboard";

import DashboardHome from "./pages/admin/DashboardHome";
import KelolaUser from "./pages/admin/KelolaUser";
import KelolaAlat from "./pages/admin/KelolaAlat";
import DataPeminjam from "./pages/admin/DataPeminjam";
import RiwayatPeminjaman from "./pages/admin/RiwayatPeminjaman";

import DashboardPeminjam from "./pages/peminjam/DashboardPeminjam";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/admin" element={<AdminDashboard />}>
          <Route index element={<DashboardHome />} />
          <Route path="user" element={<KelolaUser />} />
          <Route path="alat" element={<KelolaAlat />} />
          <Route path="peminjam" element={<DataPeminjam />} />
          <Route path="riwayat" element={<RiwayatPeminjaman />} />
        </Route>

        <Route path="/peminjam" element={<DashboardPeminjam />} />
      </Routes>
    </BrowserRouter>
  );
}
