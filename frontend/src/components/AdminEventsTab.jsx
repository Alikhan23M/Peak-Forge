import React, { useState, useEffect } from 'react';
import {
  Calendar, Plus, Edit2, Trash2, CheckCircle2, XCircle, Search,
  Filter, AlertCircle, Loader2, Sparkles, Image as ImageIcon, X, MapPin, Clock, Users, DollarSign
} from 'lucide-react';
import api, { resolveAssetUrl } from '../api/axiosInstance';
import ConfirmModal from './ConfirmModal';

export default function AdminEventsTab({ showToast }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [form, setForm] = useState({
    title: '',
    eventType: 'Hands-on Clinic',
    date: '',
    time: '09:30 AM – 05:00 PM PKT',
    venue: 'PeakForge Academy Main Auditorium & Performance Lab',
    city: 'Swabi Campus',
    speaker: 'Lead CSCS Faculty & Guest Olympic Coaches',
    price: 3500,
    seatsTotal: 50,
    seatsLeft: 50,
    topicsText: '',
    description: '',
    isActive: true,
  });

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const res = await api.get('/events');
      setEvents(res.data);
    } catch (err) {
      console.error(err);
      showToast('Failed to fetch events', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const openModal = (event = null) => {
    if (event) {
      setEditingEvent(event);
      setForm({
        title: event.title || '',
        eventType: event.eventType || 'Hands-on Clinic',
        date: event.date || '',
        time: event.time || '09:30 AM – 05:00 PM PKT',
        venue: event.venue || 'PeakForge Academy Main Auditorium & Performance Lab',
        city: event.city || 'Swabi Campus',
        speaker: event.speaker || '',
        price: event.price !== undefined ? event.price : '',
        seatsTotal: event.seatsTotal !== undefined ? event.seatsTotal : 50,
        seatsLeft: event.seatsLeft !== undefined ? event.seatsLeft : 50,
        topicsText: (event.topics || []).join('\n'),
        description: event.description || '',
        isActive: event.isActive !== undefined ? event.isActive : true,
      });
      setImagePreview(resolveAssetUrl(event.imageUrl));
    } else {
      setEditingEvent(null);
      setForm({
        title: '',
        eventType: 'Hands-on Clinic',
        date: '',
        time: '09:30 AM – 05:00 PM PKT',
        venue: 'PeakForge Academy Main Auditorium & Performance Lab',
        city: 'Swabi Campus',
        speaker: 'Lead CSCS Faculty & Guest Olympic Coaches',
        price: 3500,
        seatsTotal: 50,
        seatsLeft: 50,
        topicsText: '',
        description: '',
        isActive: true,
      });
      setImagePreview(null);
    }
    setImageFile(null);
    setModalOpen(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.date || form.price === '') {
      showToast('Title, Date, and Fee are required', 'error');
      return;
    }

    try {
      setSubmitting(true);
      const topics = form.topicsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);

      const data = new FormData();
      data.append('title', form.title);
      data.append('eventType', form.eventType);
      data.append('date', form.date);
      data.append('time', form.time);
      data.append('venue', form.venue);
      data.append('city', form.city);
      data.append('speaker', form.speaker);
      data.append('price', Number(form.price));
      data.append('seatsTotal', Number(form.seatsTotal));
      data.append('seatsLeft', Number(form.seatsLeft));
      data.append('topics', JSON.stringify(topics));
      data.append('description', form.description);
      data.append('isActive', form.isActive);

      if (imageFile) {
        data.append('image', imageFile);
      }

      if (editingEvent) {
        const res = await api.put(`/events/${editingEvent._id}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setEvents((prev) => prev.map((e) => (e._id === editingEvent._id ? res.data : e)));
        showToast('Event updated successfully');
      } else {
        const res = await api.post('/events', data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setEvents((prev) => [...prev, res.data]);
        showToast('New event scheduled successfully');
      }
      setModalOpen(false);
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || 'Failed to save event', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = (id) => {
    const evt = events.find((e) => e._id === id);
    setDeleteTarget(evt || { _id: id, title: 'this scheduled event' });
  };

  const confirmDeleteEvent = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await api.delete(`/events/${deleteTarget._id}`);
      setEvents((prev) => prev.filter((e) => e._id !== deleteTarget._id));
      showToast('Event deleted');
      setDeleteTarget(null);
    } catch (err) {
      console.error(err);
      showToast('Failed to delete event', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const filteredEvents = events.filter((e) => {
    const matchesSearch =
      e.title?.toLowerCase().includes(search.toLowerCase()) ||
      e.city?.toLowerCase().includes(search.toLowerCase()) ||
      e.venue?.toLowerCase().includes(search.toLowerCase()) ||
      e.speaker?.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'All' ? true : e.eventType === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#1A1A1A] p-5 rounded-2xl border border-white/5">
        <div>
          <h2 className="font-display text-xl font-bold uppercase tracking-wide text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#E8472A]" />
            Workshops, Clinics & Masterclasses ({events.length})
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Schedule upcoming hands-on practical clinics, symposiums, and regional athletic workshops.
          </p>
        </div>

        <button
          onClick={() => openModal()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E8472A] hover:bg-[#ff5738] text-white font-display text-xs font-bold uppercase tracking-wider transition-colors shadow-lg shadow-[#E8472A]/20 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule New Event</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by event title, speaker, city (Swabi, Islamabad) or venue..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#1A1A1A] border border-white/10 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#E8472A]"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400 shrink-0" />
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-[#1A1A1A] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#E8472A] cursor-pointer"
          >
            <option value="All">All Event Formats</option>
            <option value="Workshop">Workshop</option>
            <option value="Hands-on Clinic">Hands-on Clinic</option>
            <option value="Masterclass">Masterclass</option>
            <option value="Seminar">Seminar</option>
            <option value="Conference">Conference</option>
          </select>
        </div>
      </div>

      {/* Table / Mobile Cards */}
      <div className="bg-[#1A1A1A] border border-white/5 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-gray-400 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-6 h-6 animate-spin text-[#E8472A]" />
            <span className="text-xs">Loading academy events...</span>
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="py-16 text-center text-gray-500 text-xs">
            No events found matching your criteria.
          </div>
        ) : (
          <>
            {/* Mobile Stacked Cards */}
            <div className="md:hidden divide-y divide-white/10">
              {filteredEvents.map((evt) => (
                <div key={evt._id} className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {evt.imageUrl ? (
                        <img
                          src={resolveAssetUrl(evt.imageUrl)}
                          alt={evt.title}
                          className="w-11 h-11 object-cover rounded-lg border border-white/10 shrink-0"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center text-[#E8472A] shrink-0">
                          <Calendar className="w-5 h-5" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-white leading-snug">{evt.title}</div>
                        <span className="text-[11px] text-gray-400 block truncate">{evt.speaker}</span>
                      </div>
                    </div>
                    {evt.isActive ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950/60 text-emerald-300 border border-emerald-500/30 shrink-0">
                        <CheckCircle2 className="w-3 h-3" /> Published
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-zinc-800 text-gray-400 border border-zinc-700 shrink-0">
                        <XCircle className="w-3 h-3" /> Draft
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-xs bg-black/25 rounded-xl p-3 border border-white/5">
                    <div>
                      <span className="text-[10px] uppercase text-gray-500 block">Format</span>
                      <span className="text-gray-200 font-medium">{evt.eventType}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-gray-500 block">Fee</span>
                      <span className="font-display font-bold text-[#E8472A]">PKR {evt.price?.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-gray-500 block">Date & Time</span>
                      <span className="text-gray-200">{evt.date}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-gray-500 block">Seats</span>
                      <span className="text-gray-200">{evt.seatsLeft} / {evt.seatsTotal} left</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-[10px] uppercase text-gray-500 block">Venue & City</span>
                      <span className="text-gray-300">{evt.city} — {evt.venue}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      onClick={() => openModal(evt)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-200 text-xs font-semibold cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleDelete(evt._id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-xs font-semibold cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-[11px] font-bold uppercase tracking-wider text-gray-400 bg-black/20">
                    <th className="py-3.5 px-5">Event Title & Speaker</th>
                    <th className="py-3.5 px-5">Format</th>
                    <th className="py-3.5 px-5">Date & Time</th>
                    <th className="py-3.5 px-5">Venue & City</th>
                    <th className="py-3.5 px-5">Fee</th>
                    <th className="py-3.5 px-5">Seats</th>
                    <th className="py-3.5 px-5">Status</th>
                    <th className="py-3.5 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-xs">
                  {filteredEvents.map((evt) => (
                    <tr key={evt._id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          {evt.imageUrl ? (
                            <img
                              src={resolveAssetUrl(evt.imageUrl)}
                              alt={evt.title}
                              className="w-10 h-10 object-cover rounded-lg border border-white/10 shrink-0"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center text-[#E8472A] shrink-0">
                              <Calendar className="w-5 h-5" />
                            </div>
                          )}
                          <div>
                            <div className="font-semibold text-white">{evt.title}</div>
                            <span className="text-[11px] text-gray-400">{evt.speaker}</span>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-5">
                        <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/5 text-gray-300 border border-white/10">
                          {evt.eventType}
                        </span>
                      </td>

                      <td className="py-4 px-5 text-gray-300">
                        <div className="font-semibold text-white">{evt.date}</div>
                        <div className="text-[11px] text-gray-400 mt-0.5">{evt.time}</div>
                      </td>

                      <td className="py-4 px-5 text-gray-300">
                        <div className="flex items-center gap-1 font-medium text-white">
                          <MapPin className="w-3.5 h-3.5 text-[#E8472A]" />
                          <span>{evt.city}</span>
                        </div>
                        <div className="text-[11px] text-gray-400 line-clamp-1">{evt.venue}</div>
                      </td>

                      <td className="py-4 px-5 font-display text-base font-extrabold text-[#E8472A]">
                        PKR {evt.price?.toLocaleString()}
                      </td>

                      <td className="py-4 px-5">
                        <span className="font-semibold text-white">{evt.seatsLeft}</span>
                        <span className="text-gray-400 text-[11px]"> / {evt.seatsTotal} left</span>
                      </td>

                      <td className="py-4 px-5">
                        {evt.isActive ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950/60 text-emerald-300 border border-emerald-500/30">
                            <CheckCircle2 className="w-3 h-3" /> Published
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-zinc-800 text-gray-400 border border-zinc-700">
                            <XCircle className="w-3 h-3" /> Draft
                          </span>
                        )}
                      </td>

                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => openModal(evt)}
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
                            title="Edit Event"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(evt._id)}
                            className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/20 transition-colors cursor-pointer"
                            title="Delete Event"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* Event Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl w-full max-w-2xl p-6 my-8 text-left relative shadow-2xl">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-[#E8472A]" />
              {editingEvent ? 'Edit Scheduled Event' : 'Schedule New Event'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="md:col-span-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Event Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. National Strength & Conditioning Symposium"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Event Format *
                  </label>
                  <select
                    value={form.eventType}
                    onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                    className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A] cursor-pointer"
                  >
                    <option value="Workshop">Workshop</option>
                    <option value="Hands-on Clinic">Hands-on Clinic</option>
                    <option value="Masterclass">Masterclass</option>
                    <option value="Seminar">Seminar</option>
                    <option value="Conference">Conference</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Date *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. April 18, 2026"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Time *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 09:30 AM – 05:00 PM PKT"
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Registration Fee (PKR) *
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 3500"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Host City / Campus *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Swabi Campus or Islamabad"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Venue Address *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. PeakForge Academy Main Lab, Panjpir, Swabi"
                    value={form.venue}
                    onChange={(e) => setForm({ ...form, venue: e.target.value })}
                    className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="md:col-span-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Lead Speaker / Instructor
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Lead CSCS Faculty & Olympic Coaches"
                    value={form.speaker}
                    onChange={(e) => setForm({ ...form, speaker: e.target.value })}
                    className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                      Total Seats
                    </label>
                    <input
                      type="number"
                      value={form.seatsTotal}
                      onChange={(e) => setForm({ ...form, seatsTotal: e.target.value })}
                      className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                      Seats Left
                    </label>
                    <input
                      type="number"
                      value={form.seatsLeft}
                      onChange={(e) => setForm({ ...form, seatsLeft: e.target.value })}
                      className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                  Topics Covered (One per line)
                </label>
                <textarea
                  rows={3}
                  placeholder="Velocity-Based Training (VBT) practicals&#10;Olympic Weightlifting clean & snatch technique&#10;In-season periodization for elite cricket & football"
                  value={form.topicsText}
                  onChange={(e) => setForm({ ...form, topicsText: e.target.value })}
                  className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A] font-mono text-[11px]"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                  Event Banner Image
                </label>
                <div className="flex items-center gap-4">
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-16 h-16 object-cover rounded-xl border border-white/10"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-xl bg-black/40 border border-dashed border-white/20 flex items-center justify-center text-gray-500">
                      <ImageIcon className="w-6 h-6" />
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="text-xs text-gray-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-white/10 file:text-white hover:file:bg-white/20 cursor-pointer"
                  />
                </div>
              </div>

              {/* Toggles */}
              <div className="pt-2 border-t border-white/10">
                <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                    className="accent-[#E8472A] rounded cursor-pointer"
                  />
                  <span>Publish (Visible on Public Website)</span>
                </label>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs text-gray-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E8472A] hover:bg-[#ff5738] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg shadow-[#E8472A]/20 cursor-pointer disabled:opacity-50"
                >
                  {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{editingEvent ? 'Save Changes' : 'Schedule Event'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Popup */}
      <ConfirmModal
        isOpen={!!deleteTarget}
        title="Delete Scheduled Event?"
        message="Are you sure you want to permanently remove this workshop or clinic event? This action cannot be undone."
        itemName={deleteTarget?.title || ''}
        confirmText="Delete Event"
        loading={deleting}
        onConfirm={confirmDeleteEvent}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
