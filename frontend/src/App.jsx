import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import VerifyCertificate from './pages/VerifyCertificate';
import ClientPortal from './pages/ClientPortal';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Single-Trainer Platform */}
        <Route path="/" element={<Home />} />

        {/* Public Credential Verification System */}
        <Route path="/verify" element={<VerifyCertificate />} />
        <Route path="/verify/:key" element={<VerifyCertificate />} />

        {/* Client Portal: Subscription Lookup & Overview */}
        <Route path="/portal" element={<ClientPortal />} />

        {/* Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Trainer Admin Portal */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Route>

        {/* Fallback to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
