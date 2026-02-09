import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function KatalogAlat() {
    const [tools, setTools] = useState([]);
    const [loanDate, setLoanDate] = useState('');
    const [selectedTool, setSelectedTool] = useState(null);

    useEffect(() => {
        fetchTools();
    }, []);

    const fetchTools = async () => {
        try {
            const res = await api.get('/alat');
            setTools(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleBorrow = async (e) => {
        e.preventDefault();
        if (!selectedTool) return;

        try {
            await api.post('/peminjaman', {
                id_alat: selectedTool.id,
                tanggal_kembali_rencana: loanDate
            });
            alert("Pengajuan peminjaman berhasil!");
            setSelectedTool(null);
            setLoanDate('');
        } catch (err) {
            alert(err.response?.data?.message || "Gagal mengajukan peminjaman");
        }
    };

    return (
        <div>
            <h2>Katalog Alat</h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
                {tools.map(tool => (
                    <div key={tool.id} style={{ background: 'white', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                        <h3>{tool.nama_alat}</h3>
                        <p>{tool.deskripsi}</p>
                        <p>Kategori: {tool.nama_kategori}</p>
                        <p>Stok: {tool.stok}</p>
                        {tool.stok > 0 ? (
                            <button
                                onClick={() => setSelectedTool(tool)}
                                style={{ width: '100%', padding: '10px', background: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}
                            >
                                Pinjam
                            </button>
                        ) : (
                            <button disabled style={{ width: '100%', padding: '10px', background: '#ccc', border: 'none' }}>Stok Habis</button>
                        )}
                    </div>
                ))}
            </div>

            {selectedTool && (
                <div className="modal" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <div style={{ background: 'white', padding: '20px', borderRadius: '8px', width: '300px' }}>
                        <h3>Pinjam {selectedTool.nama_alat}</h3>
                        <form onSubmit={handleBorrow}>
                            <label>Rencana Kembali:</label>
                            <input
                                type="date"
                                value={loanDate}
                                onChange={e => setLoanDate(e.target.value)}
                                required
                                style={{ width: '100%', padding: '8px', margin: '10px 0' }}
                            />
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <button type="button" onClick={() => setSelectedTool(null)} style={{ background: '#ccc' }}>Batal</button>
                                <button type="submit">Ajukan</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
