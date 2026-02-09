import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function DashboardPetugas() {
    const [stats, setStats] = useState({ pending: 0, active: 0 });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/peminjaman');
                setStats({
                    pending: res.data.filter(l => l.status === 'menunggu').length,
                    active: res.data.filter(l => l.status === 'disetujui').length
                });
            } catch (err) {
                console.error(err);
            }
        };
        fetchStats();
    }, []);

    return (
        <div>
            <h1>Petugas Dashboard</h1>
            <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
                <div className="card">
                    <h3>Menunggu Validasi</h3>
                    <p>{stats.pending}</p>
                </div>
                <div className="card">
                    <h3>Sedang Dipinjam</h3>
                    <p>{stats.active}</p>
                </div>
            </div>
            <style jsx>{`
                .card {
                    background: white;
                    padding: 20px;
                    border-radius: 8px;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                    flex: 1;
                    text-align: center;
                }
                .card h3 { margin: 0; color: #555; }
                .card p { font-size: 2rem; font-weight: bold; color: orange; margin: 10px 0 0; }
            `}</style>
        </div>
    );
}
