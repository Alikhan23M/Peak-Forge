import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, MapPin, Phone, Mail, Clock, ArrowUp, Lock, ShieldCheck, GraduationCap, Award } from 'lucide-react';
import { TwitterIcon, FacebookIcon, InstagramIcon, YoutubeIcon, WhatsAppIcon } from '../components/SocialIcons';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CoursesSection from '../components/CoursesSection';
import FitnessTools from '../components/FitnessTools';
import EventsSection from '../components/EventsSection';
import TeamSection from '../components/TeamSection';
import AboutSection from '../components/AboutSection';
import ContactSection from '../components/ContactSection';
import RegisterForm from '../components/RegisterForm';
import api from '../api/axiosInstance';

export default function Home() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const [settings, setSettings] = useState({
    address: 'PeakForge Strength & Conditioning Academy, Main Jahangira Road, Near Educator School Panjpir, Swabi',
    email: 'finessfactoryGYm@gmail.com',
    phone: '+92 313 9000000',
    whatsapp: '+92 313 9000000',
    weekdayHours: 'Monday – Saturday: 6:00 AM – 11:30 PM',
    sundayHours: 'Sunday: 4:00 PM – 10:00 PM',
    hoursNote: 'Evidence-Based S&C Education & Athletic Facility',
    facebookUrl: 'https://www.facebook.com/share/1NUvECVRiR/',
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await api.get('/settings');
        if (res.data) {
          setSettings((prev) => ({ ...prev, ...res.data }));
        }
      } catch (err) {
        console.error('Failed to load settings for homepage:', err);
      }
    };
    fetchSettings();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cleanWhatsapp = (settings.whatsapp || '+92 313 9000000').replace(/[^0-9]/g, '');
  const whatsappLink = `https://wa.me/${cleanWhatsapp}`;

  return (
    <div className="min-h-screen bg-[#111111] text-white flex flex-col selection:bg-[#E8472A] selection:text-white relative">
      {/* Header & Sticky Navbar */}
      <Navbar />

      {/* Main Sections: Home, Courses, Fitness Tools, Events, Team, About Us, Contact */}
      <main className="flex-grow">
        {/* 1. HOME SECTION */}
        <Hero settings={settings} />

        {/* 2. COURSES SECTION */}
        <CoursesSection
          onSelectCourse={(course) => {
            setSelectedCourse(course);
            setSelectedEvent(null);
          }}
        />

        {/* 3. FITNESS TOOLS SECTION */}
        <FitnessTools />

        {/* 4. EVENTS SECTION */}
        <EventsSection
          onSelectEvent={(event) => {
            setSelectedEvent(event);
            setSelectedCourse(null);
          }}
        />

        {/* 5. TEAM / FACULTY SECTION */}
        <TeamSection />

        {/* 6. ABOUT US SECTION */}
        <AboutSection />

        {/* 7. CONTACT SECTION */}
        <ContactSection settings={settings} />

        {/* ADMISSIONS & ENROLLMENT DESK */}
        <RegisterForm
          selectedCourse={selectedCourse}
          selectedEvent={selectedEvent}
          selectedPlan={selectedPlan}
        />
      </main>

      {/* Floating WhatsApp Contact Button (Icon Only) */}
      <aside aria-label="Quick WhatsApp Contact" className="fixed bottom-6 right-6 z-40">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 flex items-center justify-center bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 border border-emerald-400/40"
          title="Chat with PeakForge Academy on WhatsApp"
          aria-label="Chat on WhatsApp"
        >
          <WhatsAppIcon className="w-7 h-7 text-white" />
        </a>
      </aside>

      {/* Footer */}
      <footer className="bg-[#0A0A0A] border-t border-white/10 pt-16 pb-8 text-gray-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
            {/* Column 1: Brand & Bio */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src="/peakforge-logo.jpg"
                  alt="PeakForge Crest"
                  className="w-12 h-12 rounded-full object-cover border border-[#D4AF37]/60 shadow-lg shadow-[#D4AF37]/20 shrink-0"
                />
                <div className="flex flex-col">
                  <span className="font-display text-xl font-bold tracking-wider text-white">
                    PEAK<span className="text-[#E8472A]">FORGE</span>
                  </span>
                  <span className="text-[10px] tracking-widest text-[#D4AF37] -mt-0.5 font-body font-semibold">
                    STRENGTH &amp; CONDITIONING ACADEMY
                  </span>
                  <span className="text-[9px] tracking-[0.2em] text-gray-400 uppercase mt-0.5">
                    Train | Perform | Transform
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-400 leading-relaxed font-body">
                Pakistan&apos;s premier strength and conditioning educational academy. Delivering accredited Level 1&ndash;3 coaching certifications, biomechanics labs, and athletic performance summits.
              </p>

              {/* Social Channels */}
              <div className="flex items-center gap-2 pt-2">
                <a
                  href={settings.facebookUrl || 'https://www.facebook.com/share/1NUvECVRiR/'}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#E8472A] flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                  title="Academy Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-emerald-600 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                  title="Direct Admissions WhatsApp"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>

                {settings.instagramUrl && (
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#E8472A] flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                    title="Instagram Profile"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Column 2: Quick Navigation */}
            <div>
              <h4 className="font-display text-base font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-[#E8472A] pl-3">
                Academy Navigation
              </h4>
              <ul className="space-y-2.5 text-xs text-gray-400 font-medium">
                <li><a href="#hero" className="hover:text-[#E8472A] transition-colors">Home</a></li>
                <li><a href="#courses" className="hover:text-[#E8472A] transition-colors">Academic Courses</a></li>
                <li><a href="#fitness-tools" className="hover:text-[#E8472A] transition-colors">Sports Science Fitness Tools</a></li>
                <li><a href="#events" className="hover:text-[#E8472A] transition-colors">Workshops &amp; Seminars</a></li>
                <li><a href="#team" className="hover:text-[#E8472A] transition-colors">Faculty &amp; Leadership</a></li>
                <li><a href="#about" className="hover:text-[#E8472A] transition-colors">About Us</a></li>
                <li><a href="#contact" className="hover:text-[#E8472A] transition-colors">Contact &amp; Campus</a></li>
                <li><a href="#enroll" className="hover:text-[#E8472A] text-white transition-colors font-bold">Online Admissions Desk &rarr;</a></li>
              </ul>
            </div>

            {/* Column 3: Campus Location & Contacts */}
            <div>
              <h4 className="font-display text-base font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-[#E8472A] pl-3">
                Campus Location
              </h4>
              <ul className="space-y-3.5 text-xs text-gray-400">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#E8472A] shrink-0 mt-0.5" />
                  <span className="leading-snug text-gray-300 font-medium">
                    {settings.address}
                  </span>
                </li>

                <li className="flex items-center gap-3">
                  <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-emerald-400 text-gray-200 transition-colors font-semibold"
                  >
                    WhatsApp: {settings.whatsapp || '+92 313 9000000'}
                  </a>
                </li>

                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#E8472A] shrink-0" />
                  <a
                    href={`mailto:${settings.email || 'finessfactoryGYm@gmail.com'}`}
                    className="hover:text-[#E8472A] transition-colors font-medium break-all"
                  >
                    {settings.email || 'finessfactoryGYm@gmail.com'}
                  </a>
                </li>

                <li className="pt-2">
                  <Link
                    to="/verify"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:text-white hover:bg-emerald-500 transition-colors font-bold text-[11px]"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verify Issued Certificate ID &rarr;</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Hours & Academic Accreditation */}
            <div>
              <h4 className="font-display text-base font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-[#E8472A] pl-3">
                Operational Timings
              </h4>
              <ul className="space-y-2.5 text-xs text-gray-400">
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#E8472A] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-medium block">Weekdays &amp; Saturday</span>
                    <span className="text-[11px] text-gray-400">
                      {settings.weekdayHours}
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-2.5 pt-1">
                  <Clock className="w-4 h-4 text-[#E8472A] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-medium block">Sunday Hours</span>
                    <span className="text-[11px] text-gray-400">
                      {settings.sundayHours}
                    </span>
                  </div>
                </li>
              </ul>

              <div className="mt-4 p-3 rounded-xl bg-white/[0.02] border border-white/10 text-[11px] text-gray-300">
                <span className="text-[#E8472A] font-bold block uppercase tracking-wider text-[10px] mb-0.5 font-display">
                  Evidence-Based Sports Science
                </span>
                <span>Bridging academic exercise physiology with practical coaching mastery.</span>
              </div>
            </div>
          </div>

          {/* Bottom Copyright, Discreet Admin Login & Back-to-Top */}
          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
            <p>
              &copy; {new Date().getFullYear()} PeakForge Strength &amp; Conditioning Academy. All rights reserved. Panjpir, Swabi.
            </p>

            <div className="flex items-center gap-6">
              <Link
                to="/admin/login"
                className="inline-flex items-center gap-1.5 text-gray-500 hover:text-gray-300 transition-colors text-[11px] font-medium"
                title="Staff & Management Access"
              >
                <Lock className="w-3.5 h-3.5 text-gray-500 group-hover:text-gray-300" />
                <span>Admin Login</span>
              </Link>

              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 text-gray-400 hover:text-[#E8472A] transition-colors cursor-pointer"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
