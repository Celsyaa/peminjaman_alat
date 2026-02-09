import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";

// Layouts
import AdminLayout from "./layouts/AdminLayout";
import PetugasLayout from "./layouts/PetugasLayout";
import PeminjamLayout from "./layouts/PeminjamLayout";

// Admin Pages
import AdminDashboardHome from "./pages/admin/DashboardHome";
import KelolaUser from "./pages/admin/KelolaUser";
import KelolaAlat from "./pages/admin/KelolaAlat";
import KelolaKategori from "./pages/admin/KelolaKategori";
import DataPeminjam from "./pages/admin/DataPeminjam";

// Petugas Pages
import PetugasDashboardHome from "./pages/petugas/DashboardHome";
import ValidasiPeminjaman from "./pages/petugas/ValidasiPeminjaman";
import Pengembalian from "./pages/petugas/Pengembalian";
import Laporan from "./pages/petugas/Laporan";

// Peminjam Pages
import PeminjamDashboardHome from "./pages/peminjam/DashboardHome";
import KatalogAlat from "./pages/peminjam/KatalogAlat";
import RiwayatPeminjaman from "./pages/peminjam/RiwayatPeminjaman";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardHome />} />
          <Route path="users" element={<KelolaUser />} />
          <Route path="alat" element={<KelolaAlat />} />
          <Route path="kategori" element={<KelolaKategori />} />
          <Route path="peminjaman" element={<DataPeminjam />} />
        </Route>

        {/* Petugas Routes */}
        <Route path="/petugas" element={<PetugasLayout />}>
          <Route index element={<PetugasDashboardHome />} />
          <Route path="validasi" element={<ValidasiPeminjaman />} />
          <Route path="pengembalian" element={<Pengembalian />} />
          <Route path="laporan" element={<Laporan />} />
        </Route>

        {/* Peminjam Routes */}
        <Route path="/peminjam" element={<PeminjamLayout />}>
          <Route index element={<PeminjamDashboardHome />} />
          <Route path="katalog" element={<KatalogAlat />} />
          <Route path="riwayat" element={<RiwayatPeminjaman />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
