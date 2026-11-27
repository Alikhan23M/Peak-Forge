import React, { useState, useEffect } from 'react';
import {
  GraduationCap, Clock, Award, CheckCircle2, ChevronRight,
  BookOpen, Sparkles, Filter, ShieldCheck, ArrowRight, Layers, X, FileText, Users
} from 'lucide-react';
import api from '../api/axiosInstance';

const resolveCourseImage = (url) => {
  if (!url) return null;
  if (url.startsWith('http') || url.startsWith('/hero') || url.startsWith('/peakforge')) return url;
  return `http://localhost:5000${url}`;
};

export default function CoursesSection({ onSelectCourse }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [activeCourse, setActiveCourse] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const res = await api.get('/courses');
        setCourses(res.data);
      } catch (err) {
        console.error('Failed to load courses:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveCourse(null);
      }
    };
    if (activeCourse) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCourse]);

  const levels = [
    'All',
    'Level 1 - Foundation',
    'Level 2 - Specialist',
    'Level 3 - Master Coach',
    'Workshop & Masterclass',
  ];

  const filteredCourses = courses.filter((c) => {
    if (selectedLevel === 'All') return true;
    return c.level === selectedLevel;
  });

  const handleEnrollClick = (course) => {
    setActiveCourse(null);
    if (onSelectCourse) {
      onSelectCourse(course);
    }
    const enrollSec = document.getElementById('enroll') || document.getElementById('register');
    if (enrollSec) {
      enrollSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="courses" className="py-24 bg-[#111111] relative overflow-hidden">
      {/* Decorative slant */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-[#E8472A]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
            <span className="text-sm font-semibold tracking-widest text-[#E8472A] uppercase font-display">
              Certification Framework
            </span>
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-wide uppercase">
            ACADEMY <span className="text-[#E8472A]">COURSES &amp; CREDENTIALS</span>
          </h2>
          <p className="mt-4 text-gray-400 font-body text-base">
            Structured 3-tier education blending virtual sports science theory with intensive on-the-floor barbell and clinical biomechanics labs. Click any course to inspect its full syllabus, prerequisites, and certification details.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-12">
          {levels.map((lvl) => (
            <button
              key={lvl}
              onClick={() => setSelectedLevel(lvl)}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedLevel === lvl
                  ? 'bg-[#E8472A] text-white shadow-lg shadow-[#E8472A]/30'
                  : 'bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#222222] border border-white/5'
              }`}
            >
              {lvl === 'All' ? 'All Qualifications' : lvl}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        {loading ? (
          <div className="py-16 text-center text-gray-400">
            <div className="w-8 h-8 border-2 border-[#E8472A] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
            <span>Loading courses from sports science curriculum...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <div
                key={course._id}
                role="button"
                tabIndex={0}
                onClick={() => setActiveCourse(course)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveCourse(course);
                  }
                }}
                className={`bg-[#181818] border rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl relative cursor-pointer text-left group focus:outline-none focus:ring-2 focus:ring-[#E8472A] ${
                  course.isPopular
                    ? 'border-[#E8472A] shadow-xl shadow-[#E8472A]/10'
                    : 'border-white/10 hover:border-[#E8472A]/50'
                }`}
              >
                {course.isPopular && (
                  <div className="absolute -top-3.5 right-6 bg-[#E8472A] text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow-md">
                    Most Enrolled
                  </div>
                )}

                <div>
                  {/* Top Meta: Code & Level */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs font-bold text-[#E8472A] bg-[#E8472A]/10 px-2.5 py-1 rounded-lg border border-[#E8472A]/30">
                      {course.code || 'COURSE'}
                    </span>
                    <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                      {course.level}
                    </span>
                  </div>

                  {/* Course Title */}
                  <h3 className="font-display text-2xl font-bold text-white mb-3 group-hover:text-[#E8472A] transition-colors leading-snug">
                    {course.title}
                  </h3>

                  {/* Description */}
                  {course.description && (
                    <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                      {course.description}
                    </p>
                  )}

                  {/* Format & Duration Pills */}
                  <div className="flex flex-wrap items-center gap-2 mb-6">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-gray-300 text-xs">
                      <Clock className="w-3.5 h-3.5 text-[#E8472A]" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-gray-300 text-xs">
                      <Layers className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{course.format}</span>
                    </div>
                  </div>

                  {/* Curriculum Highlights */}
                  {course.curriculum && course.curriculum.length > 0 && (
                    <div className="space-y-2 mb-6 pt-4 border-t border-white/5">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] uppercase tracking-wider text-gray-400 font-bold">
                          Core Competencies Covered:
                        </span>
                        <span className="text-[10px] font-bold text-[#E8472A] flex items-center gap-0.5">
                          <span>View Syllabus</span>
                          <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                      {course.curriculum.slice(0, 4).map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{item}</span>
                        </div>
                      ))}
                      {course.curriculum.length > 4 && (
                        <span className="text-[11px] text-[#D4AF37] font-semibold block pt-1">
                          +{course.curriculum.length - 4} more module{course.curriculum.length - 4 > 1 ? 's' : ''} — click to view full details
                        </span>
                      )}
                    </div>
                  )}

                  {/* Award Notice */}
                  {course.certificationIssued && (
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-[11px] text-gray-400 flex items-center gap-2 mb-6">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="line-clamp-1">
                        Awards: <strong className="text-white">{course.certificationIssued}</strong>
                      </span>
                    </div>
                  )}
                </div>

                {/* Footer / Pricing & CTA */}
                <div
                  className="pt-6 border-t border-white/10 flex items-center justify-between gap-3 mt-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase block font-body">Tuition Fee</span>
                    <div className="font-display text-2xl font-extrabold text-white">
                      PKR {course.price?.toLocaleString()}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveCourse(course)}
                      className="px-3.5 py-2.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-gray-200 text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEnrollClick(course)}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#E8472A] hover:bg-[#D03B20] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-[#E8472A]/20 cursor-pointer"
                    >
                      <span>Enroll</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* FULL COURSE DETAILS MODAL                                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      {activeCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto"
          onClick={() => setActiveCourse(null)}
        >
          <div
            className="bg-[#161616] border border-white/15 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200 my-8 max-h-[90vh] flex flex-col text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveCourse(null)}
              aria-label="Close course details"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/75 hover:bg-[#E8472A] text-white flex items-center justify-center transition-colors border border-white/15 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="overflow-y-auto flex-1">
              {/* Optional Course Banner Image */}
              {resolveCourseImage(activeCourse.imageUrl) && (
                <div className="w-full h-52 sm:h-64 bg-black relative overflow-hidden border-b border-white/10">
                  <img
                    src={resolveCourseImage(activeCourse.imageUrl)}
                    alt={activeCourse.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-transparent to-black/30"></div>
                </div>
              )}

              <div className="p-6 sm:p-8 space-y-6">
                {/* Badges & Title */}
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-3 pr-10">
                    <span className="font-mono text-xs font-bold text-[#E8472A] bg-[#E8472A]/15 px-3 py-1 rounded-lg border border-[#E8472A]/35">
                      {activeCourse.code || 'COURSE'}
                    </span>
                    <span className="text-xs font-bold text-[#D4AF37] bg-[#D4AF37]/10 px-3 py-1 rounded-lg border border-[#D4AF37]/30 uppercase tracking-wider">
                      {activeCourse.level}
                    </span>
                    {activeCourse.isPopular && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-lg">
                        <Sparkles className="w-3 h-3" />
                        Most Enrolled
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-wide leading-tight uppercase">
                    {activeCourse.title}
                  </h3>
                </div>

                {/* Key Info Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="bg-[#111111] border border-white/10 rounded-2xl p-4">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#E8472A]" />
                      Course Duration
                    </span>
                    <p className="text-sm font-bold text-white mt-1.5">
                      {activeCourse.duration}
                    </p>
                  </div>

                  <div className="bg-[#111111] border border-white/10 rounded-2xl p-4">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-emerald-400" />
                      Delivery Format
                    </span>
                    <p className="text-sm font-bold text-white mt-1.5">
                      {activeCourse.format}
                    </p>
                  </div>

                  <div className="bg-[#111111] border border-[#E8472A]/35 rounded-2xl p-4">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
                      Program Tuition
                    </span>
                    <p className="font-display text-2xl font-extrabold text-[#E8472A] mt-0.5">
                      PKR {activeCourse.price?.toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Full Overview / Description */}
                {activeCourse.description && (
                  <div>
                    <h4 className="font-display text-sm font-bold uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#E8472A]" />
                      <span>Program Overview &amp; Learning Objectives</span>
                    </h4>
                    <p className="text-sm text-gray-200 leading-relaxed font-body">
                      {activeCourse.description}
                    </p>
                  </div>
                )}

                {/* Prerequisites */}
                {activeCourse.prerequisites && (
                  <div className="p-4 rounded-2xl bg-[#111111] border border-white/10">
                    <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#D4AF37] mb-1.5 flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>Prerequisites &amp; Eligibility</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                      {activeCourse.prerequisites}
                    </p>
                  </div>
                )}

                {/* Complete Curriculum & Modules */}
                {activeCourse.curriculum && activeCourse.curriculum.length > 0 && (
                  <div className="pt-4 border-t border-white/10">
                    <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#E8472A]" />
                      <span>Complete Curriculum &amp; Competencies ({activeCourse.curriculum.length} Modules)</span>
                    </h4>
                    <div className="grid grid-cols-1 gap-2.5">
                      {activeCourse.curriculum.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-3.5 rounded-xl bg-[#1C1C1C] border border-white/5"
                        >
                          <span className="w-6 h-6 rounded-full bg-[#E8472A]/15 border border-[#E8472A]/30 text-[#E8472A] text-xs font-bold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <span className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Certification Awarded */}
                {activeCourse.certificationIssued && (
                  <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-950/50 to-[#1A1A1A] border border-emerald-500/30 flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0 text-emerald-400">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 block">
                        Official Credential Awarded Upon Completion
                      </span>
                      <p className="text-sm sm:text-base font-bold text-white mt-0.5">
                        {activeCourse.certificationIssued}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        Includes a QR-verifiable PeakForge Strength &amp; Conditioning Academy certificate recorded in our public registry.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Sticky Modal Footer */}
            <div className="p-4 sm:px-8 sm:py-5 bg-[#121212] border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-gray-400 block">
                  Ready to Begin?
                </span>
                <span className="font-display text-lg font-extrabold text-white">
                  Tuition: <span className="text-[#E8472A]">PKR {activeCourse.price?.toLocaleString()}</span>
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveCourse(null)}
                  className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-xs font-semibold text-gray-300 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleEnrollClick(activeCourse)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#E8472A] hover:bg-[#D03B20] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#E8472A]/25 cursor-pointer"
                >
                  <span>Enroll in This Course</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
