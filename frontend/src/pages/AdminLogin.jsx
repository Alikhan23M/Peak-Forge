import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Dumbbell, Lock, Mail, Eye, EyeOff, ShieldAlert, ArrowLeft, Loader2, KeyRound } from 'lucide-react';
import api from '../api/axiosInstance';

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  // If already logged in, redirect to dashboard
  useEffect(() => {
    const token = localStorage.getItem('gymAdminToken');
    if (token) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);

    try {
      const res = await api.post('/auth/login', { email, password });
      const { token, admin } = res.data;

      localStorage.setItem('gymAdminToken', token);
      localStorage.setItem('gymAdminInfo', JSON.stringify(admin));

      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      console.error('Admin login error:', err);
      const msg = err.response?.data?.message || 'Invalid email or password. Please try again.';
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemoCredentials = () => {
    setEmail('admin@peakforge.com');
    setPassword('Admin@123');
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] flex flex-col justify-center items-center p-4 sm:p-6 relative overflow-hidden">
      {/* Decorative slant */}
      <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-[#E8472A]/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute -right-20 -top-20 w-80 h-80 bg-[#E8472A]/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Back to Site link */}
      <div className="w-full max-w-md mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-[#E8472A] transition-colors font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Public Website</span>
        </Link>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md bg-[#1A1A1A] border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl relative z-10">
        {/* Header Logo */}
        <div className="text-center mb-8">
          <img
            src="/peakforge-logo.jpg"
            alt="PeakForge Crest"
            className="w-16 h-16 rounded-full object-cover mx-auto mb-4 border-2 border-[#D4AF37]/60 shadow-xl shadow-[#D4AF37]/20"
          />
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-wide uppercase">
            PEAK<span className="text-[#E8472A]">FORGE</span> PORTAL
          </h1>
          <p className="text-xs text-[#D4AF37] mt-1 uppercase tracking-widest font-semibold">
            Academy Management &amp; Credential Issuance
          </p>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/15 border border-red-500/40 text-red-300 text-xs sm:text-sm flex items-center gap-3">
            <ShieldAlert className="w-5 h-5 shrink-0 text-red-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email field */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
              Staff Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@peakforge.com"
                className="w-full bg-[#111111] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#E8472A] transition-colors"
              />
            </div>
          </div>

          {/* Password field */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-[#111111] border border-white/10 rounded-xl pl-10 pr-12 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#E8472A] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors p-1"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Sign In CTA */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 rounded-full bg-[#E8472A] hover:bg-[#D03B20] text-white font-display text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-xl shadow-[#E8472A]/30 flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer mt-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Authenticating...</span>
              </>
            ) : (
              <span>Sign In to Dashboard &rarr;</span>
            )}
          </button>
        </form>

        {/* Demo Credentials Auto-Fill Button (Local Development Only) */}
        {import.meta.env.DEV && (
          <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <p className="text-xs text-gray-400 mb-2">Seeded Admin Account:</p>
            <button
              type="button"
              onClick={handleFillDemoCredentials}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-[#E8472A] font-semibold transition-colors cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Fill Default Seed Credentials</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
