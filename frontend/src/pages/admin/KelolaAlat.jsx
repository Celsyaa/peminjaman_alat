import React, { useState, useEffect } from 'react';
import api from '../../api/axios';

export default function KelolaAlat() {
  const [alat, setAlat] = useState([]);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({ nama_alat: '', deskripsi: '', id_kategori: '', stok: 0 });

  useEffect(() => {
    fetchAlat();
    fetchCategories();
  }, []);

  const fetchAlat = async () => {
    try {
      const res = await api.get('/alat');
      setAlat(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await api.get('/kategori');
      setCategories(res.data);
      if (res.data.length > 0) setFormData(prev => ({ ...prev, id_kategori: res.data[0].id_kategori }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/alat', formData);
      fetchAlat();
      setFormData({ ...formData, nama_alat: '', deskripsi: '', stok: 0 });
      alert("Tool added!");
    } catch (err) {
      alert("Error adding tool");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete tool?")) return;
    try {
      await api.delete(`/alat/${id}`);
      fetchAlat();
    } catch (err) {
      alert("Error deleting tool");
    }
  };

  return (
    <div>
      <h2 style={{ textAlign: 'left', marginBottom: '2rem' }}>Kelola Alat</h2>

      <div className="card">
        <h3>Tambah Alat Baru</h3>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', alignItems: 'end' }}>
          <div style={{ gridColumn: 'span 2' }}>
            <label>Nama Alat</label>
            <input
              placeholder="Nama Alat"
              value={formData.nama_alat}
              onChange={e => setFormData({ ...formData, nama_alat: e.target.value })}
              required
            />
          </div>
          <div style={{ gridColumn: 'span 2' }}>
            <label>Deskripsi</label>
            <textarea
              placeholder="Deskripsi singkat..."
              value={formData.deskripsi}
              onChange={e => setFormData({ ...formData, deskripsi: e.target.value })}
              required
              rows="2"
            />
          </div>
          <div>
            <label>Kategori</label>
            <select value={formData.id_kategori} onChange={e => setFormData({ ...formData, id_kategori: e.target.value })}>
              {categories.map(cat => (
                <option key={cat.id_kategori} value={cat.id_kategori}>{cat.nama_kategori}</option>
              ))}
            </select>
          </div>
          <div>
            <label>Stok Awal</label>
            <input
              type="number"
              placeholder="Stok"
              value={formData.stok}
              onChange={e => setFormData({ ...formData, stok: e.target.value })}
              required
            />
          </div>
          <div style={{ gridColumn: 'span 2' }}>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Simpan Alat</button>
          </div>
        </form>
      </div>

      <div className="card" style={{ padding: '0' }}>
        <table style={{ margin: 0 }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama Alat</th>
              <th>Kategori</th>
              <th>Stok</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {alat.map(item => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.nama_alat}</td>
                <td>{item.nama_kategori}</td>
                <td>
                  <span className={`badge ${item.stok > 0 ? 'badge-active' : 'badge-ditolak'}`}>
                    {item.stok > 0 ? `${item.stok} unit` : 'Habis'}
                  </span>
                </td>
                <td>
                  <button onClick={() => handleDelete(item.id)} className="btn btn-danger" style={{ padding: '5px 10px', fontSize: '0.8rem' }}>Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}