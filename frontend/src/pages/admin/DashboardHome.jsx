import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function DashboardHome() {
  const [stats, setStats] = useState({ users: 0, tools: 0, loans: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [usersRes, toolsRes, loansRes] = await Promise.all([
          api.get('/user'),
          api.get('/alat'),
          api.get('/peminjaman')
        ]);

        setStats({
          users: usersRes.data.length,
          tools: toolsRes.data.length,
          loans: loansRes.data.filter(l => l.status === 'menunggu' || l.status === 'disetujui').length
        });
      } catch (err) {
        console.error("Error fetching stats", err);
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      <h2 style={{ textAlign: 'left', marginBottom: '2rem' }}>Admin Dashboard</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        <div className="card" style={{ borderLeft: '4px solid #4361ee' }}>
          <h3>Total Users</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#4361ee', margin: '10px 0' }}>{stats.users}</p>
        </div>
        <div className="card" style={{ borderLeft: '4px solid #3f37c9' }}>
          <h3>Total Alat</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#3f37c9', margin: '10px 0' }}>{stats.tools}</p>
        </div>
        <div className="card" style={{ borderLeft: '4px solid #f72585' }}>
          <h3>Peminjaman Aktif</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#f72585', margin: '10px 0' }}>{stats.loans}</p>
        </div>
      </div>
    </div>
  );
}
