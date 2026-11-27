import React, { useState, useEffect } from 'react';
import {
  GraduationCap, Award, ShieldCheck, User, Phone, CheckCircle2,
  ChevronRight, X, Trophy, BookOpen, Sparkles, Quote, Clock, ZoomIn, Image as ImageIcon
} from 'lucide-react';
import { WhatsAppIcon, InstagramIcon } from './SocialIcons';
import api from '../api/axiosInstance';

const resolveImageUrl = (url) => {
  if (!url) return null;
  if (url.startsWith('http') || url.startsWith('/hero') || url.startsWith('/peakforge')) return url;
  return `http://localhost:5000${url}`;
};

export default function TeamSection() {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState(null);
  const [zoomedCert, setZoomedCert] = useState(null);

  useEffect(() => {
    const fetchFaculty = async () => {
      try {
        setLoading(true);
        const res = await api.get('/trainers');
        setFaculty(res.data);
      } catch (err) {
        console.error('Failed to load faculty:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFaculty();
  }, []);

  // Close lightbox or modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (zoomedCert) {
          setZoomedCert(null);
        } else {
          setSelectedMember(null);
        }
      }
    };
    if (selectedMember || zoomedCert) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMember, zoomedCert]);

  return (
    <section id="team" className="py-24 bg-[#111111] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
            <span className="text-sm font-semibold tracking-widest text-[#E8472A] uppercase font-display">
              Scholars &amp; Practitioners
            </span>
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-wide uppercase">
            ACADEMY <span className="text-[#E8472A]">FACULTY &amp; LEADERSHIP</span>
          </h2>
          <p className="mt-4 text-gray-400 font-body text-base">
            Our educators hold international strength and conditioning credentials, doctoral degrees in sports medicine, and decades of platform coaching experience. Click any profile to view complete academic credentials, uploaded certificates, and achievements.
          </p>
        </div>

        {/* Faculty Grid */}
        {loading ? (
          <div className="py-16 text-center text-gray-400">
            <div className="w-8 h-8 border-2 border-[#E8472A] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
            <span>Loading faculty profiles...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {faculty.map((member) => {
              const whatsappNumber = member.whatsapp
                ? member.whatsapp.replace(/[^0-9]/g, '')
                : '';
              const whatsappLink = whatsappNumber ? `https://wa.me/${whatsappNumber}` : null;
              const imgSrc = resolveImageUrl(member.imageUrl);

              return (
                <div
                  key={member._id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedMember(member)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedMember(member);
                    }
                  }}
                  className="bg-[#181818] border border-white/10 hover:border-[#E8472A]/60 rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl group cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-[#E8472A]"
                >
                  <div>
                    {/* Member Image — Clean, unobstructed face */}
                    <div className="relative w-full h-56 rounded-2xl overflow-hidden bg-[#222222] mb-4 border border-white/5">
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={member.name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#251817] to-[#151515] text-[#E8472A]">
                          <div className="w-16 h-16 rounded-full bg-[#E8472A]/15 border border-[#E8472A]/30 flex items-center justify-center mb-2">
                            <GraduationCap className="w-8 h-8 text-[#E8472A]" />
                          </div>
                          <span className="text-xs font-bold uppercase tracking-wider text-gray-400 font-display">
                            Senior Faculty
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Experience Badge positioned cleanly BELOW image */}
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-wider text-[#D4AF37]">
                        <Clock className="w-3 h-3 text-[#E8472A]" />
                        {member.experience || 'Faculty Member'}
                      </span>
                      <span className="text-[10px] font-bold text-[#E8472A] opacity-80 group-hover:opacity-100 flex items-center gap-0.5">
                        <span>Details</span>
                        <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>

                    {/* Title & Name */}
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-[#E8472A] transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-xs font-bold text-[#E8472A] uppercase tracking-wider mt-0.5">
                      {member.title || 'Strength & Conditioning Lecturer'}
                    </p>

                    {/* Specialty */}
                    <p className="text-[11px] text-gray-400 font-medium mt-2">
                      {member.specialty}
                    </p>

                    {/* Bio */}
                    {member.bio && (
                      <p className="text-gray-400 text-xs mt-3 leading-relaxed line-clamp-3">
                        {member.bio}
                      </p>
                    )}

                    {/* Credentials / Certifications Tags */}
                    {member.certifications && member.certifications.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-white/5 space-y-1">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block">
                          Key Credentials:
                        </span>
                        {member.certifications.slice(0, 2).map((cert, idx) => (
                          <div key={idx} className="flex items-center gap-1.5 text-[11px] text-gray-300">
                            <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" />
                            <span className="line-clamp-1">{cert.name}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Contact / Profile Footer */}
                  <div
                    className="pt-5 border-t border-white/10 mt-5 flex items-center justify-between gap-2.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedMember(member)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white/5 hover:bg-[#E8472A] text-gray-200 hover:text-white text-[11px] font-bold uppercase tracking-wider transition-colors border border-white/10 cursor-pointer"
                    >
                      <User className="w-3.5 h-3.5" />
                      <span>View Profile</span>
                    </button>

                    {whatsappLink && (
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noreferrer"
                        className="w-9 h-9 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white flex items-center justify-center transition-colors border border-emerald-500/30 shrink-0"
                        title="Contact on WhatsApp"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                      </a>
                    )}

                    {member.instagramUrl && (
                      <a
                        href={member.instagramUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="w-9 h-9 rounded-xl bg-white/5 hover:bg-pink-600/20 text-gray-400 hover:text-pink-400 flex items-center justify-center transition-colors border border-white/5 shrink-0"
                        title="Instagram Profile"
                      >
                        <InstagramIcon className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* FULL TRAINER PROFILE MODAL                                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="bg-[#161616] border border-white/15 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200 my-8 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedMember(null)}
              aria-label="Close trainer profile"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-[#E8472A] text-white flex items-center justify-center transition-colors border border-white/15 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="overflow-y-auto flex-1">
              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Left Column: Photo (unobstructed) & Contact Card */}
                <div className="md:col-span-5 bg-[#121212] p-6 sm:p-8 border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between space-y-6">
                  <div>
                    <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-[#1D1D1D] border border-white/10">
                      {resolveImageUrl(selectedMember.imageUrl) ? (
                        <img
                          src={resolveImageUrl(selectedMember.imageUrl)}
                          alt={selectedMember.name}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#251817] to-[#141414] text-[#E8472A] p-6 text-center">
                          <div className="w-24 h-24 rounded-full bg-[#E8472A]/15 border border-[#E8472A]/30 flex items-center justify-center mb-3">
                            <GraduationCap className="w-12 h-12 text-[#E8472A]" />
                          </div>
                          <span className="font-display text-sm uppercase tracking-widest text-white font-bold">
                            {selectedMember.name}
                          </span>
                          <span className="text-[11px] text-gray-400 mt-1">
                            PeakForge S&amp;C Faculty
                          </span>
                        </div>
                      )}
                    </div>

                    {selectedMember.tagline && (
                      <div className="mt-5 p-4 rounded-2xl bg-[#1A1A1A] border border-white/5 italic text-xs text-gray-300 flex gap-2.5">
                        <Quote className="w-4 h-4 text-[#E8472A] shrink-0 mt-0.5" />
                        <span>&ldquo;{selectedMember.tagline}&rdquo;</span>
                      </div>
                    )}
                  </div>

                  {/* Direct Contact Buttons */}
                  <div className="space-y-3 pt-2">
                    {selectedMember.phone && (
                      <a
                        href={`tel:${selectedMember.phone.replace(/[^0-9+]/g, '')}`}
                        className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-gray-200 text-xs font-semibold border border-white/10 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#E8472A]" />
                        <span>Call: {selectedMember.phone}</span>
                      </a>
                    )}

                    <div className="flex gap-2.5">
                      {(selectedMember.whatsapp || selectedMember.phone) && (
                        <a
                          href={`https://wa.me/${(selectedMember.whatsapp || selectedMember.phone).replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg shadow-emerald-600/20"
                        >
                          <WhatsAppIcon className="w-4 h-4" />
                          <span>WhatsApp</span>
                        </a>
                      )}

                      {selectedMember.instagramUrl && (
                        <a
                          href={selectedMember.instagramUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-pink-600/20 hover:bg-pink-600 text-pink-300 hover:text-white text-xs font-bold uppercase tracking-wider transition-colors border border-pink-500/30"
                        >
                          <InstagramIcon className="w-4 h-4" />
                          <span>Instagram</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column: Complete Credentials, Certificate Scans, Bio, Education & Achievements */}
                <div className="md:col-span-7 p-6 sm:p-8 space-y-6">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8472A]/15 border border-[#E8472A]/30 text-[#E8472A] text-[10px] font-bold uppercase tracking-widest mb-3">
                      <Sparkles className="w-3 h-3" />
                      <span>PeakForge Faculty Profile</span>
                    </div>
                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-wide uppercase">
                      {selectedMember.name}
                    </h3>
                    <p className="text-sm font-bold text-[#E8472A] uppercase tracking-wider mt-1">
                      {selectedMember.title || 'Strength & Conditioning Specialist'}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedMember.experience && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] bg-[#D4AF37]/10 px-3 py-1.5 rounded-lg border border-[#D4AF37]/30">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{selectedMember.experience}</span>
                        </span>
                      )}
                      <span className="text-xs text-gray-300 font-medium bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
                        Specialty: <span className="text-white">{selectedMember.specialty}</span>
                      </span>
                    </div>
                  </div>

                  {/* Full Bio */}
                  {selectedMember.bio && (
                    <div>
                      <h4 className="font-display text-sm font-bold uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-2">
                        <User className="w-4 h-4 text-[#E8472A]" />
                        <span>Biography &amp; Coaching Methodology</span>
                      </h4>
                      <p className="text-sm text-gray-300 leading-relaxed font-body">
                        {selectedMember.bio}
                      </p>
                    </div>
                  )}

                  {/* Professional Certifications + Uploaded Certificate Images */}
                  {selectedMember.certifications && selectedMember.certifications.length > 0 && (
                    <div className="pt-4 border-t border-white/10">
                      <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-2">
                        <Award className="w-4 h-4 text-[#E8472A]" />
                        <span>Accreditations &amp; Certifications ({selectedMember.certifications.length})</span>
                      </h4>
                      <div className="grid grid-cols-1 gap-3">
                        {selectedMember.certifications.map((cert, idx) => {
                          const certImgSrc = resolveImageUrl(cert.imageUrl);
                          return (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl bg-[#1C1C1C] border border-white/5 space-y-2.5"
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex items-start gap-2.5">
                                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                  <div>
                                    <p className="text-xs font-bold text-white">{cert.name}</p>
                                    {cert.issuingBody && (
                                      <p className="text-[11px] text-gray-400 mt-0.5">
                                        Issued by {cert.issuingBody}
                                      </p>
                                    )}
                                  </div>
                                </div>
                                {cert.year && (
                                  <span className="text-[11px] font-mono font-bold text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-0.5 rounded shrink-0">
                                    {cert.year}
                                  </span>
                                )}
                              </div>

                              {/* Certificate Image Thumbnail + Zoom trigger */}
                              {certImgSrc && (
                                <button
                                  type="button"
                                  onClick={() => setZoomedCert({ src: certImgSrc, title: cert.name, body: cert.issuingBody })}
                                  className="group/cert relative flex items-center gap-3 w-full p-2 rounded-lg bg-black/40 hover:bg-black/70 border border-white/10 hover:border-[#E8472A]/50 transition-all cursor-pointer text-left"
                                >
                                  <img
                                    src={certImgSrc}
                                    alt={`${cert.name} certificate`}
                                    className="w-20 h-14 object-cover rounded border border-white/10 shrink-0"
                                  />
                                  <div className="flex-1 min-w-0">
                                    <span className="text-[11px] font-bold text-white group-hover/cert:text-[#E8472A] flex items-center gap-1.5">
                                      <ZoomIn className="w-3.5 h-3.5" />
                                      <span>View Uploaded Certificate</span>
                                    </span>
                                    <span className="text-[10px] text-gray-400 block truncate mt-0.5">
                                      Click to enlarge official certificate scan
                                    </span>
                                  </div>
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Academic Education */}
                  {selectedMember.education && selectedMember.education.length > 0 && (
                    <div className="pt-4 border-t border-white/10">
                      <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-[#E8472A]" />
                        <span>Academic Education</span>
                      </h4>
                      <div className="space-y-2">
                        {selectedMember.education.map((edu, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#1C1C1C] border border-white/5"
                          >
                            <div>
                              <p className="text-xs font-bold text-white">{edu.degree}</p>
                              {edu.institution && (
                                <p className="text-[11px] text-gray-400">{edu.institution}</p>
                              )}
                            </div>
                            {edu.year && (
                              <span className="text-[11px] font-mono text-gray-300 shrink-0">
                                {edu.year}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Key Achievements */}
                  {selectedMember.achievements && selectedMember.achievements.length > 0 && (
                    <div className="pt-4 border-t border-white/10">
                      <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-[#D4AF37]" />
                        <span>Career Achievements &amp; Milestones</span>
                      </h4>
                      <ul className="space-y-2">
                        {selectedMember.achievements.map((ach, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-300">
                            <CheckCircle2 className="w-4 h-4 text-[#E8472A] shrink-0 mt-0.5" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* CERTIFICATE PHOTO LIGHTBOX ZOOM MODAL                              */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      {zoomedCert && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/92 backdrop-blur-md p-4"
          onClick={() => setZoomedCert(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#161616] border border-white/15 rounded-2xl p-4 sm:p-6 shadow-2xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 pb-2 border-b border-white/10">
              <div>
                <h4 className="font-display text-base sm:text-lg font-bold text-white uppercase">
                  {zoomedCert.title}
                </h4>
                {zoomedCert.body && (
                  <p className="text-xs text-gray-400">Issued by {zoomedCert.body}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setZoomedCert(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E8472A] text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close certificate preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-black rounded-xl overflow-hidden flex items-center justify-center max-h-[75vh]">
              <img
                src={zoomedCert.src}
                alt={zoomedCert.title}
                className="max-w-full max-h-[75vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
