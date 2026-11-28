import React, { useState, useEffect } from 'react';
import {
  User, Mail, Phone, Calendar, HeartPulse, MapPin, CheckCircle,
  AlertTriangle, ShieldCheck, ArrowRight, Loader2, Sparkles, PlusCircle, Check,
  GraduationCap, Ticket, Dumbbell
} from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../api/axiosInstance';

export default function RegisterForm({ selectedPlan, selectedCourse, selectedEvent }) {
  const [courses, setCourses] = useState([]);
  const [events, setEvents] = useState([]);
  const [plans, setPlans] = useState([]);
  const [settings, setSettings] = useState({ gymFee: 2000, monthlyFee: 3000 });
  const [loadingData, setLoadingData] = useState(true);

  const [registrationType, setRegistrationType] = useState('Course Enrollment'); // 'Course Enrollment' | 'Event Booking' | 'Academy Membership'

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    age: '',
    gender: 'Male',
    address: '',
    city: 'Swabi',
    courseId: '',
    eventId: '',
    planId: '',
    months: 1,
    startDate: new Date().toISOString().split('T')[0],
    notes: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  // Fetch active courses, events, plans, and settings
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoadingData(true);
        const [coursesRes, eventsRes, plansRes, settingsRes] = await Promise.all([
          api.get('/courses').catch(() => ({ data: [] })),
          api.get('/events').catch(() => ({ data: [] })),
          api.get('/plans').catch(() => ({ data: [] })),
          api.get('/settings').catch(() => ({ data: null })),
        ]);
        setCourses(coursesRes.data || []);
        setEvents(eventsRes.data || []);
        setPlans(plansRes.data || []);
        if (settingsRes.data) {
          setSettings(settingsRes.data);
        }

        // Set default course if available
        if (coursesRes.data && coursesRes.data.length > 0 && !formData.courseId) {
          setFormData((prev) => ({ ...prev, courseId: coursesRes.data[0]._id }));
        }
      } catch (err) {
        console.error('Failed to load registration dependencies:', err);
      } finally {
        setLoadingData(false);
      }
    };
    fetchData();
  }, []);

  // Sync props if user clicked "Enroll in Course" in CoursesSection
  useEffect(() => {
    if (selectedCourse && selectedCourse._id) {
      setRegistrationType('Course Enrollment');
      setFormData((prev) => ({ ...prev, courseId: selectedCourse._id }));
    }
  }, [selectedCourse]);

  // Sync props if user clicked "Reserve Seat" in EventsSection
  useEffect(() => {
    if (selectedEvent && selectedEvent._id) {
      setRegistrationType('Event Booking');
      setFormData((prev) => ({ ...prev, eventId: selectedEvent._id }));
    }
  }, [selectedEvent]);

  // Sync props if user clicked "Select Membership"
  useEffect(() => {
    if (selectedPlan && selectedPlan._id) {
      setRegistrationType('Academy Membership');
      setFormData((prev) => ({ ...prev, planId: selectedPlan._id }));
    }
  }, [selectedPlan]);

  // Find active course / event / plan objects
  const currentCourse = courses.find((c) => c._id === formData.courseId) || courses[0] || null;
  const currentEvent = events.find((e) => e._id === formData.eventId) || events[0] || null;
  const currentPlan = plans.find((p) => p._id === formData.planId) || null;

  // Fee Calculations
  const gymFee = settings.gymFee || 2000;
  const monthlyRate = settings.monthlyFee || 3000;
  const monthsCount = Math.max(1, Number(formData.months) || 1);
  const totalMonthlyFee = monthlyRate * monthsCount;
  const planPrice = currentPlan ? currentPlan.price : 0;

  let grandTotal = 0;
  if (registrationType === 'Course Enrollment') {
    grandTotal = currentCourse ? currentCourse.price : 0;
  } else if (registrationType === 'Event Booking') {
    grandTotal = currentEvent ? (currentEvent.price || 0) : 0;
  } else {
    grandTotal = gymFee + totalMonthlyFee + planPrice;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessData(null);

    // Require either email or phone
    if (!formData.email?.trim() && !formData.phone?.trim()) {
      setErrorMessage('Please provide either an Email address or a Phone number to register.');
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        ...formData,
        registrationType,
        email: formData.email?.trim() || null,
        phone: formData.phone?.trim() || null,
        age: Number(formData.age),
        months: monthsCount,
        courseId: registrationType === 'Course Enrollment' ? (formData.courseId || currentCourse?._id) : null,
        eventId: registrationType === 'Event Booking' ? (formData.eventId || currentEvent?._id) : null,
        planId: registrationType === 'Academy Membership' ? (formData.planId || 'none') : null,
      };

      const res = await api.post('/register', payload);
      setSuccessData(res.data.registration || res.data);

      // Reset
      setFormData((prev) => ({
        ...prev,
        fullName: '',
        email: '',
        phone: '',
        age: '',
        address: '',
        notes: '',
      }));
    } catch (err) {
      console.error('Registration failed:', err);
      const msg = err.response?.data?.message || 'Registration failed. Please verify your details and try again.';
      setErrorMessage(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="register" className="py-24 bg-[#111111] relative overflow-hidden border-t border-white/5">
      <div id="enroll"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
            <span className="text-sm font-semibold tracking-widest text-[#E8472A] uppercase font-display">
              Online Admissions &amp; Registration
            </span>
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-wide uppercase">
            ACADEMY <span className="text-[#E8472A]">ENROLLMENT DESK</span>
          </h2>
          <p className="mt-4 text-gray-400 font-body text-base max-w-2xl mx-auto">
            Enroll in an accredited Strength &amp; Conditioning qualification, reserve a clinic seat, or join our athletic training facility.
          </p>
        </div>

        {/* Success Modal / Banner */}
        {successData && (
          <div className="max-w-3xl mx-auto mb-12 bg-gradient-to-r from-[#1c291e] to-[#162117] border-2 border-emerald-500/50 rounded-3xl p-8 sm:p-10 shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <CheckCircle className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase">
                  Enrollment Successful!
                </h3>
                <p className="text-sm text-emerald-400 font-medium mt-0.5">
                  Welcome to PeakForge Strength &amp; Conditioning Academy, {successData.fullName}!
                </p>
              </div>
            </div>

            <div className="bg-black/50 rounded-2xl p-6 space-y-3 border border-white/10 text-sm">
              <div className="flex justify-between text-xs text-gray-300">
                <span>Registration Category:</span>
                <span className="font-bold text-white">{successData.registrationType || 'Course Enrollment'}</span>
              </div>

              {successData.courseName && (
                <div className="flex justify-between text-xs text-gray-300">
                  <span>Selected Qualification:</span>
                  <span className="font-bold text-[#E8472A]">{successData.courseName}</span>
                </div>
              )}

              {successData.eventName && (
                <div className="flex justify-between text-xs text-gray-300">
                  <span>Reserved Event / Workshop:</span>
                  <span className="font-bold text-[#E8472A]">{successData.eventName}</span>
                </div>
              )}

              <div className="border-t border-white/10 pt-3 flex justify-between text-base">
                <span className="font-display font-bold text-white uppercase">Total Amount Due:</span>
                <span className="font-display font-extrabold text-[#E8472A] text-xl">
                  PKR {successData.totalAmount?.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between text-xs pt-1">
                <span className="text-gray-400">Payment Status:</span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {successData.paymentStatus || 'Pending (Pay at Reception / Bank Transfer)'}
                </span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs text-gray-300 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <strong>Next Step:</strong> Present your Name or Phone number at our Admissions Desk in Panjpir, Swabi, or complete payment via official bank transfer to confirm your seat and receive your syllabus dossier.
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSuccessData(null)}
              className="mt-6 w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Enroll Another Student / Register Again
            </button>
          </div>
        )}

        {/* Form Container */}
        <div className="max-w-4xl mx-auto bg-[#161616] border border-white/10 rounded-3xl p-4 sm:p-8 lg:p-12 shadow-2xl">
          {/* Registration Type Selector Tabs */}
          <div className="mb-8">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
              Choose What You Are Registering For:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setRegistrationType('Course Enrollment')}
                className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                  registrationType === 'Course Enrollment'
                    ? 'border-[#E8472A] bg-[#E8472A]/15 text-white shadow-lg shadow-[#E8472A]/10'
                    : 'border-white/5 bg-[#111111] text-gray-400 hover:border-white/20'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  registrationType === 'Course Enrollment' ? 'bg-[#E8472A] text-white' : 'bg-white/5 text-gray-400'
                }`}>
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-display font-bold text-sm block text-white uppercase">
                    Course Certification
                  </span>
                  <span className="text-[11px] text-gray-400 block mt-0.5">
                    Level 1 – 3 S&amp;C Diplomas
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setRegistrationType('Event Booking')}
                className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                  registrationType === 'Event Booking'
                    ? 'border-[#E8472A] bg-[#E8472A]/15 text-white shadow-lg shadow-[#E8472A]/10'
                    : 'border-white/5 bg-[#111111] text-gray-400 hover:border-white/20'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  registrationType === 'Event Booking' ? 'bg-[#E8472A] text-white' : 'bg-white/5 text-gray-400'
                }`}>
                  <Ticket className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-display font-bold text-sm block text-white uppercase">
                    Workshop &amp; Clinic
                  </span>
                  <span className="text-[11px] text-gray-400 block mt-0.5">
                    Hands-on Seminars &amp; Summit
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setRegistrationType('Academy Membership')}
                className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                  registrationType === 'Academy Membership'
                    ? 'border-[#E8472A] bg-[#E8472A]/15 text-white shadow-lg shadow-[#E8472A]/10'
                    : 'border-white/5 bg-[#111111] text-gray-400 hover:border-white/20'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  registrationType === 'Academy Membership' ? 'bg-[#E8472A] text-white' : 'bg-white/5 text-gray-400'
                }`}>
                  <Dumbbell className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-display font-bold text-sm block text-white uppercase">
                    Academy Gym Access
                  </span>
                  <span className="text-[11px] text-gray-400 block mt-0.5">
                    Facility &amp; Platform Access
                  </span>
                </div>
              </button>
            </div>
          </div>

          {errorMessage && (
            <div className="mb-8 p-4 rounded-2xl bg-red-500/15 border border-red-500/40 text-red-300 text-sm flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-red-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* 1. Academic Selection based on category */}
            <div className="bg-[#111111] border border-white/10 rounded-2xl p-6 space-y-4">
              <h4 className="font-display text-base font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-white/10 pb-3">
                <Sparkles className="w-4 h-4 text-[#E8472A]" />
                {registrationType === 'Course Enrollment' && 'Select Academic Course / Qualification'}
                {registrationType === 'Event Booking' && 'Select Workshop, Summit or Masterclass'}
                {registrationType === 'Academy Membership' && 'Select Facility Duration & Membership Plan'}
              </h4>

              {/* COURSE ENROLLMENT SELECTION */}
              {registrationType === 'Course Enrollment' && (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Available S&amp;C Qualifications
                  </label>
                  {courses.length === 0 ? (
                    <div className="py-3 text-sm text-gray-400">Loading courses...</div>
                  ) : (
                      <select
                        name="courseId"
                        value={formData.courseId}
                        onChange={handleChange}
                        className="w-full max-w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-3.5 sm:px-4 py-3 text-xs sm:text-sm font-bold text-white focus:outline-none focus:border-[#E8472A] truncate"
                      >
                      {courses.map((c) => (
                        <option key={c._id} value={c._id}>
                          {c.code ? `[${c.code}] ` : ''}{c.title} ({c.duration}) — PKR {c.price?.toLocaleString()}
                        </option>
                      ))}
                    </select>
                  )}

                  {currentCourse && (
                    <div className="mt-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-gray-300 flex flex-wrap items-center justify-between gap-2">
                      <span><strong>Format:</strong> {currentCourse.format}</span>
                      <span><strong>Duration:</strong> {currentCourse.duration}</span>
                      <span className="text-[#E8472A] font-bold">Tuition: PKR {currentCourse.price?.toLocaleString()}</span>
                    </div>
                  )}
                </div>
              )}

              {/* EVENT BOOKING SELECTION */}
              {registrationType === 'Event Booking' && (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Available Workshops &amp; Applied Clinics
                  </label>
                  {events.length === 0 ? (
                    <div className="py-3 text-sm text-gray-400">Loading upcoming clinics...</div>
                  ) : (
                      <select
                        name="eventId"
                        value={formData.eventId}
                        onChange={handleChange}
                        className="w-full max-w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-3.5 sm:px-4 py-3 text-xs sm:text-sm font-bold text-white focus:outline-none focus:border-[#E8472A] truncate"
                      >
                      {events.map((ev) => (
                        <option key={ev._id} value={ev._id}>
                          [{ev.eventType}] {ev.title} ({ev.date} - {ev.city}) — {ev.price ? `PKR ${ev.price.toLocaleString()}` : 'FREE ENTRY'}
                        </option>
                      ))}
                    </select>
                  )}

                  {currentEvent && (
                    <div className="mt-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-gray-300 flex flex-wrap items-center justify-between gap-2">
                      <span><strong>Date &amp; Time:</strong> {currentEvent.date} ({currentEvent.time})</span>
                      <span><strong>Venue:</strong> {currentEvent.venue}, {currentEvent.city}</span>
                      <span className="text-emerald-400 font-bold">
                        {currentEvent.price ? `Fee: PKR ${currentEvent.price.toLocaleString()}` : 'FREE ENTRY'}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* GYM MEMBERSHIP SELECTION */}
              {registrationType === 'Academy Membership' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Duration (Months)
                    </label>
                    <select
                      name="months"
                      value={formData.months}
                      onChange={handleChange}
                      className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                    >
                      <option value={1}>1 Month (PKR {monthlyRate.toLocaleString()})</option>
                      <option value={2}>2 Months (PKR {(monthlyRate * 2).toLocaleString()})</option>
                      <option value={3}>3 Months (PKR {(monthlyRate * 3).toLocaleString()})</option>
                      <option value={6}>6 Months (PKR {(monthlyRate * 6).toLocaleString()})</option>
                      <option value={12}>12 Months (PKR {(monthlyRate * 12).toLocaleString()})</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Optional Training Program
                    </label>
                    <select
                      name="planId"
                      value={formData.planId}
                      onChange={handleChange}
                      className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                    >
                      <option value="">None (Base Gym Membership Only)</option>
                      {plans.map((p) => (
                        <option key={p._id} value={p._id}>
                          + {p.name} ({p.duration}) — +PKR {p.price?.toLocaleString()}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* 2. Student / Applicant Personal Information */}
            <div className="bg-[#111111] border border-white/10 rounded-2xl p-6 space-y-5">
              <h4 className="font-display text-base font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-white/10 pb-3">
                <User className="w-4 h-4 text-[#E8472A]" />
                Applicant Information
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Full Legal Name <span className="text-[#E8472A]">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Asad Ullah Khan"
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    City / Domicile
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Swabi, Islamabad, Peshawar"
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#E8472A]"
                  />
                </div>
              </div>

              {/* Flexible Contact: Email OR Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                      Email Address
                    </label>
                    <span className="text-[10px] text-gray-400 font-medium">(or Phone below)</span>
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. coach@example.com"
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                      WhatsApp / Phone
                    </label>
                    <span className="text-[10px] text-gray-400 font-medium">(or Email above)</span>
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +92 313 1234567"
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#E8472A]"
                  />
                </div>
              </div>

              {/* Age & Gender */}
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Age <span className="text-[#E8472A]">*</span>
                  </label>
                  <input
                    type="number"
                    name="age"
                    min="14"
                    max="80"
                    value={formData.age}
                    onChange={handleChange}
                    required
                    placeholder="e.g. 24"
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Gender <span className="text-[#E8472A]">*</span>
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                  Academic Background or Health Notes (Optional)
                </label>
                <textarea
                  name="notes"
                  rows="2"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="e.g. BSc Sports Science student, or certified gym trainer aiming for Level 2..."
                  className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl p-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#E8472A]"
                ></textarea>
              </div>
            </div>

            {/* 3. Fee Breakdown & Real-Time Calculation */}
            <div className="bg-gradient-to-r from-[#201514] to-[#1F1F1F] border border-[#E8472A]/40 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <h5 className="font-display text-base font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#E8472A]" />
                  Tuition &amp; Fee Breakdown
                </h5>
                <span className="text-[11px] font-semibold text-gray-400">
                  Manual Reception / Bank Transfer
                </span>
              </div>

              <div className="space-y-2 text-sm">
                {registrationType === 'Course Enrollment' && (
                  <div className="flex justify-between text-gray-300 text-xs sm:text-sm">
                    <span>Course Tuition ({currentCourse?.title || 'Selected Course'}):</span>
                    <span className="font-bold text-white">
                      PKR {(currentCourse?.price || 0).toLocaleString()}
                    </span>
                  </div>
                )}

                {registrationType === 'Event Booking' && (
                  <div className="flex justify-between text-gray-300 text-xs sm:text-sm">
                    <span>Workshop Registration ({currentEvent?.title || 'Selected Event'}):</span>
                    <span className="font-bold text-white">
                      {currentEvent?.price ? `PKR ${currentEvent.price.toLocaleString()}` : 'FREE ENTRY'}
                    </span>
                  </div>
                )}

                {registrationType === 'Academy Membership' && (
                  <>
                    <div className="flex justify-between text-gray-300 text-xs">
                      <span>One-Time Admission Fee:</span>
                      <span className="font-bold text-white">PKR {gymFee.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-gray-300 text-xs">
                      <span>Monthly Training ({monthsCount} mo &times; PKR {monthlyRate.toLocaleString()}):</span>
                      <span className="font-bold text-white">PKR {totalMonthlyFee.toLocaleString()}</span>
                    </div>
                    {planPrice > 0 && (
                      <div className="flex justify-between text-gray-300 text-xs">
                        <span>Add-on Program ({currentPlan?.name}):</span>
                        <span className="font-bold text-[#E8472A]">+PKR {planPrice.toLocaleString()}</span>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="font-display text-sm font-bold text-gray-300 uppercase tracking-wider block">
                    Total Payable Amount:
                  </span>
                  <span className="text-[11px] text-amber-300 font-medium">
                    Status: Pending (Pay at Counter / Bank Transfer)
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-sm font-bold text-[#E8472A]">PKR</span>
                  <span className="font-display text-3xl font-extrabold text-white">
                    {grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-full bg-[#E8472A] hover:bg-[#D03B20] text-white font-bold text-base uppercase tracking-wider transition-all duration-300 shadow-xl shadow-[#E8472A]/30 flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Processing Admissions Record...</span>
                </>
              ) : (
                <>
                  <span>Submit Enrollment Application</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
