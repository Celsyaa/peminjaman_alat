import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function RiwayatPeminjaman() {
    const [loans, setLoans] = useState([]);

    useEffect(() => {
        const fetchLoans = async () => {
            try {
                const res = await api.get('/peminjaman');
                setLoans(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchLoans();
    }, []);

    return (
        <div>
            <h2>Riwayat Peminjaman Saya</h2>
            <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th>Alat</th>
                        <th>Tgl Pinjam</th>
                        <th>Rencana Kembali</th>
                        <th>Tgl Kembali Real</th>
                        <th>Status</th>
                        <th>Denda</th>
                    </tr>
                </thead>
                <tbody>
                    {loans.map(loan => (
                        <tr key={loan.id}>
                            <td>{loan.nama_alat}</td>
                            <td>{new Date(loan.tanggal_pinjam).toLocaleString()}</td>
                            <td>{new Date(loan.tanggal_kembali_rencana).toLocaleDateString()}</td>
                            <td>{loan.tanggal_kembali_real ? new Date(loan.tanggal_kembali_real).toLocaleString() : '-'}</td>
                            <td>{loan.status}</td>
                            <td>{loan.denda}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
