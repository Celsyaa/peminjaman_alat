import React, { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

export default function AdminLayout() {
    const navigate = useNavigate();
    const role = localStorage.getItem('role');

    useEffect(() => {
        if (role !== 'admin') {
            navigate('/');
        }
    }, [role, navigate]);

    if (role !== 'admin') return null;

    return (
        <div style={{ display: 'flex' }}>
            <Sidebar role="admin" />
            <div className="layout-content">
                <Outlet />
            </div>
        </div>
    );
}
