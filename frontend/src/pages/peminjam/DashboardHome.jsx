import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function DashboardPeminjam() {
    const [loans, setLoans] = useState([]);

    useEffect(() => {
        const fetchLoans = async () => {
            try {
                const res = await api.get('/peminjaman');
                // Backend already filters for "me" if role is peminjam
                setLoans(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchLoans();
    }, []);

    const activeLoans = loans.filter(l => l.status === 'disetujui' || l.status === 'menunggu').length;

    return (
        <div>
            <h1>Dashboard Peminjam</h1>
            <div className="card" style={{ maxWidth: '300px', margin: '20px 0' }}>
                <h3>Peminjaman Saya (Aktif/Pending)</h3>
                <p>{activeLoans}</p>
            </div>
            <style jsx>{`
                .card {
                    background: white;
                    padding: 20px;
                    border-radius: 8px;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                    text-align: center;
                }
                .card h3 { margin: 0; color: #555; }
                .card p { font-size: 2rem; font-weight: bold; color: #007bff; margin: 10px 0 0; }
            `}</style>
        </div>
    );
}
