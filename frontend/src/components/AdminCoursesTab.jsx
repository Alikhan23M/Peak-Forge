import React, { useState, useEffect } from 'react';
import {
  GraduationCap, Plus, Edit2, Trash2, CheckCircle2, XCircle, Search,
  Filter, AlertCircle, Loader2, Sparkles, Image as ImageIcon, X, BookOpen, Clock, Tag
} from 'lucide-react';
import api, { resolveAssetUrl } from '../api/axiosInstance';
import ConfirmModal from './ConfirmModal';

export default function AdminCoursesTab({ showToast }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('All');
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [form, setForm] = useState({
    title: '',
    code: '',
    level: 'Level 1 - Foundation',
    duration: '',
    price: '',
    format: 'Hybrid (Online Lectures + Swabi Hands-on Practical Lab)',
    curriculumText: '',
    certificationIssued: '',
    description: '',
    order: 1,
    isPopular: false,
    isActive: true,
  });

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await api.get('/courses');
      setCourses(res.data);
    } catch (err) {
      console.error(err);
      showToast('Failed to fetch courses', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const openModal = (course = null) => {
    if (course) {
      setEditingCourse(course);
      setForm({
        title: course.title || '',
        code: course.code || '',
        level: course.level || 'Level 1 - Foundation',
        duration: course.duration || '',
        price: course.price !== undefined ? course.price : '',
        format: course.format || 'Hybrid (Online Lectures + Swabi Hands-on Practical Lab)',
        curriculumText: (course.curriculum || []).join('\n'),
        certificationIssued: course.certificationIssued || '',
        description: course.description || '',
        order: course.order !== undefined ? course.order : 1,
        isPopular: !!course.isPopular,
        isActive: course.isActive !== undefined ? course.isActive : true,
      });
      setImagePreview(resolveAssetUrl(course.imageUrl));
    } else {
      setEditingCourse(null);
      setForm({
        title: '',
        code: '',
        level: 'Level 1 - Foundation',
        duration: '',
        price: '',
        format: 'Hybrid (Online Lectures + Swabi Hands-on Practical Lab)',
        curriculumText: '',
        certificationIssued: '',
        description: '',
        order: courses.length + 1,
        isPopular: false,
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
    if (!form.title || !form.code || form.price === '') {
      showToast('Title, Code, and Price are required', 'error');
      return;
    }

    try {
      setSubmitting(true);
      const curriculum = form.curriculumText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);

      const data = new FormData();
      data.append('title', form.title);
      data.append('code', form.code);
      data.append('level', form.level);
      data.append('duration', form.duration);
      data.append('price', Number(form.price));
      data.append('format', form.format);
      data.append('curriculum', JSON.stringify(curriculum));
      data.append('certificationIssued', form.certificationIssued);
      data.append('description', form.description);
      data.append('order', Number(form.order) || 1);
      data.append('isPopular', form.isPopular);
      data.append('isActive', form.isActive);

      if (imageFile) {
        data.append('image', imageFile);
      }

      if (editingCourse) {
        const res = await api.put(`/courses/${editingCourse._id}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setCourses((prev) => prev.map((c) => (c._id === editingCourse._id ? res.data : c)));
        showToast('Course updated successfully');
      } else {
        const res = await api.post('/courses', data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setCourses((prev) => [...prev, res.data]);
        showToast('New course added successfully');
      }
      setModalOpen(false);
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || 'Failed to save course', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = (id) => {
    const course = courses.find((c) => c._id === id);
    setDeleteTarget(course || { _id: id, title: 'this course offering' });
  };

  const confirmDeleteCourse = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await api.delete(`/courses/${deleteTarget._id}`);
      setCourses((prev) => prev.filter((c) => c._id !== deleteTarget._id));
      showToast('Course deleted');
      setDeleteTarget(null);
    } catch (err) {
      console.error(err);
      showToast('Failed to delete course', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const filteredCourses = courses.filter((c) => {
    const matchesSearch =
      c.title?.toLowerCase().includes(search.toLowerCase()) ||
      c.code?.toLowerCase().includes(search.toLowerCase()) ||
      c.certificationIssued?.toLowerCase().includes(search.toLowerCase());
    const matchesLevel = levelFilter === 'All' ? true : c.level === levelFilter;
    return matchesSearch && matchesLevel;
  });

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#1A1A1A] p-5 rounded-2xl border border-white/5">
        <div>
          <h2 className="font-display text-xl font-bold uppercase tracking-wide text-white flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-[#E8472A]" />
            Academy Courses & Certifications ({courses.length})
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Manage sports science, strength coaching curriculum, pricing, and practical lab schedules.
          </p>
        </div>

        <button
          onClick={() => openModal()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E8472A] hover:bg-[#ff5738] text-white font-display text-xs font-bold uppercase tracking-wider transition-colors shadow-lg shadow-[#E8472A]/20 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Course Offering</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by course title, code (FSCC, CSCS) or credential..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#1A1A1A] border border-white/10 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#E8472A]"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400 shrink-0" />
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            className="bg-[#1A1A1A] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#E8472A] cursor-pointer"
          >
            <option value="All">All Levels</option>
            <option value="Level 1 - Foundation">Level 1 - Foundation</option>
            <option value="Level 2 - Specialist">Level 2 - Specialist</option>
            <option value="Level 3 - Master Coach">Level 3 - Master Coach</option>
            <option value="Workshop & Masterclass">Workshop & Masterclass</option>
          </select>
        </div>
      </div>

      {/* Table / Mobile Cards */}
      <div className="bg-[#1A1A1A] border border-white/5 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-gray-400 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-6 h-6 animate-spin text-[#E8472A]" />
            <span className="text-xs">Loading academy courses...</span>
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="py-16 text-center text-gray-500 text-xs">
            No courses found matching your criteria.
          </div>
        ) : (
          <>
            {/* Mobile Stacked Cards */}
            <div className="md:hidden divide-y divide-white/10">
              {filteredCourses.map((c) => (
                <div key={c._id} className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {c.imageUrl ? (
                        <img
                          src={resolveAssetUrl(c.imageUrl)}
                          alt={c.title}
                          className="w-11 h-11 object-cover rounded-lg border border-white/10 shrink-0"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center text-[#E8472A] shrink-0">
                          <BookOpen className="w-5 h-5" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-white leading-snug">{c.title}</div>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          <span className="text-[11px] font-mono text-[#E8472A]">{c.code}</span>
                          {c.isPopular && (
                            <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#E8472A]/20 text-[#E8472A] border border-[#E8472A]/30">
                              Most Enrolled
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    {c.isActive ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950/60 text-emerald-300 border border-emerald-500/30 shrink-0">
                        <CheckCircle2 className="w-3 h-3" /> Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-zinc-800 text-gray-400 border border-zinc-700 shrink-0">
                        <XCircle className="w-3 h-3" /> Draft
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-xs bg-black/25 rounded-xl p-3 border border-white/5">
                    <div>
                      <span className="text-[10px] uppercase text-gray-500 block">Tier & Level</span>
                      <span className="text-gray-200 font-medium">{c.level}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-gray-500 block">Tuition Fee</span>
                      <span className="font-display font-bold text-[#E8472A]">PKR {c.price?.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-gray-500 block">Duration</span>
                      <span className="text-gray-200">{c.duration}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-gray-500 block">Credential</span>
                      <span className="text-gray-300 line-clamp-1">{c.certificationIssued || 'Course Certificate'}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      onClick={() => openModal(c)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-200 text-xs font-semibold cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleDelete(c._id)}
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
                    <th className="py-3.5 px-5">Course / Code</th>
                    <th className="py-3.5 px-5">Tier & Level</th>
                    <th className="py-3.5 px-5">Duration & Format</th>
                    <th className="py-3.5 px-5">Tuition Fee</th>
                    <th className="py-3.5 px-5">Credential</th>
                    <th className="py-3.5 px-5">Status</th>
                    <th className="py-3.5 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-xs">
                  {filteredCourses.map((c) => (
                    <tr key={c._id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          {c.imageUrl ? (
                            <img
                              src={resolveAssetUrl(c.imageUrl)}
                              alt={c.title}
                              className="w-10 h-10 object-cover rounded-lg border border-white/10 shrink-0"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center text-[#E8472A] shrink-0">
                              <BookOpen className="w-5 h-5" />
                            </div>
                          )}
                          <div>
                            <div className="font-semibold text-white flex items-center gap-2">
                              <span>{c.title}</span>
                              {c.isPopular && (
                                <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#E8472A]/20 text-[#E8472A] border border-[#E8472A]/30">
                                  Most Enrolled
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] font-mono text-[#E8472A]">{c.code}</span>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-5">
                        <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/5 text-gray-300 border border-white/10">
                          {c.level}
                        </span>
                      </td>

                      <td className="py-4 px-5 text-gray-300">
                        <div className="flex items-center gap-1.5 font-medium text-white">
                          <Clock className="w-3.5 h-3.5 text-gray-400" />
                          <span>{c.duration}</span>
                        </div>
                        <div className="text-[11px] text-gray-400 line-clamp-1 mt-0.5">{c.format}</div>
                      </td>

                      <td className="py-4 px-5 font-display text-base font-extrabold text-[#E8472A]">
                        PKR {c.price?.toLocaleString()}
                      </td>

                      <td className="py-4 px-5 text-gray-300">
                        <span className="text-[11px] text-gray-300">{c.certificationIssued || 'Course Certificate'}</span>
                      </td>

                      <td className="py-4 px-5">
                        {c.isActive ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950/60 text-emerald-300 border border-emerald-500/30">
                            <CheckCircle2 className="w-3 h-3" /> Active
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
                            onClick={() => openModal(c)}
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
                            title="Edit Course"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(c._id)}
                            className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/20 transition-colors cursor-pointer"
                            title="Delete Course"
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

      {/* Course Modal */}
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
              <GraduationCap className="w-5 h-5 text-[#E8472A]" />
              {editingCourse ? 'Edit Course Offering' : 'Add New Course Offering'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="md:col-span-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Course Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Foundation Strength & Conditioning Coach"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Course Code *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. FSCC-L1"
                    value={form.code}
                    onChange={(e) => setForm({ ...form, code: e.target.value })}
                    className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white font-mono focus:outline-none focus:border-[#E8472A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Accreditation Level *
                  </label>
                  <select
                    value={form.level}
                    onChange={(e) => setForm({ ...form, level: e.target.value })}
                    className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A] cursor-pointer"
                  >
                    <option value="Level 1 - Foundation">Level 1 - Foundation</option>
                    <option value="Level 2 - Specialist">Level 2 - Specialist</option>
                    <option value="Level 3 - Master Coach">Level 3 - Master Coach</option>
                    <option value="Workshop & Masterclass">Workshop & Masterclass</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Tuition Fee (PKR) *
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 25000"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Duration *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 8 Weeks (64 Hours)"
                    value={form.duration}
                    onChange={(e) => setForm({ ...form, duration: e.target.value })}
                    className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Delivery Format *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Hybrid (Online Lectures + Swabi Practical Lab)"
                    value={form.format}
                    onChange={(e) => setForm({ ...form, format: e.target.value })}
                    className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Credential Awarded
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Accredited FSCC-L1 Credential"
                    value={form.certificationIssued}
                    onChange={(e) => setForm({ ...form, certificationIssued: e.target.value })}
                    className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                  Description / Overview
                </label>
                <textarea
                  rows={2}
                  placeholder="Summary of course competencies, target audience, and objectives..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                  Curriculum Modules / Highlights (One module per line)
                </label>
                <textarea
                  rows={3}
                  placeholder="Functional Anatomy & Movement Screens&#10;Periodization & Program Design&#10;Barbell Biomechanics (Squat/Bench/Deadlift)"
                  value={form.curriculumText}
                  onChange={(e) => setForm({ ...form, curriculumText: e.target.value })}
                  className="w-full px-3.5 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E8472A] font-mono text-[11px]"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                  Course Banner / Cover Photo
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
              <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-white/10">
                <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isPopular}
                    onChange={(e) => setForm({ ...form, isPopular: e.target.checked })}
                    className="accent-[#E8472A] rounded cursor-pointer"
                  />
                  <span>Mark as Most Enrolled (Badge)</span>
                </label>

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
                  <span>{editingCourse ? 'Save Changes' : 'Create Course'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Popup */}
      <ConfirmModal
        isOpen={!!deleteTarget}
        title="Delete Course Offering?"
        message="Are you sure you want to permanently delete this academy course? This action cannot be undone."
        itemName={deleteTarget ? `${deleteTarget.code ? `[${deleteTarget.code}] ` : ''}${deleteTarget.title}` : ''}
        confirmText="Delete Course"
        loading={deleting}
        onConfirm={confirmDeleteCourse}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
