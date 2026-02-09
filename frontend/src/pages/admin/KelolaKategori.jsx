import React, { useState, useEffect } from 'react';
import api from '../../api/axios';

export default function KelolaKategori() {
    const [categories, setCategories] = useState([]);
    const [namaKategori, setNamaKategori] = useState('');

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const res = await api.get('/kategori');
            setCategories(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/kategori', { nama_kategori: namaKategori });
            fetchCategories();
            setNamaKategori('');
        } catch (err) {
            alert("Error adding category");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete category?")) return;
        try {
            await api.delete(`/kategori/${id}`);
            fetchCategories();
        } catch (err) {
            alert("Error deleting category");
        }
    };

    return (
        <div>
            <h2 style={{ textAlign: 'left', marginBottom: '2rem' }}>Kelola Kategori</h2>

            <div className="card">
                <h3>Tambah Kategori</h3>
                <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', alignItems: 'flex-end' }}>
                    <div style={{ flex: 1 }}>
                        <label>Nama Kategori</label>
                        <input
                            placeholder="Contoh: Elektronik"
                            value={namaKategori}
                            onChange={e => setNamaKategori(e.target.value)}
                            required
                            style={{ margin: 0 }}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ height: 'fit-content' }}>Tambah</button>
                </form>
            </div>

            <div className="card" style={{ padding: '0' }}>
                <table style={{ margin: 0 }}>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nama Kategori</th>
                            <th style={{ width: '100px' }}>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map(cat => (
                            <tr key={cat.id_kategori}>
                                <td>{cat.id_kategori}</td>
                                <td>{cat.nama_kategori}</td>
                                <td>
                                    <button onClick={() => handleDelete(cat.id_kategori)} className="btn btn-danger" style={{ padding: '5px 10px', fontSize: '0.8rem' }}>Hapus</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
