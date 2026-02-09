import React, { useState, useEffect } from 'react';
import api from '../../api/axios';

export default function DataPeminjam() {
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      const res = await api.get('/peminjaman');
      setLoans(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2 style={{ textAlign: 'left', marginBottom: '2rem' }}>Data Peminjaman</h2>

      <div className="card" style={{ padding: '0' }}>
        <table style={{ margin: 0 }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Peminjam</th>
              <th>Alat</th>
              <th>Tgl Pinjam</th>
              <th>Rencana Kembali</th>
              <th>Status</th>
              <th>Denda</th>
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
                  <span className={`badge badge-${loan.status}`}>
                    {loan.status}
                  </span>
                </td>
                <td>
                  {loan.denda > 0 ? (
                    <span style={{ color: 'red', fontWeight: 'bold' }}>Rp {loan.denda.toLocaleString()}</span>
                  ) : (
                    '-'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
