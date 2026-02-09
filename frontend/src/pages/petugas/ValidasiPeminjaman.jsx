import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function ValidasiPeminjaman() {
    const [loans, setLoans] = useState([]);

    useEffect(() => {
        fetchLoans();
    }, []);

    const fetchLoans = async () => {
        try {
            const res = await api.get('/peminjaman');
            // Filter only 'menunggu'
            setLoans(res.data.filter(l => l.status === 'menunggu'));
        } catch (err) {
            console.error(err);
        }
    };

    const handleApprove = async (id) => {
        if (!window.confirm("Approve this loan?")) return;
        try {
            await api.put(`/peminjaman/${id}/approve`);
            fetchLoans();
            alert("Loan approved");
        } catch (err) {
            alert("Error approving loan");
        }
    };

    return (
        <div>
            <h2>Validasi Peminjaman</h2>
            {loans.length === 0 ? <p>Tidak ada peminjaman menunggu validasi.</p> : (
                <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Peminjam</th>
                            <th>Alat</th>
                            <th>Tgl Pinjam</th>
                            <th>Rencana Kembali</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loans.map(loan => (
                            <tr key={loan.id}>
                                <td>{loan.id}</td>
                                <td>{loan.nama_peminjam}</td>
                                <td>{loan.nama_alat}</td>
                                <td>{new Date(loan.tanggal_pinjam).toLocaleString()}</td>
                                <td>{new Date(loan.tanggal_kembali_rencana).toLocaleDateString()}</td>
                                <td>
                                    <button onClick={() => handleApprove(loan.id)} style={{ background: 'green', color: 'white' }}>Setujui</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
