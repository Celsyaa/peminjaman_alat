import React, { useState } from 'react';
import api from '../../api/axios';

export default function Laporan() {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [data, setData] = useState([]);

    const handleGenerate = async (e) => {
        e.preventDefault();
        try {
            const res = await api.get('/peminjaman/report', {
                params: { start_date: startDate, end_date: endDate }
            });
            setData(res.data);
        } catch (err) {
            alert("Error generating report");
        }
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <div>
            <h2>Laporan Peminjaman</h2>

            <form onSubmit={handleGenerate} className="no-print" style={{ marginBottom: '20px' }}>
                <label>Dari: </label>
                <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} required />
                <label style={{ marginLeft: '10px' }}>Sampai: </label>
                <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} required />
                <button type="submit" style={{ marginLeft: '10px' }}>Filter</button>
                <button type="button" onClick={handlePrint} style={{ marginLeft: '10px', background: 'gray' }}>Print</button>
            </form>

            <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>User</th>
                        <th>Alat</th>
                        <th>Tgl Pinjam</th>
                        <th>Tgl Kembali (Real)</th>
                        <th>Status</th>
                        <th>Denda</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map(item => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.nama_peminjam}</td>
                            <td>{item.nama_alat}</td>
                            <td>{new Date(item.tanggal_pinjam).toLocaleDateString()}</td>
                            <td>{item.tanggal_kembali_real ? new Date(item.tanggal_kembali_real).toLocaleDateString() : '-'}</td>
                            <td>{item.status}</td>
                            <td>{item.denda}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <style>{`
                @media print {
                    .no-print, .sidebar { display: none; }
                    .layout-content { margin: 0; width: 100%; }
                }
            `}</style>
        </div>
    );
}
