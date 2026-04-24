// src/components/PrivateRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const PrivateRoute = () => {
    // Check karo user logged in hai ya nahi
    const token = localStorage.getItem("token");        // ya "sessionId"
    const user = localStorage.getItem("user");

    const isAuthenticated = !!token && !!user;   // dono hona chahiye

    // Agar logged in nahi hai toh Login page par bhejo
    return isAuthenticated ? <Outlet /> : <Navigate to="/EventCandidate" replace />;
    

};

export default PrivateRoute;