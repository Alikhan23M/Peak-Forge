import React, { useState, useEffect } from 'react';
import { ChevronRight, Award, Zap, Shield, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FacebookIcon, WhatsAppIcon, InstagramIcon, YoutubeIcon, TwitterIcon } from './SocialIcons';

const slides = [
  {
    tagline: 'PEAKFORGE STRENGTH & CONDITIONING ACADEMY',
    headlinePart1: 'TRAIN. PERFORM.',
    headlinePart2: 'TRANSFORM.',
    subtext: 'Empowering coaches, physical therapists, and athletes through accredited Level 1–3 Strength & Conditioning certifications, hands-on biomechanics labs, and athletic periodization.',
    highlight: 'ACCREDITED ACADEMY',
  },
  {
    tagline: 'LEARNING BY DOING (HANDS-ON)',
    headlinePart1: 'MASTER THE',
    headlinePart2: 'PLATFORM',
    subtext: 'Translating cutting-edge sports science into practical coaching competence. Master compound barbell mechanics, velocity-based training, Olympic lifting, and injury rehabilitation.',
    highlight: 'HANDS-ON LABS',
  },
  {
    tagline: 'PROFESSIONAL CREDENTIALS',
    headlinePart1: 'ELEVATE YOUR',
    headlinePart2: 'COACHING CAREER',
    subtext: 'Join an elite network of certified strength coaches. Receive recognized credentials with instant digital verification valid across national athletic and fitness sectors.',
    highlight: 'VERIFIED CREDENTIALS',
  },
];

export default function Hero({ settings }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = slides[activeSlide];

  const handleScrollToRegister = (e) => {
    e.preventDefault();
    const regSection = document.getElementById('register');
    if (regSection) {
      regSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const facebookUrl = settings?.facebookUrl || 'https://www.facebook.com/share/1NUvECVRiR/';
  const whatsappNumber = (settings?.whatsapp || '+92 313 9000000').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  return (
    <section id="hero" className="relative min-h-screen bg-[#111111] overflow-hidden flex items-center pt-24 pb-16">
      {/* Background Graphic Elements & Coach Cutout (Anchored within first-screen 100vh viewport) */}
      <div className="absolute top-0 inset-x-0 h-screen z-0 flex justify-end items-center pointer-events-none overflow-hidden">
        {/* Athletic Coral Back-Glow / Halo behind coach */}
        <div className="absolute right-0 lg:right-16 top-1/2 -translate-y-1/2 w-[380px] lg:w-[560px] h-[380px] lg:h-[560px] bg-[#E8472A]/20 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute right-1/4 bottom-12 w-[260px] h-[260px] bg-[#FF6F43]/15 rounded-full blur-[80px] pointer-events-none"></div>

        {/* Coach Photo Container — positioned cleanly below navbar & completely above the 100vh fold */}
        <div className="relative w-full lg:w-1/2 xl:w-7/12 h-full flex items-center justify-center lg:justify-end pt-20 pb-6 pr-0 lg:pr-10 xl:pr-20">
          <img
            src="/hero-coach.png"
            alt="Head Strength & Conditioning Coach - UK CPT CSCS"
            className="h-[72vh] sm:h-[78vh] lg:h-[calc(100vh-7.5rem)] max-h-[780px] w-auto object-contain object-center opacity-35 sm:opacity-45 lg:opacity-100 filter drop-shadow-[0_18px_40px_rgba(232,71,42,0.28)] select-none transition-all duration-700"
          />

          {/* Subtle Gradients to blend smoothly without hiding footwear/ropes */}
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#111111] via-[#111111]/45 to-transparent"></div>
          <div className="absolute inset-y-0 left-0 w-full sm:w-1/2 bg-gradient-to-r from-[#111111] via-[#111111]/80 to-transparent lg:hidden"></div>
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#111111]/90 to-transparent"></div>
        </div>
      </div>

      {/* Diagonal Slash Bands */}
      <div className="absolute -left-20 top-1/4 -bottom-20 w-96 transform -skew-x-12 pointer-events-none opacity-20 lg:opacity-35 z-10">
        <div className="w-40 h-full bg-[#E8472A] blur-[1px] -mr-8"></div>
        <div className="w-24 h-full bg-[#FF6F43] -mt-20"></div>
      </div>

      {/* Dot Grid Matrices */}
      <div className="absolute top-28 right-16 hidden lg:grid grid-cols-6 gap-2 opacity-30 z-10 pointer-events-none">
        {Array.from({ length: 24 }).map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-white"></div>
        ))}
      </div>

      {/* Decorative Coral Crosses */}
      <div className="absolute top-1/3 right-1/2 text-[#E8472A] font-bold text-3xl select-none hidden lg:block opacity-75 z-10">
        ✕ ✕
      </div>

      {/* Main Content Area */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="max-w-2xl">
          {/* Subtitle / Tagline */}
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-1 bg-[#E8472A] rounded-full"></span>
            <span className="font-display italic tracking-[0.25em] text-[#E8472A] font-bold text-base sm:text-lg">
              {current.tagline}
            </span>
          </div>

          {/* Big Headline */}
          <h1 className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[0.95] text-white uppercase drop-shadow-2xl">
            {current.headlinePart1} <br />
            <span className="text-white hover:text-[#E8472A] transition-colors">
              {current.headlinePart2}
            </span>
          </h1>

          {/* Subtext description */}
          <p className="mt-6 text-gray-300 font-body text-base sm:text-lg leading-relaxed max-w-xl">
            {current.subtext}
          </p>

          {/* Action Row */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#courses"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#E8472A] text-white font-bold tracking-wider uppercase text-sm sm:text-base hover:bg-[#D03B20] transition-all duration-300 shadow-xl shadow-[#E8472A]/40 hover:shadow-2xl hover:scale-105 cursor-pointer"
            >
              <span>EXPLORE COURSES</span>
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <ChevronRight className="w-4 h-4 text-white" />
              </div>
            </a>

            <Link
              to="/verify"
              className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-white/20 text-gray-200 font-semibold tracking-wider hover:bg-white/10 hover:text-white hover:border-white/40 transition-all text-sm uppercase cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Verify ID / Download Certificate</span>
            </Link>
          </div>

          {/* Value Badges */}
          <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg">
            <div className="flex items-center gap-2.5">
              <Zap className="w-5 h-5 text-[#E8472A]" />
              <div>
                <p className="font-display text-white text-base font-bold">3-TIER PATH</p>
                <p className="text-[11px] text-gray-400">Level 1 to Master</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Award className="w-5 h-5 text-[#E8472A]" />
              <div>
                <p className="font-display text-white text-base font-bold">SPORTS SCIENCE</p>
                <p className="text-[11px] text-gray-400">Evidence-Based</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <div>
                <p className="font-display text-white text-base font-bold">ACCREDITED</p>
                <p className="text-[11px] text-gray-400">Verified Credentials</p>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Carousel Indicators */}
        <div className="mt-12 flex items-center gap-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                activeSlide === idx
                  ? 'w-8 h-2.5 bg-[#E8472A]'
                  : 'w-2.5 h-2.5 bg-white/30 hover:bg-white/60'
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Floating Vertical Social Dock */}
      <div className="fixed right-0 top-1/2 transform -translate-y-1/2 z-30 hidden lg:flex flex-col items-center bg-[#E8472A] rounded-l-2xl py-4 px-2 space-y-4 shadow-2xl">
        <a
          href={facebookUrl}
          target="_blank"
          rel="noreferrer"
          className="text-white hover:scale-125 transition-transform p-1.5 hover:bg-black/20 rounded-full"
          title="PeakForge Academy on Facebook"
        >
          <FacebookIcon className="w-4 h-4" />
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="text-white hover:scale-125 transition-transform p-1.5 hover:bg-black/20 rounded-full"
          title="Chat on WhatsApp"
        >
          <WhatsAppIcon className="w-4 h-4" />
        </a>

        {settings?.instagramUrl && (
          <a
            href={settings.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="text-white hover:scale-125 transition-transform p-1.5 hover:bg-black/20 rounded-full"
            title="Instagram"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>
        )}
      </div>
    </section>
  );
}
