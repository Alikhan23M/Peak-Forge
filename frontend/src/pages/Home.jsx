import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, ArrowUp, Lock, ShieldCheck, UserCheck, Dumbbell, ArrowRight } from 'lucide-react';
import { WhatsAppIcon, getActiveSocialLinks } from '../components/SocialIcons';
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
    email: 'admin@peakforge.com',
    phone: '+92 313 9000000',
    whatsapp: '+92 313 9000000',
    facebookUrl: '',
    instagramUrl: '',
    youtubeUrl: '',
    twitterUrl: '',
    tiktokUrl: '',
    linkedinUrl: '',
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

  const cleanWhatsapp = (settings.whatsapp || '').replace(/[^0-9]/g, '');
  const whatsappLink = cleanWhatsapp ? `https://wa.me/${cleanWhatsapp}` : '';
  const activeSocials = getActiveSocialLinks(settings);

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
      {whatsappLink && (
        <aside aria-label="Quick WhatsApp Contact" className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 border border-emerald-400/40"
            title="Chat with PeakForge Academy on WhatsApp"
            aria-label="Chat on WhatsApp"
          >
            <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
          </a>
        </aside>
      )}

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
              {activeSocials.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {activeSocials.map(({ key, label, href, Icon }) => (
                    <a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className={`w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-300 hover:text-white transition-colors ${
                        key === 'whatsapp' ? 'hover:bg-emerald-600' : 'hover:bg-[#E8472A]'
                      }`}
                      title={label}
                      aria-label={label}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              )}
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
                    href={`mailto:${settings.email || 'admin@peakforge.com'}`}
                    className="hover:text-[#E8472A] transition-colors font-medium break-all"
                  >
                    {settings.email || 'admin@peakforge.com'}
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

            {/* Column 4: Portals & Academy Tools */}
            <div>
              <h4 className="font-display text-base font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-[#E8472A] pl-3">
                Portals &amp; Resources
              </h4>
              <ul className="space-y-2.5 text-xs text-gray-400 font-medium">
                <li>
                  <Link to="/portal" className="inline-flex items-center gap-2 hover:text-[#E8472A] text-white transition-colors">
                    <UserCheck className="w-3.5 h-3.5 text-[#E8472A] shrink-0" />
                    <span>Client &amp; Student Portal</span>
                  </Link>
                </li>
                <li>
                  <Link to="/verify" className="inline-flex items-center gap-2 hover:text-[#E8472A] transition-colors">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Certificate Verification Registry</span>
                  </Link>
                </li>
                <li>
                  <a href="#fitness-tools" className="inline-flex items-center gap-2 hover:text-[#E8472A] transition-colors">
                    <Dumbbell className="w-3.5 h-3.5 text-[#E8472A] shrink-0" />
                    <span>1RM, TDEE &amp; DOTS Evaluators</span>
                  </a>
                </li>
                <li>
                  <a href="#enroll" className="inline-flex items-center gap-2 hover:text-[#E8472A] transition-colors">
                    <ArrowRight className="w-3.5 h-3.5 text-[#E8472A] shrink-0" />
                    <span>Admissions Desk</span>
                  </a>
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
          <div className="pt-8 pb-16 sm:pb-2 md:pr-16 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400 text-center sm:text-left">
            <p>
              &copy; {new Date().getFullYear()} PeakForge Strength &amp; Conditioning Academy. All rights reserved. Panjpir, Swabi.
            </p>

            <div className="flex items-center gap-6 shrink-0">
              <Link
                to="/admin/login"
                className="inline-flex items-center gap-1.5 text-gray-500 hover:text-gray-300 transition-colors text-[11px] font-medium whitespace-nowrap"
                title="Staff & Management Access"
              >
                <Lock className="w-3.5 h-3.5 text-gray-500 group-hover:text-gray-300 shrink-0" />
                <span>Admin Login</span>
              </Link>

              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 text-gray-400 hover:text-[#E8472A] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
