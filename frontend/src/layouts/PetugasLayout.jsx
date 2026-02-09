import React, { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

export default function PetugasLayout() {
    const navigate = useNavigate();
    const role = localStorage.getItem('role');

    useEffect(() => {
        if (role !== 'petugas') {
            navigate('/');
        }
    }, [role, navigate]);

    if (role !== 'petugas') return null;

    return (
        <div style={{ display: 'flex' }}>
            <Sidebar role="petugas" />
            <div className="layout-content">
                <Outlet />
            </div>
        </div>
    );
}
