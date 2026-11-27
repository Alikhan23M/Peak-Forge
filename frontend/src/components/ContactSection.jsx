import React, { useState } from 'react';
import {
  MapPin, Phone, Mail, Clock, Send, MessageSquare,
  CheckCircle2, AlertCircle, ShieldCheck, HelpCircle
} from 'lucide-react';
import { WhatsAppIcon, FacebookIcon, InstagramIcon } from './SocialIcons';

export default function ContactSection({ settings }) {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    category: 'Course Enrollment Inquiry',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: '',
        contact: '',
        category: 'Course Enrollment Inquiry',
        message: '',
      });
    }, 600);
  };

  const address = settings?.address || 'PeakForge Strength & Conditioning Academy, Main Jahangira Road, Near Educator School Panjpir, Swabi';
  const email = settings?.email || 'finessfactoryGYm@gmail.com';
  const phone = settings?.phone || '+92 313 9000000';
  const whatsappNumber = (settings?.whatsapp || '+92 313 9000000').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;
  const facebookUrl = settings?.facebookUrl || 'https://www.facebook.com/share/1NUvECVRiR/';

  return (
    <section id="contact" className="py-24 bg-[#0d0d0d] relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
            <span className="text-sm font-semibold tracking-widest text-[#E8472A] uppercase font-display">
              Connect With Us
            </span>
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-wide uppercase">
            CONTACT <span className="text-[#E8472A]">THE ACADEMY</span>
          </h2>
          <p className="mt-4 text-gray-400 font-body text-base">
            Have questions about Course enrollment, workshop seating, or institutional sports science partnerships? Get in touch with our admissions desk.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact Cards & Campus Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#141414] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
              <h3 className="font-display text-xl font-bold text-white uppercase flex items-center gap-2.5 border-b border-white/10 pb-4">
                <MapPin className="w-5 h-5 text-[#E8472A]" />
                Academy Headquarters
              </h3>

              <div className="space-y-5 text-sm text-gray-300">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5 text-[#E8472A]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold text-gray-400 block font-display">Campus Location</span>
                    <span className="text-white font-medium leading-relaxed block mt-0.5">
                      {address}
                    </span>
                  </div>
                </div>

                {/* WhatsApp Direct */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5 text-emerald-400">
                    <WhatsAppIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold text-gray-400 block font-display">Direct WhatsApp Admissions</span>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-emerald-400 font-bold hover:underline block mt-0.5"
                    >
                      {settings?.whatsapp || '+92 313 9000000'} (Click to Chat)
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5 text-[#E8472A]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold text-gray-400 block font-display">Office Telephone</span>
                    <a
                      href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
                      className="text-white font-medium hover:text-[#E8472A] transition-colors block mt-0.5"
                    >
                      {phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5 text-[#E8472A]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold text-gray-400 block font-display">Official Email</span>
                    <a
                      href={`mailto:${email}`}
                      className="text-white font-medium hover:text-[#E8472A] transition-colors block mt-0.5 break-all"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3.5 pt-2 border-t border-white/5">
                  <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5 text-[#E8472A]">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold text-gray-400 block font-display">Admissions &amp; Floor Timings</span>
                    <span className="text-white text-xs block mt-0.5">
                      {settings?.weekdayHours || 'Monday – Saturday: 6:00 AM – 11:30 PM'}
                    </span>
                    <span className="text-gray-400 text-[11px] block mt-0.5">
                      {settings?.sundayHours || 'Sunday: 4:00 PM – 10:00 PM'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social link buttons */}
            <div className="p-5 rounded-2xl bg-[#141414] border border-white/10 flex items-center justify-between gap-4">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Official Channels:
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white flex items-center justify-center transition-colors border border-blue-500/30"
                  title="Academy Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white flex items-center justify-center transition-colors border border-emerald-500/30"
                  title="WhatsApp"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
                {settings?.instagramUrl && (
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-xl bg-pink-600/20 hover:bg-pink-600 text-pink-400 hover:text-white flex items-center justify-center transition-colors border border-pink-500/30"
                    title="Instagram"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Direct Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#141414] border border-white/10 rounded-3xl p-6 sm:p-10 shadow-xl">
              <h3 className="font-display text-2xl font-bold text-white uppercase mb-2">
                Send Direct Inquiry
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 mb-8">
                Submit your inquiry and our academic advisor will reach out to you via WhatsApp or Email within 24 hours.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3 animate-in zoom-in-95 duration-300">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-display text-xl font-bold text-white uppercase">
                    Inquiry Transmitted Successfully
                  </h4>
                  <p className="text-xs text-gray-300 max-w-md mx-auto">
                    Thank you! Our admissions coordinator has received your message and will connect with you promptly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Asad Ullah Khan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#E8472A] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                        WhatsApp Number or Email *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. +92 313 1234567 or email"
                        value={formData.contact}
                        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                        className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#E8472A] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E8472A] transition-colors"
                    >
                      <option value="Course Enrollment Inquiry">Course Enrollment Inquiry</option>
                      <option value="Workshop & Event Registration">Workshop &amp; Event Registration</option>
                      <option value="Certificate Verification Assistance">Certificate Verification Assistance</option>
                      <option value="Campus Facility & Gym Membership">Campus Facility &amp; Gym Membership</option>
                      <option value="Institutional & Club Sports Science Partnership">Institutional &amp; Club Sports Science Partnership</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Message / Question
                    </label>
                    <textarea
                      rows="4"
                      required
                      placeholder="Tell us what you would like to know or which batch you wish to join..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl p-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#E8472A] transition-colors"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-full bg-[#E8472A] hover:bg-[#D03B20] text-white font-bold text-sm uppercase tracking-wider transition-all duration-300 shadow-xl shadow-[#E8472A]/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Transmitting Message...' : 'Send Inquiry To Admissions'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
