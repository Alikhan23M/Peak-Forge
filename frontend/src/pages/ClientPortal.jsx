import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  UserCheck, Search, Clock, ShieldCheck, ArrowRight, ArrowLeft, Loader2,
  Award, GraduationCap, Calendar, Dumbbell, MapPin, CheckCircle2
} from 'lucide-react';
import api from '../api/axiosInstance';
import Navbar from '../components/Navbar';
import { WhatsAppIcon } from '../components/SocialIcons';

export default function ClientPortal() {
  const [lookupContact, setLookupContact] = useState('');
  const [loading, setLoading] = useState(false);
  const [registrations, setRegistrations] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState(null);
  const [whatsappNumber, setWhatsappNumber] = useState('+92 313 9000000');

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await api.get('/settings');
        if (res.data?.whatsapp) {
          setWhatsappNumber(res.data.whatsapp);
        }
      } catch (err) {
        console.error('Failed to load contact settings:', err);
      }
    };
    fetchSettings();
  }, []);

  const handleLookup = async (e) => {
    e.preventDefault();
    const contact = lookupContact.trim();
    if (!contact) return;

    setLoading(true);
    setError(null);
    setRegistrations([]);
    setCertificates([]);
    setHasSearched(false);

    try {
      const [regResult, certResult] = await Promise.allSettled([
        api.get(`/register/my-subscription?contact=${encodeURIComponent(contact)}`),
        api.get(`/issued-certs/lookup?contact=${encodeURIComponent(contact)}`),
      ]);

      const regs =
        regResult.status === 'fulfilled' && Array.isArray(regResult.value.data)
          ? regResult.value.data
          : [];
      const certs =
        certResult.status === 'fulfilled' && Array.isArray(certResult.value.data)
          ? certResult.value.data
          : [];

      if (regs.length === 0 && certs.length === 0) {
        const regMsg = regResult.status === 'rejected' ? regResult.reason?.response?.data?.message : null;
        setError(regMsg || 'No enrollment, membership, or certificate records were found for this email or phone.');
      } else {
        setRegistrations(regs);
        setCertificates(certs);
      }
    } catch (err) {
      console.error('Portal lookup failed:', err);
      setError('Lookup failed. Please check your email or phone number and try again.');
    } finally {
      setHasSearched(true);
      setLoading(false);
    }
  };

  const cleanWhatsapp = (whatsappNumber || '').replace(/[^0-9]/g, '');
  const whatsappUrl = cleanWhatsapp ? `https://wa.me/${cleanWhatsapp}` : '';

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
              Student &amp; Athlete Area
            </span>
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-wide uppercase">
            CLIENT <span className="text-[#E8472A]">PORTAL</span>
          </h1>
          <p className="mt-3 text-gray-400 text-sm sm:text-base leading-relaxed">
            View your active course enrollments, workshop seats, academy memberships, payment approvals, and issued certificates.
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
            <Link
              to="/#enroll"
              className="text-[#E8472A] hover:underline font-semibold flex items-center gap-1"
            >
              <span>Enroll in a Course or Program</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Error notification */}
        {error && (
          <div className="max-w-xl mx-auto p-5 bg-red-950/40 border border-red-500/40 rounded-2xl text-center text-sm text-red-300">
            {error}
          </div>
        )}

        {/* Enrollment & Subscription Results */}
        {registrations.length > 0 && (
          <div className="space-y-6 animate-in zoom-in-95 duration-200 mb-12">
            <h2 className="font-display text-xl font-bold uppercase tracking-wider text-white border-l-4 border-[#E8472A] pl-3">
              Your Enrollments &amp; Subscriptions ({registrations.length})
            </h2>

            {registrations.map((reg) => {
              const isPaid = reg.paymentStatus === 'Paid / Approved';
              const isPending = reg.paymentStatus === 'Pending (Pay at Counter)';
              const isCourse = reg.registrationType === 'Course Enrollment';
              const isEvent = reg.registrationType === 'Event Booking';

              const programTitle = isCourse
                ? reg.courseName || reg.courseId?.title || 'Academic Course'
                : isEvent
                ? reg.eventName || reg.eventId?.title || 'Workshop / Clinic'
                : reg.planName || 'Base Facility Membership';

              return (
                <div
                  key={reg._id}
                  className="bg-[#1A1A1A] border border-white/10 rounded-3xl p-5 sm:p-8 shadow-2xl space-y-6"
                >
                  {/* Top Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        {isCourse ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-950/70 text-purple-300 border border-purple-500/30">
                            <GraduationCap className="w-3 h-3" /> Course Enrollment
                          </span>
                        ) : isEvent ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-950/70 text-amber-300 border border-amber-500/30">
                            <Calendar className="w-3 h-3" /> Event Booking
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E8472A]/20 text-[#E8472A] border border-[#E8472A]/30">
                            <Dumbbell className="w-3 h-3" /> Facility Membership
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white">
                        {reg.fullName}
                      </h3>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Record ID: <span className="font-mono text-gray-300">{reg._id}</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                          reg.subscriptionStatus === 'Active'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        Status: {reg.subscriptionStatus || 'Active'}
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
                        {isPaid ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        ) : (
                          <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        )}
                        {reg.paymentStatus}
                      </span>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-[#111111] p-4 rounded-2xl border border-white/5">
                      <span className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider block">
                        {isCourse ? 'Enrolled Course' : isEvent ? 'Reserved Event' : 'Selected Plan'}
                      </span>
                      <p className="font-display text-base sm:text-lg font-bold text-white mt-1 leading-snug">
                        {programTitle}
                      </p>
                      {!isCourse && !isEvent && reg.planPrice > 0 && (
                        <span className="text-xs text-[#E8472A] font-semibold">
                          +PKR {reg.planPrice.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <div className="bg-[#111111] p-4 rounded-2xl border border-white/5">
                      <span className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider block">
                        {isCourse ? 'Format & Duration' : isEvent ? 'Schedule & Venue' : 'Duration & Rate'}
                      </span>
                      {isCourse ? (
                        <>
                          <p className="font-display text-base sm:text-lg font-bold text-white mt-1">
                            {reg.courseId?.duration || 'Cohort Schedule'}
                          </p>
                          <span className="text-xs text-gray-400 line-clamp-2">
                            {reg.courseId?.format || reg.courseId?.level || 'Hybrid Practical Program'}
                          </span>
                        </>
                      ) : isEvent ? (
                        <>
                          <p className="font-display text-base sm:text-lg font-bold text-white mt-1">
                            {reg.eventId?.date || 'Scheduled Date'}
                          </p>
                          <span className="text-xs text-gray-400 inline-flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3 h-3 text-[#E8472A] shrink-0" />
                            <span>{reg.eventId?.city || 'Swabi Campus'}</span>
                          </span>
                        </>
                      ) : (
                        <>
                          <p className="font-display text-lg font-bold text-white mt-1">
                            {reg.months || 1} Month{reg.months > 1 ? 's' : ''}
                          </p>
                          <span className="text-xs text-gray-400">
                            Monthly: PKR {reg.monthlyFee?.toLocaleString()}/mo
                          </span>
                        </>
                      )}
                    </div>

                    <div className="bg-[#111111] p-4 rounded-2xl border border-white/5">
                      <span className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider block">
                        Start Date
                      </span>
                      <p className="font-display text-lg font-bold text-white mt-1">
                        {new Date(reg.startDate).toLocaleDateString()}
                      </p>
                      <span className="text-xs text-gray-400">
                        Submitted: {new Date(reg.registeredAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="bg-[#111111] p-4 rounded-2xl border border-[#E8472A]/30">
                      <span className="text-[10px] uppercase font-semibold text-gray-400 tracking-wider block">
                        {isCourse ? 'Course Tuition' : isEvent ? 'Seat Fee' : 'Total Fee'}
                      </span>
                      <p className="font-display text-2xl font-extrabold text-[#E8472A] mt-1">
                        PKR {reg.totalAmount?.toLocaleString()}
                      </p>
                      <span className="text-xs text-gray-400">
                        {isPaid ? 'Confirmed & Paid' : 'Pay at Desk / Transfer'}
                      </span>
                    </div>
                  </div>

                  {/* Quick Action Footer */}
                  <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-white/5">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <ShieldCheck className="w-4 h-4 text-[#E8472A] shrink-0" />
                      <span>Need schedule updates or assistance? Message our Admissions Desk directly.</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {whatsappUrl && (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 border border-emerald-500/30 text-xs font-semibold text-emerald-300 hover:text-white transition-colors"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5" />
                          <span>WhatsApp Desk</span>
                        </a>
                      )}

                      <Link
                        to="/verify"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-gray-200 transition-colors"
                      >
                        <Award className="w-3.5 h-3.5 text-[#E8472A]" />
                        <span>Verify Credentials</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Issued Credentials Associated With Account */}
        {hasSearched && certificates.length > 0 && (
          <div className="space-y-4 animate-in zoom-in-95 duration-200">
            <h2 className="font-display text-xl font-bold uppercase tracking-wider text-white border-l-4 border-emerald-500 pl-3">
              Issued Academy Certificates ({certificates.length})
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certificates.map((cert) => (
                <div
                  key={cert._id}
                  className="bg-[#1A1A1A] border border-emerald-500/25 rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        {cert.status || 'Active'}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#E8472A]">
                        {cert.verificationKey}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white leading-snug">
                      {cert.certificateTitle}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">
                      Recipient: <span className="text-gray-200 font-medium">{cert.clientName}</span> &bull; Issued{' '}
                      {cert.issueDate ? new Date(cert.issueDate).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>

                  <Link
                    to={`/verify/${cert.verificationKey}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#E8472A] hover:bg-[#D03B20] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>View &amp; Download Certificate</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
