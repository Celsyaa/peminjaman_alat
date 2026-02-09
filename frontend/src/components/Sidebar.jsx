import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import '../sidebar.css';

export default function Sidebar({ role }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h3>🔧 UKK Peminjaman</h3>
        <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '5px' }}>{role.toUpperCase()}</p>
      </div>
      <ul className="sidebar-menu">
        {role === 'admin' && (
          <>
            <li><Link to="/admin" className={isActive('/admin')}>🏠 Dashboard</Link></li>
            <li><Link to="/admin/users" className={isActive('/admin/users')}>👥 Kelola User</Link></li>
            <li><Link to="/admin/kategori" className={isActive('/admin/kategori')}>📂 Kelola Kategori</Link></li>
            <li><Link to="/admin/alat" className={isActive('/admin/alat')}>🛠️ Kelola Alat</Link></li>
            <li><Link to="/admin/peminjaman" className={isActive('/admin/peminjaman')}>📅 Data Peminjaman</Link></li>
          </>
        )}
        {role === 'petugas' && (
          <>
            <li><Link to="/petugas" className={isActive('/petugas')}>🏠 Dashboard</Link></li>
            <li><Link to="/petugas/validasi" className={isActive('/petugas/validasi')}>✅ Validasi Peminjaman</Link></li>
            <li><Link to="/petugas/pengembalian" className={isActive('/petugas/pengembalian')}>🔄 Pengembalian</Link></li>
            <li><Link to="/petugas/laporan" className={isActive('/petugas/laporan')}>📄 Laporan</Link></li>
          </>
        )}
        {role === 'peminjam' && (
          <>
            <li><Link to="/peminjam" className={isActive('/peminjam')}>🏠 Dashboard</Link></li>
            <li><Link to="/peminjam/katalog" className={isActive('/peminjam/katalog')}>📖 Katalog Alat</Link></li>
            <li><Link to="/peminjam/riwayat" className={isActive('/peminjam/riwayat')}>📜 Riwayat Peminjaman</Link></li>
          </>
        )}
      </ul>
      <div className="sidebar-footer">
        <button onClick={handleLogout} className="logout-btn">🚪 Logout</button>
      </div>
    </div>
  );
}
