import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import '../login.css'; // Ensure this css file exists or create it

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await api.post('/auth/login', { username, password });
      const { accessToken, role, id, name } = response.data; // adjust based on backend response

      localStorage.setItem('token', accessToken);
      localStorage.setItem('role', role);
      localStorage.setItem('userId', id);

      if (role === 'admin') {
        navigate('/admin');
      } else if (role === 'petugas') {
        navigate('/petugas');
      } else if (role === 'peminjam') {
        navigate('/peminjam');
      } else {
        setError('Unknown role');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login Peminjaman Alat</h2>
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="error-msg">{error}</p>}
          <button type="submit">Login</button>

          <div className="demo-accounts" style={{ marginTop: '20px', padding: '10px', background: '#f8f9fa', borderRadius: '4px', fontSize: '0.85rem', color: '#333' }}>
            <p style={{ fontWeight: 'bold', marginBottom: '5px', textAlign: 'center' }}>Demo Accounts (Pass: 123456)</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <li>Admin: <strong>admin</strong></li>
              <li>Petugas: <strong>petugas</strong></li>
              <li>Siswa: <strong>siswa</strong></li>
            </ul>
          </div>
        </form>
      </div>
    </div>
  );
}
