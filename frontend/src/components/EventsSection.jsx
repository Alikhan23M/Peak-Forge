import React, { useState, useEffect } from 'react';
import {
  Calendar, Clock, MapPin, User, Tag, ChevronRight,
  Sparkles, CheckCircle2, AlertCircle, Users
} from 'lucide-react';
import api from '../api/axiosInstance';

export default function EventsSection({ onSelectEvent }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const res = await api.get('/events');
        setEvents(res.data);
      } catch (err) {
        console.error('Failed to load events:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const handleBookClick = (event) => {
    if (onSelectEvent) {
      onSelectEvent(event);
    }
    const enrollSec = document.getElementById('enroll') || document.getElementById('register');
    if (enrollSec) {
      enrollSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="events" className="py-24 bg-[#0d0d0d] relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
            <span className="text-sm font-semibold tracking-widest text-[#E8472A] uppercase font-display">
              Continuing Education
            </span>
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-wide uppercase">
            UPCOMING <span className="text-[#E8472A]">WORKSHOPS &amp; CLINICS</span>
          </h2>
          <p className="mt-4 text-gray-400 font-body text-base">
            Participate in regional strength &amp; conditioning symposia, practical lifting masterclasses, and sports science clinics held across Swabi, Islamabad, and Peshawar.
          </p>
        </div>

        {/* Events Grid */}
        {loading ? (
          <div className="py-16 text-center text-gray-400">
            <div className="w-8 h-8 border-2 border-[#E8472A] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
            <span>Loading upcoming workshops &amp; masterclasses...</span>
          </div>
        ) : events.length === 0 ? (
          <div className="py-12 text-center text-gray-400 bg-[#161616] rounded-2xl border border-white/5 max-w-xl mx-auto">
            <Calendar className="w-8 h-8 mx-auto mb-2 text-gray-500" />
            <span>New national workshops are currently being scheduled. Check back soon!</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
            {events.map((ev) => {
              const isFree = !ev.price || ev.price === 0;
              const seatsPercentage = ev.seatsTotal > 0
                ? Math.round(((ev.seatsTotal - (ev.seatsLeft ?? ev.seatsTotal)) / ev.seatsTotal) * 100)
                : 50;

              return (
                <div
                  key={ev._id}
                  className="bg-[#141414] border border-white/10 hover:border-[#E8472A]/50 rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl relative"
                >
                  <div>
                    {/* Top Type & Date Badge */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#E8472A] bg-[#E8472A]/10 px-3 py-1 rounded-md border border-[#E8472A]/30">
                        {ev.eventType || 'Workshop'}
                      </span>
                      <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {ev.date}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-display text-2xl font-bold text-white mb-3 hover:text-[#E8472A] transition-colors leading-snug">
                      {ev.title}
                    </h3>

                    {/* Description */}
                    {ev.description && (
                      <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                        {ev.description}
                      </p>
                    )}

                    {/* Logistics details */}
                    <div className="space-y-2.5 mb-6 text-xs text-gray-300 bg-white/[0.02] border border-white/5 rounded-2xl p-4">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#E8472A] shrink-0" />
                        <span>{ev.time || '10:00 AM – 4:00 PM'}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#E8472A] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{ev.venue} &bull; <strong className="text-white">{ev.city}</strong></span>
                      </div>
                      {ev.speaker && (
                        <div className="flex items-center gap-2">
                          <User className="w-3.5 h-3.5 text-[#E8472A] shrink-0" />
                          <span className="line-clamp-1">Faculty: {ev.speaker}</span>
                        </div>
                      )}
                    </div>

                    {/* Topics covered */}
                    {ev.topics && ev.topics.length > 0 && (
                      <div className="space-y-1.5 mb-6">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block mb-1">
                          Key Clinic Modules:
                        </span>
                        {ev.topics.slice(0, 3).map((topic, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                            <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{topic}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Seats & CTA Footer */}
                  <div className="pt-6 border-t border-white/10 mt-2">
                    <div className="flex items-center justify-between text-xs mb-3">
                      <div className="flex items-center gap-1.5 text-gray-400">
                        <Users className="w-3.5 h-3.5 text-gray-500" />
                        <span>Seats Available:</span>
                        <strong className="text-white">{ev.seatsLeft ?? 15} left</strong>
                      </div>
                      <div className="font-display text-xl font-extrabold text-white">
                        {isFree ? (
                          <span className="text-emerald-400">FREE</span>
                        ) : (
                          `PKR ${ev.price?.toLocaleString()}`
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleBookClick(ev)}
                      className="w-full py-3 rounded-full bg-[#E8472A] hover:bg-[#D03B20] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-[#E8472A]/20 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Reserve Your Seat</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
