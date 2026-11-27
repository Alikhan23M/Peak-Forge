import React, { useState, useEffect } from 'react';
import { Dumbbell, Award, Shield, User, Phone, ArrowRight, CheckCircle2, GraduationCap, Trophy, Sparkles } from 'lucide-react';
import { WhatsAppIcon, InstagramIcon } from './SocialIcons';
import api from '../api/axiosInstance';

export default function TrainersSection() {
  const [trainer, setTrainer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrainer = async () => {
      try {
        setLoading(true);
        const res = await api.get('/trainers');
        // If array returned, pick the first active trainer
        if (Array.isArray(res.data) && res.data.length > 0) {
          setTrainer(res.data[0]);
        }
      } catch (err) {
        console.error('Failed to load trainer profile:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTrainer();
  }, []);

  const cleanWhatsapp = (trainer?.whatsapp || trainer?.phone || '+92 313 9000000').replace(/[^0-9]/g, '');
  const whatsappLink = `https://wa.me/${cleanWhatsapp}`;

  return (
    <section id="trainer" className="py-24 bg-[#111111] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-[#E8472A]/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
            <span className="text-sm font-semibold tracking-widest text-[#E8472A] uppercase font-display">
              Head Coach Profile
            </span>
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-wide uppercase">
            MEET YOUR <span className="text-[#E8472A]">TRAINER &amp; MENTOR</span>
          </h2>
          <p className="mt-4 text-gray-400 font-body text-base max-w-xl mx-auto">
            Direct personal training with certified strength &amp; conditioning specialist Coach Hamza Khan.
          </p>
        </div>

        {/* Loading skeleton */}
        {loading && (
          <div className="max-w-4xl mx-auto bg-[#1A1A1A] rounded-3xl h-96 animate-pulse border border-white/5"></div>
        )}

        {/* Single Trainer Hero Card */}
        {!loading && trainer && (
          <div className="max-w-5xl mx-auto bg-[#1A1A1A] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Left Column: Trainer Photo & Badges */}
              <div className="lg:col-span-5 bg-[#141414] relative min-h-[350px] lg:min-h-full flex flex-col justify-between p-8 border-b lg:border-b-0 lg:border-r border-white/5">
                <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-black/40 flex items-center justify-center">
                  {trainer.imageUrl ? (
                    <img
                      src={`http://localhost:5000${trainer.imageUrl}`}
                      alt={trainer.name}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center p-8 text-center">
                      <div className="w-24 h-24 rounded-full bg-[#E8472A]/15 border-2 border-[#E8472A]/30 flex items-center justify-center mb-4 shadow-xl shadow-[#E8472A]/20">
                        <Dumbbell className="w-12 h-12 text-[#E8472A] -rotate-45" />
                      </div>
                      <span className="text-xs uppercase font-bold tracking-widest text-[#E8472A] font-display">
                        Certified Master Coach
                      </span>
                    </div>
                  )}

                  {trainer.experience && (
                    <div className="absolute top-3 right-3 bg-black/85 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold tracking-wider text-white border border-white/10 font-display">
                      {trainer.experience}
                    </div>
                  )}
                </div>

                {/* Direct Connect Buttons under Photo */}
                <div className="mt-6 flex items-center gap-3">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg shadow-emerald-600/20"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp Coach</span>
                  </a>

                  {trainer.instagramUrl && (
                    <a
                      href={trainer.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-11 h-11 rounded-xl bg-white/5 hover:bg-pink-600/20 text-gray-300 hover:text-pink-400 flex items-center justify-center transition-colors border border-white/10"
                      title="Trainer Instagram"
                    >
                      <InstagramIcon className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Right Column: Bio, Credentials, Education, Achievements */}
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div>
                  {/* Title & Name */}
                  <div className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#E8472A]/15 text-[#E8472A] border border-[#E8472A]/30 font-display mb-2">
                    {trainer.title || 'Founder & Head Coach'}
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                    {trainer.name}
                  </h3>

                  <p className="text-sm font-semibold text-gray-400 mt-1">
                    {trainer.specialty}
                  </p>

                  {trainer.tagline && (
                    <p className="text-xs italic text-[#E8472A] mt-2 font-medium">
                      "{trainer.tagline}"
                    </p>
                  )}

                  {/* Bio */}
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <p className="text-gray-300 text-sm leading-relaxed font-body">
                      {trainer.bio || 'Dedicated to scientific progressive overload, physique transformation, and high-performance conditioning.'}
                    </p>
                  </div>

                  {/* Trainer's Own Certifications */}
                  {trainer.certifications && trainer.certifications.length > 0 && (
                    <div className="mt-6 pt-4 border-t border-white/10">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-white font-display mb-3 flex items-center gap-2">
                        <Award className="w-4 h-4 text-[#E8472A]" />
                        Professional Certifications &amp; Accreditations
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {trainer.certifications.map((c, i) => (
                          <div key={i} className="bg-[#111111] p-2.5 rounded-xl border border-white/5 flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#E8472A] shrink-0 mt-0.5" />
                            <div className="text-xs">
                              <span className="font-semibold text-white block">{c.name}</span>
                              <span className="text-[11px] text-gray-400">{c.issuingBody} {c.year ? `(${c.year})` : ''}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Education & Achievements */}
                  {trainer.achievements && trainer.achievements.length > 0 && (
                    <div className="mt-6 pt-4 border-t border-white/10">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-white font-display mb-3 flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-[#E8472A]" />
                        Key Coaching Milestones
                      </h4>
                      <ul className="space-y-1.5 text-xs text-gray-300">
                        {trainer.achievements.map((ach, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E8472A] mt-1.5 shrink-0"></span>
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Footer CTA */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Shield className="w-4 h-4 text-emerald-400" />
                    <span>Personalized 1-on-1 programs customized to each client.</span>
                  </div>

                  <a
                    href="#register"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#E8472A] hover:bg-[#D03B20] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg shadow-[#E8472A]/20 cursor-pointer"
                  >
                    <span>Train With Coach</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
