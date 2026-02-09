import React, { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

export default function PeminjamLayout() {
    const navigate = useNavigate();
    const role = localStorage.getItem('role');

    useEffect(() => {
        if (role !== 'peminjam') {
            navigate('/');
        }
    }, [role, navigate]);

    if (role !== 'peminjam') return null;

    return (
        <div style={{ display: 'flex' }}>
            <Sidebar role="peminjam" />
            <div className="layout-content">
                <Outlet />
            </div>
        </div>
    );
}
