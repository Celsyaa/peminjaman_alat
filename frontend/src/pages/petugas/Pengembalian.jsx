import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function Pengembalian() {
    const [loans, setLoans] = useState([]);

    useEffect(() => {
        fetchLoans();
    }, []);

    const fetchLoans = async () => {
        try {
            const res = await api.get('/peminjaman');
            // Filter only 'disetujui' (active loans)
            setLoans(res.data.filter(l => l.status === 'disetujui'));
        } catch (err) {
            console.error(err);
        }
    };

    const handleReturn = async (id) => {
        if (!window.confirm("Process return for this tool?")) return;
        try {
            const res = await api.put(`/peminjaman/${id}/return`);
            fetchLoans();
            alert(`Return processed. Fine: Rp ${res.data.denda}`);
        } catch (err) {
            alert("Error processing return");
        }
    };

    return (
        <div>
            <h2>Pengembalian Alat</h2>
            {loans.length === 0 ? <p>Tidak ada peminjaman aktif.</p> : (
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
                                    <button onClick={() => handleReturn(loan.id)} style={{ background: 'blue', color: 'white' }}>Kembalikan</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
