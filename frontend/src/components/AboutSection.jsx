import React from 'react';
import { Target, Users, Dumbbell, Award, Flame, Check, ShieldCheck, Sparkles, BookOpen, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AboutSection() {
  const stats = [
    { number: '500+', label: 'Coaches & Athletes Certified' },
    { number: '3-Tier', label: 'Progressive S&C Pathway' },
    { number: '25+', label: 'Applied Platform Clinics' },
    { number: '100%', label: 'Evidence-Based Curriculum' },
  ];

  const pillars = [
    {
      title: 'Evidence-Based Sports Science',
      desc: 'Translating peer-reviewed exercise physiology, velocity-based training, and joint biomechanics into actionable coaching protocols.',
    },
    {
      title: 'Learning by Doing (Hands-on Labs)',
      desc: 'Theory is tested directly on the platform. Students master barbell trajectory, Olympic lifting derivatives, and error cueing in live gym floor labs.',
    },
    {
      title: 'Accredited Career Progression',
      desc: 'From Level-1 Foundation to Level-3 High-Performance Director, our credentials provide recognized pathways for careers in national sports federations and commercial fitness.',
    },
    {
      title: 'Digital Credential Verification',
      desc: 'Every certificate issued carries an immutable digital verification key registered on our public portal, ensuring complete academic credibility.',
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-[#0D0D0D] overflow-hidden border-t border-white/5">
      {/* Decorative accent slash */}
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-[#E8472A]/5 transform skew-x-12 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[#E8472A]"></span>
              <span className="text-sm font-semibold tracking-widest text-[#E8472A] uppercase font-display">
                About The Academy
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-wide leading-tight uppercase">
              WHERE SCIENCE MEETS <br />
              <span className="text-[#E8472A]">COACHING EXCELLENCE</span>
            </h2>

            <p className="text-gray-300 font-body text-base sm:text-lg leading-relaxed">
              <strong className="text-white">PeakForge Strength &amp; Conditioning Academy</strong> is a premier athletic education institute in Pakistan dedicated to elevating sports performance, injury rehabilitation, and coaching standards.
            </p>

            <p className="text-gray-400 font-body text-sm sm:text-base leading-relaxed">
              Modeled after world-class strength academies, our mission is to eliminate bro-science through rigorous practical coursework. Based at our dedicated high-performance campus in Panjpir, Swabi, with regional clinics across Islamabad and Peshawar, we train the next generation of strength and conditioning specialists, team coaches, and sports physical therapists.
            </p>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {pillars.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#E8472A] shrink-0" />
                    <span className="font-display text-sm font-bold text-white">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed pl-6">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <a
                href="#courses"
                className="px-6 py-3 rounded-full bg-[#E8472A] text-white font-semibold text-sm hover:bg-[#D03B20] transition-colors shadow-lg shadow-[#E8472A]/20 uppercase tracking-wider"
              >
                View Academic Courses
              </a>
              <Link
                to="/verify"
                className="px-6 py-3 rounded-full border border-white/20 text-gray-200 font-semibold text-sm hover:bg-white/10 transition-colors uppercase tracking-wider flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verify Certificates</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Stat Grid */}
          <div className="lg:col-span-5">
            <div className="bg-[#141414] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
              <div className="flex items-center gap-3.5 pb-6 border-b border-white/10">
                <img
                  src="/peakforge-logo.jpg"
                  alt="PeakForge Crest"
                  className="w-14 h-14 rounded-full object-cover border border-[#D4AF37]/60 shadow-lg shadow-[#D4AF37]/15 shrink-0"
                />
                <div>
                  <h4 className="font-display text-xl font-bold text-white uppercase">
                    PEAKFORGE ACADEMY IMPACT
                  </h4>
                  <p className="text-xs text-[#D4AF37] font-semibold tracking-wider uppercase">
                    Train &bull; Perform &bull; Transform
                  </p>
                </div>
              </div>

              {/* Stats 2x2 Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, idx) => (
                  <div key={idx} className="bg-[#1A1A1A] p-5 rounded-2xl border border-white/5 text-center">
                    <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#E8472A] block">
                      {stat.number}
                    </span>
                    <span className="text-xs text-gray-400 font-medium mt-1 block">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Mission quote card */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#201514] to-[#1a1a1a] border border-[#E8472A]/30 text-xs text-gray-300">
                <span className="font-display font-bold text-white uppercase block mb-1">
                  Our Educational Creed:
                </span>
                <span className="italic text-gray-400">
                  &ldquo;A coach who only knows what to do is an instructor. A coach who knows WHY is a Master Strength &amp; Conditioning Specialist.&rdquo;
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
