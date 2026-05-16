import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import api from './api/axios';

import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import VerifyEmail from './pages/Auth/Verify-email';
import ForgotPassword from './pages/Auth/ForgotPassword'; 
import ResetPassword from './pages/Auth/ResetPassword';    

import AdminDashboard from './pages/Admin/Dashboard';

import MagasinierDashboard from './pages/Magasinier/Dashboard';

import UserDashboard from './pages/User/Dashboard';

const DASHBOARDS = {
    admin: "/admin/dashboard",
    magasinier: "/magasinier/dashboard",
    user: "/user/dashboard"
};

/*
|--------------------------------------------------------------------------
| 🛡️ 1. Protected Route
|--------------------------------------------------------------------------
*/
const ProtectedRoute = ({ allowedRoles, hasUsers }) => {
    const token = localStorage.getItem("token");
    const userString = localStorage.getItem("user");
    
    if (token && userString) {
        const user = JSON.parse(userString);
        
        if (!user.email_verified_at) {
            return <Navigate to="/verify-email" replace />;
        }

        if (allowedRoles && !allowedRoles.includes(user.role)) {
            return <Navigate to={DASHBOARDS[user.role] || "/"} replace />;
        }

        return <Outlet />;
    }

    if (hasUsers === false) return <Navigate to="/register" replace />;

    return <Navigate to="/login" replace />;
};

/*
|--------------------------------------------------------------------------
|                      Verify Route
|--------------------------------------------------------------------------
*/
const VerifyRoute = ({ hasUsers }) => {
    const token = localStorage.getItem("token");
    const userString = localStorage.getItem("user");

    if (token && userString) {
        const user = JSON.parse(userString);

        if (user.email_verified_at) {
            return <Navigate to={DASHBOARDS[user.role] || "/"} replace />;
        }

        return <VerifyEmail />;
    }

    if (hasUsers === false) return <Navigate to="/register" replace />;

    return <Navigate to="/login" replace />;
};

/*
|--------------------------------------------------------------------------
|                        Public Route
|--------------------------------------------------------------------------
*/
const PublicRoute = ({ children, hasUsers, type }) => {
    const token = localStorage.getItem("token");
    const userString = localStorage.getItem("user");

    if (token && userString) {
        const user = JSON.parse(userString);
        if (!user.email_verified_at) {
            return <Navigate to="/verify-email" replace />;
        }
        return <Navigate to={DASHBOARDS[user.role] || "/"} replace />;
    }

    if (hasUsers === false) {
        if (type !== 'register') {
            return <Navigate to="/register" replace />;
        }
    } else if (hasUsers === true) {
        if (type === 'register') {
            return <Navigate to="/login" replace />;
        }
    }

    return children;
};

/*
|--------------------------------------------------------------------------
|                               App Component
|--------------------------------------------------------------------------
*/
function App() {
    const [hasUsers, setHasUsers] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('http://localhost:8000/api/check-db-status')
            .then(response => {
                setHasUsers(response.data.has_users);
                if (response.data.has_users === false) {
                    localStorage.clear();
                }
                setLoading(false);
            })
            .catch(error => {
                console.error("Error checking DB status", error);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100 font-sans text-16px font-bold text-[#006233]">
                Loading system status...
            </div>
        );
    }

    return (
        <Router>
            <Routes>
                <Route path="/" element={
                    hasUsers ? <Navigate to="/login" replace /> : <Navigate to="/register" replace />
                } />

                <Route path="/login" element={
                    <PublicRoute hasUsers={hasUsers} type="login"><Login /></PublicRoute>
                } />
                <Route path="/register" element={
                    <PublicRoute hasUsers={hasUsers} type="register"><Register /></PublicRoute>
                } />
                <Route path="/forgot-password" element={
                    <PublicRoute hasUsers={hasUsers} type="forgot"><ForgotPassword /></PublicRoute>
                } />
                <Route path="/password-reset/:token" element={
                    <PublicRoute hasUsers={hasUsers} type="reset"><ResetPassword /></PublicRoute>
                } />

                <Route path="/verify-email" element={<VerifyRoute hasUsers={hasUsers} />} />

                <Route element={<ProtectedRoute allowedRoles={['admin']} hasUsers={hasUsers} />}>
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />
                </Route>

                <Route element={<ProtectedRoute allowedRoles={['magasinier']} hasUsers={hasUsers} />}>
                    <Route path="/magasinier/dashboard" element={<MagasinierDashboard />} />
                </Route>

                <Route element={<ProtectedRoute allowedRoles={['user']} hasUsers={hasUsers} />}>
                    <Route path="/user/dashboard" element={<UserDashboard />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Router>
    );
}

export default App;