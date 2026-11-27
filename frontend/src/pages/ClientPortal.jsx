import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  UserCheck, Search, Calendar, Phone, Mail, Award, CheckCircle2,
  Clock, XCircle, ShieldCheck, ArrowRight, ArrowLeft, Loader2, Dumbbell,
  CreditCard, Sparkles, Check
} from 'lucide-react';
import api from '../api/axiosInstance';
import Navbar from '../components/Navbar';

export default function ClientPortal() {
  const [lookupContact, setLookupContact] = useState('');
  const [loading, setLoading] = useState(false);
  const [registrations, setRegistrations] = useState(null);
  const [error, setError] = useState(null);

  const handleLookup = async (e) => {
    e.preventDefault();
    if (!lookupContact.trim()) return;

    setLoading(true);
    setError(null);
    setRegistrations(null);

    try {
      const contact = lookupContact.trim();
      const isEmail = contact.includes('@');
      const param = isEmail ? `email=${encodeURIComponent(contact)}` : `phone=${encodeURIComponent(contact)}`;
      const res = await api.get(`/register/my-subscription?${param}`);
      setRegistrations(res.data);
    } catch (err) {
      console.error('Lookup failed:', err);
      const msg = err.response?.data?.message || 'No subscription record found for this contact. Please check your email or phone.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#111111] text-white flex flex-col font-body selection:bg-[#E8472A] selection:text-white">
      <Navbar />

      <main className="flex-grow pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-[#E8472A] transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Platform Home</span>
          </Link>
        </div>

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
            <span className="text-xs font-bold tracking-widest text-[#E8472A] uppercase font-display">
              Client Area
            </span>
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-wide uppercase">
            CLIENT <span className="text-[#E8472A]">PORTAL</span>
          </h1>
          <p className="mt-3 text-gray-400 text-sm sm:text-base leading-relaxed">
            Manage your personal training subscription, view membership details, check payment status, and verify your credentials.
          </p>
        </div>

        {/* Client Lookup Form */}
        <div className="max-w-xl mx-auto mb-12">
          <form
            onSubmit={handleLookup}
            className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-2.5 sm:p-3 shadow-2xl flex flex-col sm:flex-row gap-2.5 items-stretch"
          >
            <div className="relative flex-grow">
              <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={lookupContact}
                onChange={(e) => setLookupContact(e.target.value)}
                placeholder="Enter Registered Email or Phone..."
                className="w-full bg-[#111111] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#E8472A]"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-xl bg-[#E8472A] hover:bg-[#D03B20] text-white font-display text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#E8472A]/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 shrink-0"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Looking up...</span>
                </>
              ) : (
                <>
                  <UserCheck className="w-4 h-4" />
                  <span>Access Portal</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-gray-400">
            <span>Not registered yet?</span>
            <a
              href="/#register"
              className="text-[#E8472A] hover:underline font-semibold flex items-center gap-1"
            >
              <span>Enroll in a Subscription Plan</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Error notification */}
        {error && (
          <div className="max-w-xl mx-auto p-5 bg-red-950/40 border border-red-500/40 rounded-2xl text-center text-sm text-red-300">
            {error}
          </div>
        )}

        {/* Results */}
        {registrations && registrations.length > 0 && (
          <div className="space-y-6 animate-in zoom-in-95 duration-200">
            <h3 className="font-display text-xl font-bold uppercase tracking-wider text-white border-l-4 border-[#E8472A] pl-3">
              Your Active Subscriptions &amp; Enrolments ({registrations.length})
            </h3>

            {registrations.map((reg) => {
              const isPaid = reg.paymentStatus === 'Paid / Approved';
              const isPending = reg.paymentStatus === 'Pending (Pay at Counter)';

              return (
                <div
                  key={reg._id}
                  className="bg-[#1A1A1A] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"
                >
                  {/* Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
                    <div>
                      <h4 className="font-display text-2xl font-bold text-white">
                        {reg.fullName}
                      </h4>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Client ID: <span className="font-mono text-gray-300">{reg._id}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                          reg.subscriptionStatus === 'Active'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Subscription: {reg.subscriptionStatus || 'Active'}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                          isPaid
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : isPending
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                            : 'bg-red-500/20 text-red-300 border border-red-500/40'
                        }`}
                      >
                        {isPaid ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Clock className="w-3.5 h-3.5 text-amber-400" />}
                        {reg.paymentStatus}
                      </span>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-[#111111] p-4 rounded-2xl border border-white/5">
                      <span className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider block">
                        Selected Program / Plan
                      </span>
                      <p className="font-display text-lg font-bold text-white mt-1">
                        {reg.planName || 'Base Membership'}
                      </p>
                      {reg.planPrice > 0 && (
                        <span className="text-xs text-[#E8472A] font-semibold">
                          +PKR {reg.planPrice.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <div className="bg-[#111111] p-4 rounded-2xl border border-white/5">
                      <span className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider block">
                        Duration &amp; Months
                      </span>
                      <p className="font-display text-lg font-bold text-white mt-1">
                        {reg.months || 1} Month{reg.months > 1 ? 's' : ''}
                      </p>
                      <span className="text-xs text-gray-400">
                        Monthly: PKR {reg.monthlyFee?.toLocaleString()}/mo
                      </span>
                    </div>

                    <div className="bg-[#111111] p-4 rounded-2xl border border-white/5">
                      <span className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider block">
                        Start Date
                      </span>
                      <p className="font-display text-lg font-bold text-white mt-1">
                        {new Date(reg.startDate).toLocaleDateString()}
                      </p>
                      <span className="text-xs text-gray-400">
                        Enrolled: {new Date(reg.registeredAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="bg-[#111111] p-4 rounded-2xl border border-[#E8472A]/30">
                      <span className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider block">
                        Total Amount
                      </span>
                      <p className="font-display text-2xl font-extrabold text-[#E8472A] mt-1">
                        PKR {reg.totalAmount?.toLocaleString()}
                      </p>
                      <span className="text-xs text-gray-400">
                        {isPaid ? 'Fully Paid ✓' : 'Pay at Reception'}
                      </span>
                    </div>
                  </div>

                  {/* Quick Action Links */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/5">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <ShieldCheck className="w-4 h-4 text-[#E8472A]" />
                      <span>Need training plan changes or questions? Contact PeakForge Academy Desk directly via WhatsApp.</span>
                    </div>

                    <Link
                      to="/verify"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-gray-200 transition-colors"
                    >
                      <Award className="w-3.5 h-3.5 text-[#E8472A]" />
                      <span>Verify Credentials</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
