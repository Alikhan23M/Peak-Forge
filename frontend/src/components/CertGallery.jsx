import React, { useState, useEffect } from 'react';
import { Award, ShieldCheck, Building2, Trophy, X, ZoomIn, Calendar, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../api/axiosInstance';

const CATEGORIES = ['All', 'Award', 'License', 'Partnership', 'Achievement'];

export default function CertGallery() {
  const [certs, setCerts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lightboxCert, setLightboxCert] = useState(null);

  const fetchCerts = async () => {
    try {
      setLoading(true);
      setError(null);
      const url = activeCategory === 'All' ? '/certs' : `/certs?category=${activeCategory}`;
      const res = await api.get(url);
      setCerts(res.data);
    } catch (err) {
      console.error('Failed to fetch certifications:', err);
      setError('Could not load certifications.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCerts();
  }, [activeCategory]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'Award':
        return <Trophy className="w-5 h-5 text-[#E8472A]" />;
      case 'License':
        return <ShieldCheck className="w-5 h-5 text-[#E8472A]" />;
      case 'Partnership':
        return <Building2 className="w-5 h-5 text-[#E8472A]" />;
      default:
        return <Award className="w-5 h-5 text-[#E8472A]" />;
    }
  };

  return (
    <section id="certifications" className="py-24 bg-[#0D0D0D] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
            <span className="text-sm font-semibold tracking-widest text-[#E8472A] uppercase font-display">
              Trust &amp; Verified Expertise
            </span>
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-wide uppercase">
            TRAINER CREDENTIALS &amp; <span className="text-[#E8472A]">ACCREDITATIONS</span>
          </h2>
          <p className="mt-4 text-gray-400 font-body text-base max-w-xl mx-auto">
            Accredited by national sports authorities and international fitness councils for evidence-based coaching and supreme biomechanical safety.
          </p>

          {/* Quick link to Client Verification */}
          <div className="mt-5">
            <Link
              to="/verify"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-gray-200 hover:text-white transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-[#E8472A]" />
              <span>Looking to verify a student/client certificate? Click here &rarr;</span>
            </Link>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#E8472A] text-white shadow-lg shadow-[#E8472A]/30 scale-105'
                    : 'bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#252525] border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-[#1A1A1A] rounded-2xl h-64 animate-pulse border border-white/5"></div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && certs.length === 0 && (
          <div className="text-center py-16 bg-[#1A1A1A] rounded-2xl border border-white/5 max-w-lg mx-auto">
            <Award className="w-12 h-12 text-[#E8472A]/40 mx-auto mb-3" />
            <p className="text-gray-400 font-medium">No certificates registered under "{activeCategory}".</p>
          </div>
        )}

        {/* Certifications Grid */}
        {!loading && certs.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {certs.map((cert) => (
              <div
                key={cert._id}
                onClick={() => setLightboxCert(cert)}
                className="group relative bg-[#1A1A1A] rounded-2xl overflow-hidden border border-white/10 hover:border-[#E8472A]/50 transition-all duration-300 cursor-pointer hover:-translate-y-1.5 shadow-xl flex flex-col"
              >
                {/* Visual Image / Placeholder Container */}
                <div className="relative h-56 bg-[#222222] overflow-hidden flex items-center justify-center">
                  {cert.imageUrl ? (
                    <img
                      src={`http://localhost:5000${cert.imageUrl}`}
                      alt={cert.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#222222] to-[#181818] p-6 text-center">
                      <div className="w-16 h-16 rounded-full bg-[#E8472A]/10 border border-[#E8472A]/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                        {getCategoryIcon(cert.category)}
                      </div>
                      <span className="font-display font-semibold text-gray-300 text-sm tracking-wide line-clamp-1">
                        {cert.issuingBody}
                      </span>
                    </div>
                  )}

                  {/* Category Pill Tag */}
                  <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold tracking-wider text-[#E8472A] border border-[#E8472A]/30 font-display">
                    {cert.category}
                  </div>

                  {/* Hover Overlay with Zoom Icon */}
                  <div className="absolute inset-0 bg-[#E8472A]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white font-display uppercase tracking-wider text-sm font-bold">
                    <ZoomIn className="w-5 h-5" />
                    <span>View Credential</span>
                  </div>
                </div>

                {/* Card Content Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-[#E8472A] transition-colors line-clamp-2">
                      {cert.title}
                    </h3>
                    <p className="text-sm font-medium text-gray-400 mt-1 line-clamp-1">
                      {cert.issuingBody}
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-400">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-[#E8472A]" />
                      {cert.year || 'Accredited'}
                    </span>
                    <span className="text-[#E8472A] font-semibold tracking-wider font-display uppercase">
                      Verified ✓
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Zoom Modal */}
      {lightboxCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setLightboxCert(null)}
        >
          <div
            className="relative bg-[#1A1A1A] border border-white/15 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxCert(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-[#E8472A] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {lightboxCert.imageUrl ? (
              <div className="max-h-96 bg-black flex items-center justify-center overflow-hidden border-b border-white/10">
                <img
                  src={`http://localhost:5000${lightboxCert.imageUrl}`}
                  alt={lightboxCert.title}
                  className="w-full h-auto max-h-96 object-contain"
                />
              </div>
            ) : (
              <div className="py-12 bg-gradient-to-b from-[#241715] to-[#1A1A1A] flex flex-col items-center justify-center border-b border-white/10">
                <div className="w-20 h-20 rounded-full bg-[#E8472A]/20 flex items-center justify-center mb-3">
                  <Award className="w-10 h-10 text-[#E8472A]" />
                </div>
                <span className="text-xs uppercase tracking-widest text-[#E8472A] font-bold">
                  Official Record
                </span>
              </div>
            )}

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#E8472A]/20 text-[#E8472A] border border-[#E8472A]/30 font-display">
                  {lightboxCert.category}
                </span>
                {lightboxCert.year && (
                  <span className="text-xs text-gray-400 font-semibold">
                    Year of Issue: {lightboxCert.year}
                  </span>
                )}
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase">
                {lightboxCert.title}
              </h3>

              <div className="flex items-center gap-2 text-sm text-gray-300 font-medium">
                <Building2 className="w-4 h-4 text-[#E8472A]" />
                <span>Issuing Authority: <strong className="text-white">{lightboxCert.issuingBody}</strong></span>
              </div>

              {lightboxCert.description && (
                <p className="text-gray-400 text-sm leading-relaxed pt-2 border-t border-white/10">
                  {lightboxCert.description}
                </p>
              )}

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => setLightboxCert(null)}
                  className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
