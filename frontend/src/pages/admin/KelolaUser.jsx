import React, { useState, useEffect } from 'react';
import api from '../../api/axios';

export default function KelolaUser() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ nama: '', username: '', password: '', role: 'peminjam' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/user');
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/user', formData);
      fetchUsers();
      setFormData({ nama: '', username: '', password: '', role: 'peminjam' });
      alert("User added!");
    } catch (err) {
      alert("Error adding user");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete user?")) return;
    try {
      await api.delete(`/user/${id}`);
      fetchUsers();
    } catch (err) {
      alert("Error deleting user");
    }
  };

  return (
    <div>
      <h2 style={{ textAlign: 'left', marginBottom: '2rem' }}>Kelola User</h2>

      <div className="card">
        <h3>Tambah User Baru</h3>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', alignItems: 'end' }}>
          <div>
            <label>Nama Lengkap</label>
            <input
              placeholder="Nama Lengkap"
              value={formData.nama}
              onChange={e => setFormData({ ...formData, nama: e.target.value })}
              required
            />
          </div>
          <div>
            <label>Username</label>
            <input
              placeholder="Username"
              value={formData.username}
              onChange={e => setFormData({ ...formData, username: e.target.value })}
              required
            />
          </div>
          <div>
            <label>Password</label>
            <input
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={e => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>
          <div>
            <label>Role</label>
            <select value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })}>
              <option value="peminjam">Peminjam</option>
              <option value="petugas">Petugas</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              {loading ? 'Menyimpan...' : 'Simpan User'}
            </button>
          </div>
        </form>
      </div>

      <div className="card" style={{ padding: '0' }}>
        <table style={{ margin: 0 }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama</th>
              <th>Username</th>
              <th>Role</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.nama}</td>
                <td>{user.username}</td>
                <td>
                  <span className={`badge ${user.role === 'admin' ? 'badge-ditolak' : user.role === 'petugas' ? 'badge-menunggu' : 'badge-active'}`}
                    style={{ textTransform: 'capitalize' }}>
                    {user.role}
                  </span>
                </td>
                <td>
                  <button onClick={() => handleDelete(user.id)} className="btn btn-danger" style={{ padding: '5px 10px', fontSize: '0.8rem' }}>Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}