import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Users, CreditCard, Award, LogOut, ExternalLink, Plus, Edit2, Trash2,
  CheckCircle2, Clock, XCircle, Search, Filter, AlertCircle, Loader2,
  Calendar, Phone, Mail, Dumbbell, ShieldCheck, Image as ImageIcon, X,
  Settings, DollarSign, Sparkles, MapPin, Globe, Share2, User, Lock,
  Copy, Check, FileCheck, GraduationCap, Trophy, HelpCircle, Printer, MessageSquare
} from 'lucide-react';
import { SOCIAL_PLATFORM_CONFIGS } from '../components/SocialIcons';
import AdminCoursesTab from '../components/AdminCoursesTab';
import AdminEventsTab from '../components/AdminEventsTab';
import PeakForgeCertificate from '../components/PeakForgeCertificate';
import ConfirmModal from '../components/ConfirmModal';
import api, { resolveAssetUrl } from '../api/axiosInstance';

export default function AdminDashboard() {
  const navigate = useNavigate();
  // 'registrations' | 'trainer' | 'issued-certs' | 'plans' | 'certs' | 'settings'
  const [activeTab, setActiveTab] = useState('registrations');
  const [adminInfo, setAdminInfo] = useState(null);

  // Global Toast
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Custom Website-Themed Confirmation Modal State
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const executeConfirmedDelete = async () => {
    if (!deleteConfirm) return;
    const { type, id } = deleteConfirm;
    try {
      setDeleteLoading(true);
      if (type === 'registration') {
        setActionLoadingId(id);
        await api.delete(`/register/${id}`);
        setRegistrations((prev) => prev.filter((reg) => reg._id !== id));
        showToast('Registration deleted');
      } else if (type === 'trainer') {
        await api.delete(`/trainers/${id}`);
        const remaining = trainersList.filter((t) => t._id !== id);
        setTrainersList(remaining);
        selectTrainerForForm(remaining[0] || null);
        showToast('Faculty profile removed');
      } else if (type === 'issued') {
        await api.delete(`/issued-certs/${id}`);
        setIssuedCerts((prev) => prev.filter((c) => c._id !== id));
        showToast('Certificate record deleted');
      } else if (type === 'plan') {
        await api.delete(`/plans/${id}`);
        setPlans((prev) => prev.filter((p) => p._id !== id));
        showToast('Plan deleted');
      } else if (type === 'cert') {
        await api.delete(`/certs/${id}`);
        setCerts((prev) => prev.filter((c) => c._id !== id));
        showToast('Certificate removed');
      } else if (type === 'inquiry') {
        await api.delete(`/inquiries/${id}`);
        setInquiries((prev) => prev.filter((inq) => inq._id !== id));
        showToast('Inquiry deleted');
      }
      setDeleteConfirm(null);
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || 'Delete action failed', 'error');
    } finally {
      setDeleteLoading(false);
      setActionLoadingId(null);
    }
  };

  // ─────────────────────────────────────────────────────────────────────────────
  // 1. REGISTRATIONS & CLIENT SUBSCRIPTIONS STATE
  // ─────────────────────────────────────────────────────────────────────────────
  const [registrations, setRegistrations] = useState([]);
  const [regLoading, setRegLoading] = useState(false);
  const [regSearch, setRegSearch] = useState('');
  const [regStatusFilter, setRegStatusFilter] = useState('All');
  const [actionLoadingId, setActionLoadingId] = useState(null);

  // ─────────────────────────────────────────────────────────────────────────────
  // 2. TRAINER PROFILE & CREDENTIALS STATE
  // ─────────────────────────────────────────────────────────────────────────────
  const [trainersList, setTrainersList] = useState([]);
  const [trainer, setTrainer] = useState(null);
  const [trainerLoading, setTrainerLoading] = useState(false);
  const [trainerSubmitting, setTrainerSubmitting] = useState(false);
  const [trainerForm, setTrainerForm] = useState({
    name: '',
    title: 'Founder & Head Performance Coach',
    tagline: '',
    specialty: '',
    experience: '',
    bio: '',
    phone: '',
    whatsapp: '',
    instagramUrl: '',
    isActive: true,
    certificationsText: '',
    educationText: '',
    achievementsText: '',
  });
  const [trainerImageFile, setTrainerImageFile] = useState(null);
  const [trainerImagePreview, setTrainerImagePreview] = useState(null);
  const [trainerCerts, setTrainerCerts] = useState([]);

  // ─────────────────────────────────────────────────────────────────────────────
  // 3. CREDENTIAL VERIFICATION / ISSUED CERTIFICATES STATE & CRUD MODAL
  // ─────────────────────────────────────────────────────────────────────────────
  const [issuedCerts, setIssuedCerts] = useState([]);
  const [availableCourses, setAvailableCourses] = useState([]);
  const [previewCert, setPreviewCert] = useState(null);
  const [issuedLoading, setIssuedLoading] = useState(false);
  const [issuedModalOpen, setIssuedModalOpen] = useState(false);
  const [editingIssued, setEditingIssued] = useState(null);
  const [issuedSearch, setIssuedSearch] = useState('');
  const [issuedCategoryFilter, setIssuedCategoryFilter] = useState('All');
  const [issuedForm, setIssuedForm] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    certificateTitle: '',
    courseCode: '',
    courseDuration: '',
    description: '',
    issueDate: new Date().toISOString().split('T')[0],
    expiryDate: '',
    category: 'Course Certification',
    status: 'Active',
  });
  const [issuedImageFile, setIssuedImageFile] = useState(null);
  const [issuedImagePreview, setIssuedImagePreview] = useState(null);
  const [issuedSubmitting, setIssuedSubmitting] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);
  const [showMemberSuggestions, setShowMemberSuggestions] = useState(false);
  const [autoFilledMemberId, setAutoFilledMemberId] = useState(null);

  // ─────────────────────────────────────────────────────────────────────────────
  // 4. SUBSCRIPTION PLANS STATE & CRUD MODAL
  // ─────────────────────────────────────────────────────────────────────────────
  const [plans, setPlans] = useState([]);
  const [plansLoading, setPlansLoading] = useState(false);
  const [planModalOpen, setPlanModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [planForm, setPlanForm] = useState({
    name: '',
    duration: '',
    price: '',
    featuresText: '',
    isPopular: false,
    isActive: true,
  });
  const [planSubmitting, setPlanSubmitting] = useState(false);

  // ─────────────────────────────────────────────────────────────────────────────
  // 5. TRAINER OWN ACCREDITATIONS & AWARDS STATE
  // ─────────────────────────────────────────────────────────────────────────────
  const [certs, setCerts] = useState([]);
  const [certsLoading, setCertsLoading] = useState(false);
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState(null);
  const [certForm, setCertForm] = useState({
    title: '',
    issuingBody: '',
    year: new Date().getFullYear(),
    category: 'Award',
    description: '',
  });
  const [certImageFile, setCertImageFile] = useState(null);
  const [certImagePreview, setCertImagePreview] = useState(null);
  const [certSubmitting, setCertSubmitting] = useState(false);

  // ─────────────────────────────────────────────────────────────────────────────
  // 6. PLATFORM SETTINGS STATE
  // ─────────────────────────────────────────────────────────────────────────────
  const [settings, setSettings] = useState({
    gymFee: 2000,
    monthlyFee: 3000,
    description: '',
    address: 'PeakForge Strength & Conditioning Academy, Main Jahangira Road, Near Educator School Panjpir, Swabi',
    email: 'admin@peakforge.com',
    phone: '+92 313 9000000',
    whatsapp: '+92 313 9000000',
    facebookUrl: 'https://www.facebook.com/share/1NUvECVRiR/',
    instagramUrl: '',
    youtubeUrl: '',
    twitterUrl: '',
    tiktokUrl: '',
    linkedinUrl: '',
  });
  const [settingsLoading, setSettingsLoading] = useState(false);
  const [settingsSubmitting, setSettingsSubmitting] = useState(false);

  // ─────────────────────────────────────────────────────────────────────────────
  // 7. CONTACT INQUIRIES STATE
  // ─────────────────────────────────────────────────────────────────────────────
  const [inquiries, setInquiries] = useState([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);
  const [inquirySearch, setInquirySearch] = useState('');
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState('All');

  // Check auth and load info
  useEffect(() => {
    const rawInfo = localStorage.getItem('gymAdminInfo');
    if (rawInfo) {
      try {
        setAdminInfo(JSON.parse(rawInfo));
      } catch (e) {
        setAdminInfo({ name: 'Coach / Admin' });
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('gymAdminToken');
    localStorage.removeItem('gymAdminInfo');
    navigate('/admin/login', { replace: true });
  };

  // ─────────────────────────────────────────────────────────────────────────────
  // FETCH HANDLERS
  // ─────────────────────────────────────────────────────────────────────────────
  const fetchRegistrations = async () => {
    try {
      setRegLoading(true);
      const res = await api.get('/register');
      setRegistrations(res.data);
    } catch (err) {
      console.error(err);
      showToast('Failed to fetch registrations', 'error');
    } finally {
      setRegLoading(false);
    }
  };

  const selectTrainerForForm = (t = null) => {
    setTrainerImageFile(null);
    if (t) {
      setTrainer(t);
      setTrainerForm({
        name: t.name || '',
        title: t.title || 'Founder & Head Performance Coach',
        tagline: t.tagline || '',
        specialty: t.specialty || '',
        experience: t.experience || '',
        bio: t.bio || '',
        phone: t.phone || '',
        whatsapp: t.whatsapp || t.phone || '',
        instagramUrl: t.instagramUrl || '',
        isActive: t.isActive !== undefined ? t.isActive : true,
        certificationsText: (t.certifications || []).map(c => `${c.name || ''} | ${c.issuingBody || ''} | ${c.year || ''}`).join('\n'),
        educationText: (t.education || []).map(e => `${e.degree || ''} | ${e.institution || ''} | ${e.year || ''}`).join('\n'),
        achievementsText: (t.achievements || []).join('\n'),
      });
      setTrainerCerts(
        (t.certifications || []).map((c) => ({
          name: c.name || '',
          issuingBody: c.issuingBody || '',
          year: c.year || new Date().getFullYear(),
          imageUrl: c.imageUrl || null,
          newFile: null,
          previewUrl: resolveAssetUrl(c.imageUrl),
        }))
      );
      setTrainerImagePreview(resolveAssetUrl(t.imageUrl));
    } else {
      setTrainer(null);
      setTrainerForm({
        name: '',
        title: 'Strength & Conditioning Lecturer',
        tagline: '',
        specialty: '',
        experience: '',
        bio: '',
        phone: '',
        whatsapp: '',
        instagramUrl: '',
        isActive: true,
        certificationsText: '',
        educationText: '',
        achievementsText: '',
      });
      setTrainerCerts([]);
      setTrainerImagePreview(null);
    }
  };

  const fetchTrainer = async () => {
    try {
      setTrainerLoading(true);
      const res = await api.get('/trainers/all');
      if (Array.isArray(res.data)) {
        setTrainersList(res.data);
        if (res.data.length > 0) {
          selectTrainerForForm(res.data[0]);
        }
      }
    } catch (err) {
      console.error(err);
      showToast('Failed to fetch trainer profiles', 'error');
    } finally {
      setTrainerLoading(false);
    }
  };

  const fetchIssuedCerts = async () => {
    try {
      setIssuedLoading(true);
      const [certsRes, coursesRes, regsRes] = await Promise.all([
        api.get('/issued-certs'),
        api.get('/courses').catch(() => ({ data: [] })),
        api.get('/register').catch(() => ({ data: [] })),
      ]);
      setIssuedCerts(certsRes.data);
      setAvailableCourses(coursesRes.data || []);
      if (Array.isArray(regsRes.data)) {
        setRegistrations(regsRes.data);
      }
    } catch (err) {
      console.error(err);
      showToast('Failed to fetch issued certifications', 'error');
    } finally {
      setIssuedLoading(false);
    }
  };

  const fetchPlans = async () => {
    try {
      setPlansLoading(true);
      const res = await api.get('/plans/all');
      setPlans(res.data);
    } catch (err) {
      console.error(err);
      showToast('Failed to fetch plans', 'error');
    } finally {
      setPlansLoading(false);
    }
  };

  const fetchCerts = async () => {
    try {
      setCertsLoading(true);
      const res = await api.get('/certs');
      setCerts(res.data);
    } catch (err) {
      console.error(err);
      showToast('Failed to fetch certificates', 'error');
    } finally {
      setCertsLoading(false);
    }
  };

  const fetchSettings = async () => {
    try {
      setSettingsLoading(true);
      const res = await api.get('/settings');
      if (res.data) {
        setSettings((prev) => ({ ...prev, ...res.data }));
      }
    } catch (err) {
      console.error(err);
      showToast('Failed to load settings', 'error');
    } finally {
      setSettingsLoading(false);
    }
  };

  const fetchInquiries = async () => {
    try {
      setInquiriesLoading(true);
      const res = await api.get('/inquiries');
      setInquiries(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      showToast('Failed to load contact inquiries', 'error');
    } finally {
      setInquiriesLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'registrations') fetchRegistrations();
    if (activeTab === 'trainer') fetchTrainer();
    if (activeTab === 'issued-certs') fetchIssuedCerts();
    if (activeTab === 'plans') fetchPlans();
    if (activeTab === 'certs') fetchCerts();
    if (activeTab === 'inquiries') fetchInquiries();
    if (activeTab === 'settings') fetchSettings();
  }, [activeTab]);

  useEffect(() => {
    fetchInquiries();
  }, []);

  // ─────────────────────────────────────────────────────────────────────────────
  // 1. REGISTRATIONS ACTIONS
  // ─────────────────────────────────────────────────────────────────────────────
  const handleUpdatePaymentStatus = async (id, paymentStatus) => {
    try {
      setActionLoadingId(id);
      const res = await api.patch(`/register/${id}/status`, { paymentStatus });
      setRegistrations((prev) =>
        prev.map((reg) => (reg._id === id ? { ...reg, paymentStatus: res.data.paymentStatus } : reg))
      );
      showToast(`Payment status updated to "${paymentStatus}"`);
    } catch (err) {
      console.error(err);
      showToast('Could not update payment status', 'error');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleUpdateSubscriptionStatus = async (id, subscriptionStatus) => {
    try {
      setActionLoadingId(id);
      const res = await api.patch(`/register/${id}/status`, { subscriptionStatus });
      setRegistrations((prev) =>
        prev.map((reg) => (reg._id === id ? { ...reg, subscriptionStatus: res.data.subscriptionStatus } : reg))
      );
      showToast(`Subscription status updated to "${subscriptionStatus}"`);
    } catch (err) {
      console.error(err);
      showToast('Could not update subscription status', 'error');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleDeleteRegistration = (id) => {
    const reg = registrations.find((r) => r._id === id);
    setDeleteConfirm({
      type: 'registration',
      id,
      title: 'Delete Registration Record?',
      message: 'Are you sure you want to permanently remove this student/member registration record? This action cannot be undone.',
      itemName: reg ? `${reg.fullName}${reg.courseName ? ` — ${reg.courseName}` : reg.eventName ? ` — ${reg.eventName}` : ''}` : '',
    });
  };

  const filteredRegistrations = registrations.filter((reg) => {
    const matchesSearch =
      reg.fullName?.toLowerCase().includes(regSearch.toLowerCase()) ||
      reg.email?.toLowerCase().includes(regSearch.toLowerCase()) ||
      reg.phone?.toLowerCase().includes(regSearch.toLowerCase()) ||
      reg.planName?.toLowerCase().includes(regSearch.toLowerCase()) ||
      reg.courseName?.toLowerCase().includes(regSearch.toLowerCase()) ||
      reg.eventName?.toLowerCase().includes(regSearch.toLowerCase()) ||
      reg.registrationType?.toLowerCase().includes(regSearch.toLowerCase());

    const matchesStatus =
      regStatusFilter === 'All' ? true : reg.paymentStatus === regStatusFilter;

    return matchesSearch && matchesStatus;
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 2. TRAINER PROFILE ACTION
  // ─────────────────────────────────────────────────────────────────────────────
  const handleTrainerImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setTrainerImageFile(file);
      setTrainerImagePreview(URL.createObjectURL(file));
    }
  };

  const handleAddTrainerCert = () => {
    setTrainerCerts((prev) => [
      ...prev,
      {
        name: '',
        issuingBody: '',
        year: new Date().getFullYear(),
        imageUrl: null,
        newFile: null,
        previewUrl: null,
      },
    ]);
  };

  const handleTrainerCertChange = (idx, field, value) => {
    setTrainerCerts((prev) =>
      prev.map((c, i) => (i === idx ? { ...c, [field]: value } : c))
    );
  };

  const handleTrainerCertImage = (idx, e) => {
    const file = e.target.files[0];
    if (!file) return;
    setTrainerCerts((prev) =>
      prev.map((c, i) =>
        i === idx
          ? { ...c, newFile: file, previewUrl: URL.createObjectURL(file) }
          : c
      )
    );
  };

  const handleRemoveTrainerCertImage = (idx) => {
    setTrainerCerts((prev) =>
      prev.map((c, i) =>
        i === idx ? { ...c, imageUrl: null, newFile: null, previewUrl: null } : c
      )
    );
  };

  const handleRemoveTrainerCert = (idx) => {
    setTrainerCerts((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSaveTrainerProfile = async (e) => {
    e.preventDefault();
    try {
      setTrainerSubmitting(true);

      const data = new FormData();

      // Build structured certifications and attach any new certificate scan files
      let fileIdx = 0;
      const parsedCerts = trainerCerts
        .filter((c) => c.name && c.name.trim())
        .map((c) => {
          const entry = {
            name: c.name.trim(),
            issuingBody: (c.issuingBody || 'Accredited Authority').trim(),
            year: Number(c.year) || new Date().getFullYear(),
            imageUrl: c.imageUrl || null,
          };
          if (c.newFile) {
            data.append('certImages', c.newFile);
            entry.newFileIndex = fileIdx++;
          }
          return entry;
        });

      // Parse education lines: "Degree | Institution | Year"
      const parsedEducation = trainerForm.educationText
        .split('\n')
        .map(line => line.trim())
        .filter(Boolean)
        .map(line => {
          const parts = line.split('|').map(p => p.trim());
          return {
            degree: parts[0] || line,
            institution: parts[1] || '',
            year: Number(parts[2]) || new Date().getFullYear(),
          };
        });

      // Parse achievements
      const parsedAchievements = trainerForm.achievementsText
        .split('\n')
        .map(line => line.trim())
        .filter(Boolean);

      data.append('name', trainerForm.name);
      data.append('title', trainerForm.title);
      data.append('tagline', trainerForm.tagline);
      data.append('specialty', trainerForm.specialty);
      data.append('experience', trainerForm.experience);
      data.append('bio', trainerForm.bio);
      data.append('phone', trainerForm.phone);
      data.append('whatsapp', trainerForm.whatsapp);
      data.append('instagramUrl', trainerForm.instagramUrl);
      data.append('isActive', trainerForm.isActive);
      data.append('certifications', JSON.stringify(parsedCerts));
      data.append('education', JSON.stringify(parsedEducation));
      data.append('achievements', JSON.stringify(parsedAchievements));

      if (trainerImageFile) {
        data.append('image', trainerImageFile);
      }

      if (trainer && trainer._id) {
        const res = await api.put(`/trainers/${trainer._id}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setTrainer(res.data);
        setTrainersList((prev) => prev.map((item) => (item._id === res.data._id ? res.data : item)));
        showToast('Faculty profile and credentials updated successfully!');
      } else {
        const res = await api.post('/trainers', data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setTrainer(res.data);
        setTrainersList((prev) => [...prev, res.data]);
        showToast('New faculty profile created successfully!');
      }
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || 'Failed to save trainer profile', 'error');
    } finally {
      setTrainerSubmitting(false);
    }
  };

  const handleDeleteTrainer = (id) => {
    if (!id) return;
    const member = trainersList.find((t) => t._id === id);
    setDeleteConfirm({
      type: 'trainer',
      id,
      title: 'Delete Faculty Profile?',
      message: 'This will permanently delete the trainer profile, photo, and uploaded credentials from the public team section.',
      itemName: member?.name || 'Faculty Profile',
    });
  };

  // ─────────────────────────────────────────────────────────────────────────────
  // 3. ISSUED CREDENTIALS CRUD ACTIONS
  // ─────────────────────────────────────────────────────────────────────────────
  const openIssuedModal = (cert = null) => {
    setShowMemberSuggestions(false);
    setAutoFilledMemberId(null);
    if (cert) {
      setEditingIssued(cert);
      setIssuedForm({
        clientName: cert.clientName,
        clientEmail: cert.clientEmail || '',
        clientPhone: cert.clientPhone || '',
        certificateTitle: cert.certificateTitle,
        courseCode: cert.courseCode || '',
        courseDuration: cert.courseDuration || '',
        description: cert.description || '',
        issueDate: cert.issueDate ? new Date(cert.issueDate).toISOString().split('T')[0] : '',
        expiryDate: cert.expiryDate ? new Date(cert.expiryDate).toISOString().split('T')[0] : '',
        category: cert.category || 'Course Certification',
        status: cert.status || 'Active',
      });
      setIssuedImagePreview(resolveAssetUrl(cert.imageUrl));
    } else {
      setEditingIssued(null);
      setIssuedForm({
        clientName: '',
        clientEmail: '',
        clientPhone: '',
        certificateTitle: '',
        courseCode: '',
        courseDuration: '',
        description: '',
        issueDate: new Date().toISOString().split('T')[0],
        expiryDate: '',
        category: 'Course Certification',
        status: 'Active',
      });
      setIssuedImagePreview(null);
    }
    setIssuedImageFile(null);
    setIssuedModalOpen(true);
  };

  const memberQuery = (issuedForm.clientName || '').trim().toLowerCase();
  const filteredMemberSuggestions = registrations
    .filter((reg) => {
      if (!memberQuery) return true;
      return (
        reg.fullName?.toLowerCase().includes(memberQuery) ||
        reg.email?.toLowerCase().includes(memberQuery) ||
        reg.phone?.toLowerCase().includes(memberQuery)
      );
    })
    .slice(0, 8);

  const handleSelectRegisteredMember = (reg) => {
    const isCourse = reg.registrationType === 'Course Enrollment' || reg.courseId || reg.courseName;
    const isEvent = !isCourse && (reg.registrationType === 'Event Booking' || reg.eventId || reg.eventName);

    let nextTitle = '';
    let nextCode = '';
    let nextDuration = '';
    let nextDesc = '';
    let nextCategory = 'Course Certification';

    if (isCourse) {
      const courseObj =
        (reg.courseId && typeof reg.courseId === 'object' ? reg.courseId : null) ||
        availableCourses.find(
          (c) =>
            c._id === reg.courseId ||
            c.title?.toLowerCase() === (reg.courseName || '').toLowerCase() ||
            (reg.courseName || '').toLowerCase().includes((c.title || '').toLowerCase())
        );

      nextTitle = courseObj?.certificationIssued || courseObj?.title || reg.courseName || 'Strength & Conditioning Course Certification';
      nextCode = courseObj?.code || '';
      nextDuration = courseObj?.duration || '';
      nextDesc =
        courseObj?.description ||
        `Successfully completed the accredited ${courseObj?.title || reg.courseName || 'Strength & Conditioning'} program at PeakForge Strength & Conditioning Academy.${reg.notes ? ` Remarks: ${reg.notes}` : ''}`;
      nextCategory = 'Course Certification';
    } else if (isEvent) {
      const evObj = reg.eventId && typeof reg.eventId === 'object' ? reg.eventId : null;
      nextTitle = evObj?.title || reg.eventName || 'PeakForge Practical Clinic & Workshop';
      nextCode = evObj?.eventType ? evObj.eventType.toUpperCase() : 'WORKSHOP';
      nextDuration = evObj?.date ? `${evObj.date}${evObj.city ? ` • ${evObj.city}` : ''}` : '';
      nextDesc = `Successfully participated in and completed practical instruction for ${evObj?.title || reg.eventName || 'the PeakForge S&C Clinic'}.`;
      nextCategory = 'Completion';
    } else {
      const planLabel = reg.planName && reg.planName !== 'None (Base Only)' ? reg.planName : 'Athletic Strength & Conditioning';
      nextTitle = `${planLabel} Program Completion`;
      nextCode = 'MEM-PROG';
      nextDuration = `${reg.months || 1} Month${(reg.months || 1) > 1 ? 's' : ''}`;
      nextDesc = `Successfully completed ${reg.months || 1} month${(reg.months || 1) > 1 ? 's' : ''} of structured strength and conditioning training at PeakForge Academy.${reg.notes ? ` Focus: ${reg.notes}` : ''}`;
      nextCategory = 'Fitness Level';
    }

    setIssuedForm((prev) => ({
      ...prev,
      clientName: reg.fullName || prev.clientName,
      clientEmail: reg.email || '',
      clientPhone: reg.phone || '',
      certificateTitle: nextTitle || prev.certificateTitle,
      courseCode: nextCode,
      courseDuration: nextDuration,
      description: nextDesc || prev.description,
      category: nextCategory,
    }));
    setAutoFilledMemberId(reg._id);
    setShowMemberSuggestions(false);
    showToast(`Auto-filled details for registered member "${reg.fullName}"`);
  };

  const handleIssuedImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setIssuedImageFile(file);
      setIssuedImagePreview(URL.createObjectURL(file));
    }
  };

  const handleIssuedSubmit = async (e) => {
    e.preventDefault();
    try {
      setIssuedSubmitting(true);
      const data = new FormData();
      data.append('clientName', issuedForm.clientName);
      data.append('clientEmail', issuedForm.clientEmail);
      data.append('clientPhone', issuedForm.clientPhone);
      data.append('certificateTitle', issuedForm.certificateTitle);
      data.append('courseCode', issuedForm.courseCode || '');
      data.append('courseDuration', issuedForm.courseDuration || '');
      data.append('description', issuedForm.description);
      data.append('issueDate', issuedForm.issueDate);
      if (issuedForm.expiryDate) {
        data.append('expiryDate', issuedForm.expiryDate);
      }
      data.append('category', issuedForm.category);
      data.append('status', issuedForm.status);

      if (issuedImageFile) {
        data.append('image', issuedImageFile);
      }

      if (editingIssued) {
        const res = await api.put(`/issued-certs/${editingIssued._id}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setIssuedCerts((prev) => prev.map((c) => (c._id === editingIssued._id ? res.data : c)));
        showToast('Issued certification updated');
      } else {
        const res = await api.post('/issued-certs', data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setIssuedCerts((prev) => [res.data, ...prev]);
        showToast(`Certification issued! Key: ${res.data.verificationKey}`);
      }
      setIssuedModalOpen(false);
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || 'Failed to issue certificate', 'error');
    } finally {
      setIssuedSubmitting(false);
    }
  };

  const handleDeleteIssued = (id) => {
    const cert = issuedCerts.find((c) => c._id === id);
    setDeleteConfirm({
      type: 'issued',
      id,
      title: 'Delete Issued Certificate?',
      message: 'Removing this record will invalidate its verification code and QR lookup on the public portal.',
      itemName: cert ? `${cert.clientName} (${cert.verificationKey})` : '',
    });
  };

  const handleCopyKey = (key) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const filteredIssuedCerts = issuedCerts.filter((c) => {
    const matchesSearch =
      c.clientName?.toLowerCase().includes(issuedSearch.toLowerCase()) ||
      c.certificateTitle?.toLowerCase().includes(issuedSearch.toLowerCase()) ||
      c.verificationKey?.toLowerCase().includes(issuedSearch.toLowerCase());

    const matchesCategory =
      issuedCategoryFilter === 'All' ? true : c.category === issuedCategoryFilter;

    return matchesSearch && matchesCategory;
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // 4. PLANS CRUD ACTIONS
  // ─────────────────────────────────────────────────────────────────────────────
  const openPlanModal = (plan = null) => {
    if (plan) {
      setEditingPlan(plan);
      setPlanForm({
        name: plan.name,
        duration: plan.duration,
        price: plan.price,
        featuresText: (plan.features || []).join('\n'),
        isPopular: !!plan.isPopular,
        isActive: plan.isActive !== undefined ? plan.isActive : true,
      });
    } else {
      setEditingPlan(null);
      setPlanForm({
        name: '',
        duration: '1 Month',
        price: '',
        featuresText: '',
        isPopular: false,
        isActive: true,
      });
    }
    setPlanModalOpen(true);
  };

  const handlePlanSubmit = async (e) => {
    e.preventDefault();
    try {
      setPlanSubmitting(true);
      const features = planForm.featuresText
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean);

      const payload = {
        name: planForm.name,
        duration: planForm.duration,
        price: Number(planForm.price),
        features,
        isPopular: planForm.isPopular,
        isActive: planForm.isActive,
      };

      if (editingPlan) {
        const res = await api.put(`/plans/${editingPlan._id}`, payload);
        setPlans((prev) => prev.map((p) => (p._id === editingPlan._id ? res.data : p)));
        showToast('Subscription plan updated');
      } else {
        const res = await api.post('/plans', payload);
        setPlans((prev) => [...prev, res.data]);
        showToast('New subscription plan created');
      }
      setPlanModalOpen(false);
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || 'Failed to save plan', 'error');
    } finally {
      setPlanSubmitting(false);
    }
  };

  const handleDeletePlan = (id) => {
    const plan = plans.find((p) => p._id === id);
    setDeleteConfirm({
      type: 'plan',
      id,
      title: 'Delete Subscription Plan?',
      message: 'Are you sure you want to permanently remove this facility membership plan?',
      itemName: plan ? `${plan.name} (${plan.duration})` : '',
    });
  };

  // ─────────────────────────────────────────────────────────────────────────────
  // 5. TRAINER OWN CERTIFICATES & AWARDS CRUD ACTIONS
  // ─────────────────────────────────────────────────────────────────────────────
  const openCertModal = (cert = null) => {
    if (cert) {
      setEditingCert(cert);
      setCertForm({
        title: cert.title,
        issuingBody: cert.issuingBody,
        year: cert.year || new Date().getFullYear(),
        category: cert.category || 'Award',
        description: cert.description || '',
      });
      setCertImagePreview(resolveAssetUrl(cert.imageUrl));
    } else {
      setEditingCert(null);
      setCertForm({
        title: '',
        issuingBody: '',
        year: new Date().getFullYear(),
        category: 'Award',
        description: '',
      });
      setCertImagePreview(null);
    }
    setCertImageFile(null);
    setCertModalOpen(true);
  };

  const handleCertImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCertImageFile(file);
      setCertImagePreview(URL.createObjectURL(file));
    }
  };

  const handleCertSubmit = async (e) => {
    e.preventDefault();
    try {
      setCertSubmitting(true);
      const data = new FormData();
      data.append('title', certForm.title);
      data.append('issuingBody', certForm.issuingBody);
      data.append('year', certForm.year);
      data.append('category', certForm.category);
      data.append('description', certForm.description);
      if (certImageFile) {
        data.append('image', certImageFile);
      }

      if (editingCert) {
        const res = await api.put(`/certs/${editingCert._id}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setCerts((prev) => prev.map((c) => (c._id === editingCert._id ? res.data : c)));
        showToast('Certificate record updated');
      } else {
        const res = await api.post('/certs', data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setCerts((prev) => [res.data, ...prev]);
        showToast('New certificate uploaded');
      }
      setCertModalOpen(false);
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || 'Failed to save certificate', 'error');
    } finally {
      setCertSubmitting(false);
    }
  };

  const handleDeleteCert = (id) => {
    const cert = certs.find((c) => c._id === id);
    setDeleteConfirm({
      type: 'cert',
      id,
      title: 'Delete Accreditation Document?',
      message: 'Are you sure you want to permanently delete this accreditation record and its uploaded scan?',
      itemName: cert?.title || '',
    });
  };

  // ─────────────────────────────────────────────────────────────────────────────
  // 6. SETTINGS & INQUIRIES HANDLERS
  // ─────────────────────────────────────────────────────────────────────────────
  const handleUpdateInquiryStatus = async (id, status) => {
    try {
      setActionLoadingId(id);
      const res = await api.patch(`/inquiries/${id}/status`, { status });
      setInquiries((prev) => prev.map((inq) => (inq._id === id ? res.data : inq)));
      showToast(`Inquiry marked as ${status}`);
    } catch (err) {
      console.error(err);
      showToast('Failed to update inquiry status', 'error');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleDeleteInquiry = (id) => {
    const inq = inquiries.find((item) => item._id === id);
    setDeleteConfirm({
      type: 'inquiry',
      id,
      title: 'Delete Inquiry Message?',
      message: 'Are you sure you want to permanently remove this contact inquiry?',
      itemName: inq?.name ? `${inq.name} (${inq.category})` : '',
    });
  };

  const filteredInquiries = inquiries.filter((inq) => {
    const q = inquirySearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      inq.name?.toLowerCase().includes(q) ||
      inq.contact?.toLowerCase().includes(q) ||
      inq.category?.toLowerCase().includes(q) ||
      inq.message?.toLowerCase().includes(q);
    const matchesStatus = inquiryStatusFilter === 'All' || inq.status === inquiryStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const unreadInquiriesCount = inquiries.filter((inq) => inq.status === 'Unread').length;

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      setSettingsSubmitting(true);
      const res = await api.put('/settings', {
        gymFee: Number(settings.gymFee),
        monthlyFee: Number(settings.monthlyFee),
        description: settings.description,
        address: settings.address,
        email: settings.email,
        phone: settings.phone,
        whatsapp: settings.whatsapp,
        facebookUrl: settings.facebookUrl,
        instagramUrl: settings.instagramUrl,
        youtubeUrl: settings.youtubeUrl,
        twitterUrl: settings.twitterUrl,
        tiktokUrl: settings.tiktokUrl,
        linkedinUrl: settings.linkedinUrl,
      });
      if (res.data.settings) {
        setSettings((prev) => ({ ...prev, ...res.data.settings }));
      }
      showToast('Platform settings updated successfully!');
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || 'Failed to update settings', 'error');
    } finally {
      setSettingsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0E0E0E] text-white flex flex-col font-body">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 text-sm font-semibold animate-in slide-in-from-bottom duration-200 border ${
            toast.type === 'error'
              ? 'bg-red-950 border-red-500/50 text-red-200'
              : 'bg-emerald-950 border-emerald-500/50 text-emerald-200'
          }`}
        >
          {toast.type === 'error' ? <AlertCircle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Top Header Bar */}
      <header className="bg-[#161616] border-b border-white/10 px-3 sm:px-6 lg:px-8 py-3 sticky top-0 z-40 no-print">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/peakforge-logo.jpg"
              alt="PeakForge Logo"
              className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full object-cover border border-[#D4AF37]/60 shadow-md"
            />
            <div className="flex items-center flex-wrap gap-2 min-w-0">
              <span className="font-display text-base sm:text-lg font-bold tracking-wider text-white whitespace-nowrap">
                PEAK<span className="text-[#E8472A]">FORGE</span> ACADEMY
              </span>
              <span className="hidden md:inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-white/10 text-[#D4AF37] whitespace-nowrap">
                Control Center
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
            <Link
              to="/verify"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-0 sm:py-0 rounded-lg sm:rounded-none bg-white/5 sm:bg-transparent border border-white/10 sm:border-0 text-[11px] sm:text-xs text-gray-300 sm:text-gray-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
              title="Verify Certificate"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#E8472A] shrink-0" />
              <span className="hidden sm:inline">Verify Tool</span>
              <span className="sm:hidden">Verify</span>
            </Link>

            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-0 sm:py-0 rounded-lg sm:rounded-none bg-white/5 sm:bg-transparent border border-white/10 sm:border-0 text-[11px] sm:text-xs text-gray-300 sm:text-gray-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
              title="View Website"
            >
              <span className="hidden sm:inline">View Website</span>
              <span className="sm:hidden">Site</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </Link>

            <div className="text-right hidden lg:block">
              <p className="text-xs font-semibold text-white whitespace-nowrap">{adminInfo?.name || 'PeakForge Admin'}</p>
              <p className="text-[11px] text-gray-400 whitespace-nowrap">{adminInfo?.email || 'admin@peakforge.com'}</p>
            </div>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-8 w-full flex-1 no-print">
        {/* Navigation Tabs */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 border-b border-white/10 pb-4 mb-6 sm:mb-8">
          {/* Tab 1: Admissions & Registrations */}
          <button
            onClick={() => setActiveTab('registrations')}
            className={`flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-display text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer min-w-0 ${
              activeTab === 'registrations'
                ? 'bg-[#E8472A] text-white shadow-lg shadow-[#E8472A]/30'
                : 'bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#222222]'
            }`}
          >
            <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="truncate">Enrollments</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-black/40 shrink-0">
              {registrations.length}
            </span>
          </button>

          {/* Tab 2: Courses CRUD */}
          <button
            onClick={() => setActiveTab('courses')}
            className={`flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-display text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer min-w-0 ${
              activeTab === 'courses'
                ? 'bg-[#E8472A] text-white shadow-lg shadow-[#E8472A]/30'
                : 'bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#222222]'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="truncate">Courses</span>
          </button>

          {/* Tab 3: Events CRUD */}
          <button
            onClick={() => setActiveTab('events')}
            className={`flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-display text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer min-w-0 ${
              activeTab === 'events'
                ? 'bg-[#E8472A] text-white shadow-lg shadow-[#E8472A]/30'
                : 'bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#222222]'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="truncate">Workshops & Clinics</span>
          </button>

          {/* Tab 4: Credential Verification & Issuance */}
          <button
            onClick={() => setActiveTab('issued-certs')}
            className={`flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-display text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer min-w-0 ${
              activeTab === 'issued-certs'
                ? 'bg-[#E8472A] text-white shadow-lg shadow-[#E8472A]/30'
                : 'bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#222222]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="truncate">Credentials</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-black/40 shrink-0">
              {issuedCerts.length}
            </span>
          </button>

          {/* Tab 5: Trainer Profile Management */}
          <button
            onClick={() => setActiveTab('trainer')}
            className={`flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-display text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer min-w-0 ${
              activeTab === 'trainer'
                ? 'bg-[#E8472A] text-white shadow-lg shadow-[#E8472A]/30'
                : 'bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#222222]'
            }`}
          >
            <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="truncate">Faculty Profile</span>
          </button>

          {/* Tab 6: Subscription Plans */}
          <button
            onClick={() => setActiveTab('plans')}
            className={`flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-display text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer min-w-0 ${
              activeTab === 'plans'
                ? 'bg-[#E8472A] text-white shadow-lg shadow-[#E8472A]/30'
                : 'bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#222222]'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="truncate">Memberships ({plans.length})</span>
          </button>

          {/* Tab 7: Trainer's Own Certifications */}
          <button
            onClick={() => setActiveTab('certs')}
            className={`flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-display text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer min-w-0 ${
              activeTab === 'certs'
                ? 'bg-[#E8472A] text-white shadow-lg shadow-[#E8472A]/30'
                : 'bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#222222]'
            }`}
          >
            <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="truncate">Accreditations ({certs.length})</span>
          </button>

          {/* Tab 8: Contact Inquiries */}
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-display text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer min-w-0 ${
              activeTab === 'inquiries'
                ? 'bg-[#E8472A] text-white shadow-lg shadow-[#E8472A]/30'
                : 'bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#222222]'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="truncate">Inquiries</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-black/40 shrink-0">
              {unreadInquiriesCount > 0 ? unreadInquiriesCount : inquiries.length}
            </span>
          </button>

          {/* Tab 9: Settings */}
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-display text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer min-w-0 ${
              activeTab === 'settings'
                ? 'bg-[#E8472A] text-white shadow-lg shadow-[#E8472A]/30'
                : 'bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#222222]'
            }`}
          >
            <Settings className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="truncate">Settings</span>
          </button>
        </div>

        {/* ─────────────────────────────────────────────────────────────────── */}
        {/* TAB 1: CLIENT REGISTRATIONS & SUBSCRIPTIONS */}
        {/* ─────────────────────────────────────────────────────────────────── */}
        {activeTab === 'registrations' && (
          <div className="space-y-6">
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="bg-[#1A1A1A] border border-white/5 rounded-2xl p-3.5 sm:p-5">
                <span className="text-[10px] sm:text-xs uppercase font-semibold text-gray-400 tracking-wider block leading-snug">
                  Total Enrolled Clients
                </span>
                <p className="font-display text-2xl sm:text-3xl font-bold text-white mt-1.5">{registrations.length}</p>
              </div>

              <div className="bg-[#1A1A1A] border border-emerald-500/20 rounded-2xl p-3.5 sm:p-5">
                <span className="text-[10px] sm:text-xs uppercase font-semibold text-emerald-400 tracking-wider flex items-center gap-1.5 leading-snug">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Active Subscriptions</span>
                </span>
                <p className="font-display text-2xl sm:text-3xl font-bold text-emerald-400 mt-1.5">
                  {registrations.filter(r => r.subscriptionStatus === 'Active').length}
                </p>
              </div>

              <div className="bg-[#1A1A1A] border border-amber-500/20 rounded-2xl p-3.5 sm:p-5">
                <span className="text-[10px] sm:text-xs uppercase font-semibold text-amber-400 tracking-wider flex items-center gap-1.5 leading-snug">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>Pending Payment</span>
                </span>
                <p className="font-display text-2xl sm:text-3xl font-bold text-amber-300 mt-1.5">
                  {registrations.filter(r => r.paymentStatus === 'Pending (Pay at Counter)').length}
                </p>
              </div>

              <div className="bg-[#1A1A1A] border border-white/5 rounded-2xl p-3.5 sm:p-5">
                <span className="text-[10px] sm:text-xs uppercase font-semibold text-gray-400 tracking-wider flex items-center gap-1.5 leading-snug">
                  <DollarSign className="w-3.5 h-3.5 text-[#E8472A] shrink-0" />
                  <span>Paid / Approved</span>
                </span>
                <p className="font-display text-2xl sm:text-3xl font-bold text-white mt-1.5">
                  {registrations.filter(r => r.paymentStatus === 'Paid / Approved').length}
                </p>
              </div>
            </div>

            {/* Search & Filter Bar */}
            <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search client, email, phone, plan..."
                  value={regSearch}
                  onChange={(e) => setRegSearch(e.target.value)}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                />
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                <Filter className="w-4 h-4 text-gray-400" />
                <span className="text-xs text-gray-400 font-medium">Payment:</span>
                <select
                  value={regStatusFilter}
                  onChange={(e) => setRegStatusFilter(e.target.value)}
                  className="bg-[#111111] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E8472A]"
                >
                  <option value="All">All Registrations</option>
                  <option value="Pending (Pay at Counter)">Pending (Pay at Counter)</option>
                  <option value="Paid / Approved">Paid / Approved</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            {/* Table / Mobile Cards */}
            <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
              {/* Mobile Stacked Cards */}
              <div className="md:hidden divide-y divide-white/10">
                {regLoading && (
                  <div className="py-12 text-center text-gray-400">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-[#E8472A]" />
                    <span className="text-xs">Loading client subscriptions...</span>
                  </div>
                )}

                {!regLoading && filteredRegistrations.length === 0 && (
                  <div className="py-12 px-4 text-center text-xs text-gray-400">
                    No client records found matching your criteria.
                  </div>
                )}

                {!regLoading &&
                  filteredRegistrations.map((reg) => {
                    const isPending = reg.paymentStatus === 'Pending (Pay at Counter)';
                    const isPaid = reg.paymentStatus === 'Paid / Approved';

                    return (
                      <div key={reg._id} className="p-4 space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h4 className="font-semibold text-sm text-white">{reg.fullName}</h4>
                            <p className="text-[11px] text-gray-400 mt-0.5">
                              {reg.age} yrs &bull; <span className="capitalize">{reg.gender}</span> &bull; {new Date(reg.startDate).toLocaleDateString()}
                            </p>
                          </div>
                          <span className="font-display text-sm font-extrabold text-[#E8472A] shrink-0">
                            PKR {reg.totalAmount?.toLocaleString()}
                          </span>
                        </div>

                        {reg.notes && (
                          <p className="text-[11px] text-gray-400 italic line-clamp-2">
                            Goal: {reg.notes}
                          </p>
                        )}

                        <div className="bg-black/25 rounded-xl p-3 border border-white/5 space-y-2 text-xs">
                          <div>
                            {reg.registrationType === 'Course Enrollment' ? (
                              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-purple-950/70 text-purple-300 border border-purple-500/30 mb-1">
                                Course Enrollment
                              </span>
                            ) : reg.registrationType === 'Event Booking' ? (
                              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-amber-950/70 text-amber-300 border border-amber-500/30 mb-1">
                                Event Booking
                              </span>
                            ) : (
                              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-[#E8472A]/20 text-[#E8472A] border border-[#E8472A]/30 mb-1">
                                Facility Membership
                              </span>
                            )}
                            <div className="font-semibold text-white">
                              {reg.registrationType === 'Course Enrollment'
                                ? reg.courseName || reg.courseId?.title || 'Academic Course'
                                : reg.registrationType === 'Event Booking'
                                ? reg.eventName || reg.eventId?.title || 'Clinic / Workshop'
                                : `${reg.planName || 'Base Membership'} (${reg.months || 1} mo${reg.months > 1 ? 's' : ''})`}
                            </div>
                          </div>

                          <div className="pt-1 space-y-1 text-[11px] text-gray-300 border-t border-white/5">
                            {reg.email && (
                              <div className="flex items-center gap-1.5 min-w-0">
                                <Mail className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                                <span className="truncate">{reg.email}</span>
                              </div>
                            )}
                            {reg.phone && (
                              <div className="flex items-center gap-1.5">
                                <Phone className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                                <span>{reg.phone}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <span className="text-[10px] uppercase text-gray-500 block mb-1">Payment</span>
                            <select
                              value={reg.paymentStatus}
                              disabled={actionLoadingId === reg._id}
                              onChange={(e) => handleUpdatePaymentStatus(reg._id, e.target.value)}
                              className={`w-full text-[11px] font-semibold rounded-lg px-2 py-1.5 border focus:outline-none transition-colors cursor-pointer ${
                                isPaid
                                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                                  : isPending
                                  ? 'bg-amber-950/60 border-amber-500/40 text-amber-300'
                                  : 'bg-red-950/60 border-red-500/40 text-red-300'
                              }`}
                            >
                              <option value="Pending (Pay at Counter)">Pending</option>
                              <option value="Paid / Approved">Paid / Approved</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </div>

                          <div>
                            <span className="text-[10px] uppercase text-gray-500 block mb-1">Subscription</span>
                            <select
                              value={reg.subscriptionStatus || 'Active'}
                              disabled={actionLoadingId === reg._id}
                              onChange={(e) => handleUpdateSubscriptionStatus(reg._id, e.target.value)}
                              className={`w-full text-[11px] font-semibold rounded-lg px-2 py-1.5 border focus:outline-none transition-colors cursor-pointer ${
                                reg.subscriptionStatus === 'Active'
                                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                                  : reg.subscriptionStatus === 'On Hold'
                                  ? 'bg-amber-950/60 border-amber-500/40 text-amber-300'
                                  : 'bg-zinc-800 border-zinc-700 text-gray-300'
                              }`}
                            >
                              <option value="Active">Active</option>
                              <option value="On Hold">On Hold</option>
                              <option value="Inactive">Inactive</option>
                            </select>
                          </div>
                        </div>

                        <div className="flex justify-end pt-1">
                          <button
                            type="button"
                            onClick={() => handleDeleteRegistration(reg._id)}
                            disabled={actionLoadingId === reg._id}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-colors cursor-pointer text-xs font-semibold"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#151515] text-[11px] uppercase tracking-wider font-semibold text-gray-400 border-b border-white/10">
                    <tr>
                      <th className="py-4 px-5">Client Name</th>
                      <th className="py-4 px-5">Contact Details</th>
                      <th className="py-4 px-5">Age / Gender</th>
                      <th className="py-4 px-5">Program / Enrollment</th>
                      <th className="py-4 px-5">Total Fee</th>
                      <th className="py-4 px-5">Start Date</th>
                      <th className="py-4 px-5">Payment Status</th>
                      <th className="py-4 px-5">Subscription Status</th>
                      <th className="py-4 px-5 text-right whitespace-nowrap">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {regLoading && (
                      <tr>
                        <td colSpan="9" className="py-12 text-center text-gray-400">
                          <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-[#E8472A]" />
                          <span>Loading client subscriptions...</span>
                        </td>
                      </tr>
                    )}

                    {!regLoading && filteredRegistrations.length === 0 && (
                      <tr>
                        <td colSpan="9" className="py-12 text-center text-gray-400">
                          No client records found matching your criteria.
                        </td>
                      </tr>
                    )}

                    {!regLoading &&
                      filteredRegistrations.map((reg) => {
                        const isPending = reg.paymentStatus === 'Pending (Pay at Counter)';
                        const isPaid = reg.paymentStatus === 'Paid / Approved';

                        return (
                          <tr key={reg._id} className="hover:bg-white/[0.02] transition-colors">
                            <td className="py-4 px-5 font-semibold text-white">
                              <div>{reg.fullName}</div>
                              {reg.notes && (
                                <p className="text-[11px] text-gray-400 font-normal italic mt-0.5 line-clamp-1" title={reg.notes}>
                                  Goal: {reg.notes}
                                </p>
                              )}
                            </td>

                            <td className="py-4 px-5 text-xs text-gray-300">
                              {reg.email && (
                                <div className="flex items-center gap-1.5 mb-1">
                                  <Mail className="w-3.5 h-3.5 text-gray-500" />
                                  <span>{reg.email}</span>
                                </div>
                              )}
                              {reg.phone && (
                                <div className="flex items-center gap-1.5">
                                  <Phone className="w-3.5 h-3.5 text-gray-500" />
                                  <span>{reg.phone}</span>
                                </div>
                              )}
                            </td>

                            <td className="py-4 px-5 text-xs text-gray-300">
                              <span>{reg.age} yrs</span> &bull; <span className="capitalize">{reg.gender}</span>
                            </td>

                            <td className="py-4 px-5 text-xs">
                              {reg.registrationType === 'Course Enrollment' ? (
                                <div>
                                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-purple-950/70 text-purple-300 border border-purple-500/30 mb-1">
                                    Course Enrollment
                                  </span>
                                  <div className="font-semibold text-white">
                                    {reg.courseName || reg.courseId?.title || 'Academic Course'}
                                  </div>
                                </div>
                              ) : reg.registrationType === 'Event Booking' ? (
                                <div>
                                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-amber-950/70 text-amber-300 border border-amber-500/30 mb-1">
                                    Event Booking
                                  </span>
                                  <div className="font-semibold text-white">
                                    {reg.eventName || reg.eventId?.title || 'Clinic / Workshop'}
                                  </div>
                                </div>
                              ) : (
                                <div>
                                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-[#E8472A]/20 text-[#E8472A] border border-[#E8472A]/30 mb-1">
                                    Facility Membership
                                  </span>
                                  <div className="font-semibold text-white">{reg.planName || 'Base Membership'}</div>
                                  <div className="text-gray-400 mt-0.5">
                                    {reg.months || 1} Month{reg.months > 1 ? 's' : ''} duration
                                  </div>
                                </div>
                              )}
                            </td>

                            <td className="py-4 px-5 font-display text-base font-extrabold text-[#E8472A]">
                              PKR {reg.totalAmount?.toLocaleString()}
                            </td>

                            <td className="py-4 px-5 text-xs text-gray-300">
                              {new Date(reg.startDate).toLocaleDateString()}
                            </td>

                            {/* Payment Status Dropdown */}
                            <td className="py-4 px-5">
                              <select
                                value={reg.paymentStatus}
                                disabled={actionLoadingId === reg._id}
                                onChange={(e) => handleUpdatePaymentStatus(reg._id, e.target.value)}
                                className={`text-xs font-semibold rounded-lg px-2.5 py-1.5 border focus:outline-none transition-colors cursor-pointer ${
                                  isPaid
                                    ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                                    : isPending
                                    ? 'bg-amber-950/60 border-amber-500/40 text-amber-300'
                                    : 'bg-red-950/60 border-red-500/40 text-red-300'
                                }`}
                              >
                                <option value="Pending (Pay at Counter)">Pending (Pay at Counter)</option>
                                <option value="Paid / Approved">Paid / Approved</option>
                                <option value="Cancelled">Cancelled</option>
                              </select>
                            </td>

                            {/* Subscription Status Dropdown */}
                            <td className="py-4 px-5">
                              <select
                                value={reg.subscriptionStatus || 'Active'}
                                disabled={actionLoadingId === reg._id}
                                onChange={(e) => handleUpdateSubscriptionStatus(reg._id, e.target.value)}
                                className={`text-xs font-semibold rounded-lg px-2.5 py-1.5 border focus:outline-none transition-colors cursor-pointer ${
                                  reg.subscriptionStatus === 'Active'
                                    ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                                    : reg.subscriptionStatus === 'On Hold'
                                    ? 'bg-amber-950/60 border-amber-500/40 text-amber-300'
                                    : 'bg-zinc-800 border-zinc-700 text-gray-300'
                                }`}
                              >
                                <option value="Active">Active</option>
                                <option value="On Hold">On Hold</option>
                                <option value="Inactive">Inactive</option>
                              </select>
                            </td>

                            {/* Delete */}
                            <td className="py-4 px-5 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => handleDeleteRegistration(reg._id)}
                                disabled={actionLoadingId === reg._id}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/20 transition-colors cursor-pointer text-xs font-semibold"
                                title="Delete Registration Record"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Delete</span>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────────── */}
        {/* TAB 2: ACADEMY COURSES & SYLLABUS CRUD */}
        {/* ─────────────────────────────────────────────────────────────────── */}
        {activeTab === 'courses' && (
          <AdminCoursesTab showToast={showToast} />
        )}

        {/* ─────────────────────────────────────────────────────────────────── */}
        {/* TAB 3: WORKSHOPS & CLINICS EVENTS CRUD */}
        {/* ─────────────────────────────────────────────────────────────────── */}
        {activeTab === 'events' && (
          <AdminEventsTab showToast={showToast} />
        )}

        {/* ─────────────────────────────────────────────────────────────────── */}
        {/* TAB 4: TRAINER PROFILE & CREDENTIALS MANAGEMENT */}
        {/* ─────────────────────────────────────────────────────────────────── */}
        {activeTab === 'trainer' && (
          <div className="space-y-6 max-w-4xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold uppercase text-white">
                  Faculty Profiles &amp; Professional Credentials
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Manage public bios, titles, specialty, photos, certifications, academic degrees, and milestones for all team trainers.
                </p>
              </div>
              <button
                type="button"
                onClick={() => selectTrainerForForm(null)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8472A] hover:bg-[#D03B20] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#E8472A]/20 cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Add Faculty Member</span>
              </button>
            </div>

            {/* Faculty Selector Pills */}
            {trainersList.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 bg-[#161616] p-3 rounded-2xl border border-white/10">
                <span className="text-[11px] uppercase font-bold tracking-wider text-gray-400 px-2">
                  Select Member:
                </span>
                {trainersList.map((t) => (
                  <button
                    key={t._id}
                    type="button"
                    onClick={() => selectTrainerForForm(t)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      trainer?._id === t._id
                        ? 'bg-[#E8472A] text-white shadow-md shadow-[#E8472A]/20'
                        : 'bg-[#222222] text-gray-300 hover:bg-[#2C2C2C]'
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
                {!trainer && (
                  <span className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    + Creating New Member
                  </span>
                )}
              </div>
            )}

            {trainerLoading ? (
              <div className="py-12 text-center text-gray-400 bg-[#1A1A1A] rounded-2xl border border-white/5">
                <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-[#E8472A]" />
                <span>Loading faculty profiles...</span>
              </div>
            ) : (
              <form onSubmit={handleSaveTrainerProfile} className="bg-[#1A1A1A] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
                {trainer && trainer._id && (
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="text-xs font-semibold text-gray-300">
                      Editing: <strong className="text-white">{trainer.name}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeleteTrainer(trainer._id)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-semibold border border-red-500/20 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove Member</span>
                    </button>
                  </div>
                )}
                {/* Basic Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Trainer Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={trainerForm.name}
                      onChange={(e) => setTrainerForm({ ...trainerForm, name: e.target.value })}
                      placeholder="e.g. Coach Hamza Khan"
                      className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Professional Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={trainerForm.title}
                      onChange={(e) => setTrainerForm({ ...trainerForm, title: e.target.value })}
                      placeholder="e.g. Founder & Head Performance Coach"
                      className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Specialty Focus *
                    </label>
                    <input
                      type="text"
                      required
                      value={trainerForm.specialty}
                      onChange={(e) => setTrainerForm({ ...trainerForm, specialty: e.target.value })}
                      placeholder="e.g. Hypertrophy, Powerlifting & Biomechanics Specialist"
                      className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Years of Experience
                    </label>
                    <input
                      type="text"
                      value={trainerForm.experience}
                      onChange={(e) => setTrainerForm({ ...trainerForm, experience: e.target.value })}
                      placeholder="e.g. 8+ Years Experience"
                      className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Tagline / Motto
                  </label>
                  <input
                    type="text"
                    value={trainerForm.tagline}
                    onChange={(e) => setTrainerForm({ ...trainerForm, tagline: e.target.value })}
                    placeholder="e.g. Transforming mindsets, building elite physiques, and certifying excellence."
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Biography / Coaching Philosophy
                  </label>
                  <textarea
                    rows="3"
                    value={trainerForm.bio}
                    onChange={(e) => setTrainerForm({ ...trainerForm, bio: e.target.value })}
                    placeholder="Describe your background, training philosophy, scientific methodology, and client success track record..."
                    className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  ></textarea>
                </div>

                {/* Direct Contacts */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={trainerForm.phone}
                      onChange={(e) => setTrainerForm({ ...trainerForm, phone: e.target.value })}
                      placeholder="+92 313 9000000"
                      className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      WhatsApp Number
                    </label>
                    <input
                      type="text"
                      value={trainerForm.whatsapp}
                      onChange={(e) => setTrainerForm({ ...trainerForm, whatsapp: e.target.value })}
                      placeholder="+92 313 9000000"
                      className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Instagram Profile URL
                    </label>
                    <input
                      type="url"
                      value={trainerForm.instagramUrl}
                      onChange={(e) => setTrainerForm({ ...trainerForm, instagramUrl: e.target.value })}
                      placeholder="https://instagram.com/..."
                      className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                    />
                  </div>
                </div>

                {/* Photo Upload */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Trainer Profile Photo
                  </label>
                  <input
                    type="file"
                    accept="image/png, image/jpeg, image/webp"
                    onChange={handleTrainerImageChange}
                    className="block w-full text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#E8472A] file:text-white hover:file:bg-[#D03B20] cursor-pointer"
                  />
                  {trainerImagePreview && (
                    <div className="mt-3 relative w-24 h-24 rounded-2xl overflow-hidden border border-white/15 bg-black">
                      <img src={trainerImagePreview} alt="Preview" className="w-full h-full object-cover object-top" />
                    </div>
                  )}
                </div>

                {/* Trainer's Own Certifications & Uploaded Certificate Photos */}
                <div className="pt-4 border-t border-white/10 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-white flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-[#E8472A]" />
                        <span>Trainer&apos;s Accreditations &amp; Certificate Photos ({trainerCerts.length})</span>
                      </label>
                      <p className="text-[11px] text-gray-400 mt-0.5">
                        Add each certification and optionally upload a picture of the certificate to display on their public profile.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddTrainerCert}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#E8472A] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Certification</span>
                    </button>
                  </div>

                  {trainerCerts.length === 0 ? (
                    <div className="p-4 rounded-2xl bg-[#111111] border border-dashed border-white/10 text-center text-xs text-gray-400">
                      No certifications added yet. Click &ldquo;Add Certification&rdquo; to list qualifications and upload certificate images.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {trainerCerts.map((cert, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-2xl bg-[#111111] border border-white/10 space-y-3"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                            <div className="sm:col-span-5">
                              <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">
                                Certification Title *
                              </label>
                              <input
                                type="text"
                                placeholder="e.g. CSCS (Strength & Conditioning)"
                                value={cert.name}
                                onChange={(e) => handleTrainerCertChange(idx, 'name', e.target.value)}
                                className="w-full bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E8472A]"
                              />
                            </div>
                            <div className="sm:col-span-4">
                              <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">
                                Issuing Authority
                              </label>
                              <input
                                type="text"
                                placeholder="e.g. NSCA / UK CPT"
                                value={cert.issuingBody}
                                onChange={(e) => handleTrainerCertChange(idx, 'issuingBody', e.target.value)}
                                className="w-full bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E8472A]"
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">
                                Year
                              </label>
                              <input
                                type="number"
                                placeholder="2023"
                                value={cert.year}
                                onChange={(e) => handleTrainerCertChange(idx, 'year', e.target.value)}
                                className="w-full bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E8472A]"
                              />
                            </div>
                            <div className="sm:col-span-1 flex justify-end">
                              <button
                                type="button"
                                onClick={() => handleRemoveTrainerCert(idx)}
                                className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 cursor-pointer"
                                title="Remove Certification"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Certificate Image Upload Row */}
                          <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-white/5">
                            {cert.previewUrl ? (
                              <div className="relative w-24 h-16 rounded-lg overflow-hidden border border-white/15 bg-black shrink-0">
                                <img
                                  src={cert.previewUrl}
                                  alt={cert.name || 'Certificate'}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ) : (
                              <div className="w-24 h-16 rounded-lg bg-[#181818] border border-dashed border-white/15 flex items-center justify-center text-gray-500 shrink-0">
                                <ImageIcon className="w-5 h-5" />
                              </div>
                            )}

                            <div className="flex-1 min-w-[200px]">
                              <label className="block text-[10px] font-semibold uppercase text-gray-400 mb-1">
                                Certificate Photo (Displayed on Trainer Profile)
                              </label>
                              <div className="flex flex-wrap items-center gap-2">
                                <input
                                  type="file"
                                  accept="image/png, image/jpeg, image/webp"
                                  onChange={(e) => handleTrainerCertImage(idx, e)}
                                  className="text-[11px] text-gray-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[11px] file:font-semibold file:bg-white/10 file:text-white hover:file:bg-[#E8472A] cursor-pointer"
                                />
                                {cert.previewUrl && (
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveTrainerCertImage(idx)}
                                    className="text-[11px] text-red-400 hover:underline cursor-pointer"
                                  >
                                    Remove Photo
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Education Background */}
                <div className="pt-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-white mb-1 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-[#E8472A]" />
                    <span>Academic &amp; Sports Science Degrees</span>
                  </label>
                  <p className="text-[11px] text-gray-400 mb-2">
                    Format: <code>Degree Name | Institution / University | Year</code> (one per line)
                  </p>
                  <textarea
                    rows="2"
                    value={trainerForm.educationText}
                    onChange={(e) => setTrainerForm({ ...trainerForm, educationText: e.target.value })}
                    placeholder="B.S. Exercise & Sports Science | National University | 2018"
                    className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 text-xs font-mono text-white focus:outline-none focus:border-[#E8472A]"
                  ></textarea>
                </div>

                {/* Achievements */}
                <div className="pt-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-white mb-1 flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 text-[#E8472A]" />
                    <span>Key Coaching Achievements &amp; Milestones</span>
                  </label>
                  <p className="text-[11px] text-gray-400 mb-2">
                    Enter one achievement per line
                  </p>
                  <textarea
                    rows="3"
                    value={trainerForm.achievementsText}
                    onChange={(e) => setTrainerForm({ ...trainerForm, achievementsText: e.target.value })}
                    placeholder="Over 350+ individual physique transformations completed&#10;Official Coach for National Powerlifting qualifiers&#10;Certified over 40+ junior coaches"
                    className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#E8472A]"
                  ></textarea>
                </div>

                {/* Save CTA */}
                <div className="flex justify-end pt-4 border-t border-white/10">
                  <button
                    type="submit"
                    disabled={trainerSubmitting}
                    className="px-8 py-3 rounded-full bg-[#E8472A] hover:bg-[#D03B20] text-white font-display text-sm font-bold uppercase tracking-wider transition-all shadow-xl shadow-[#E8472A]/30 flex items-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {trainerSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>Save Trainer Profile Changes</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────────── */}
        {/* TAB 3: CREDENTIAL VERIFICATION / ISSUED CERTIFICATES SYSTEM */}
        {/* ─────────────────────────────────────────────────────────────────── */}
        {activeTab === 'issued-certs' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold uppercase text-white flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-[#E8472A]" />
                  Credential Verification &amp; Certification System
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Issue authentic certifications to clients/athletes with auto-generated unique verification keys verifiable at <code>/verify/:key</code>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <Link
                  to="/verify"
                  target="_blank"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-gray-200 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#E8472A]" />
                  <span>Public Registry</span>
                </Link>

                <button
                  type="button"
                  onClick={() => openIssuedModal()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E8472A] hover:bg-[#D03B20] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#E8472A]/20 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Issue New Certificate</span>
                </button>
              </div>
            </div>

            {/* Search and Category Filter */}
            <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search recipient, title, verification key..."
                  value={issuedSearch}
                  onChange={(e) => setIssuedSearch(e.target.value)}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                />
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                <Filter className="w-4 h-4 text-gray-400" />
                <span className="text-xs text-gray-400 font-medium">Category:</span>
                <select
                  value={issuedCategoryFilter}
                  onChange={(e) => setIssuedCategoryFilter(e.target.value)}
                  className="bg-[#111111] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E8472A]"
                >
                  <option value="All">All Categories</option>
                  <option value="Completion">Completion</option>
                  <option value="Achievement">Achievement</option>
                  <option value="Specialist">Specialist</option>
                  <option value="Fitness Level">Fitness Level</option>
                  <option value="Competition">Competition</option>
                </select>
              </div>
            </div>

            {/* Issued Certs Table / Mobile Cards */}
            <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
              {/* Mobile Stacked Cards */}
              <div className="md:hidden divide-y divide-white/10">
                {issuedLoading && (
                  <div className="py-12 text-center text-gray-400">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-[#E8472A]" />
                    <span className="text-xs">Loading issued credentials...</span>
                  </div>
                )}

                {!issuedLoading && filteredIssuedCerts.length === 0 && (
                  <div className="py-12 px-4 text-center text-xs text-gray-400">
                    No issued certificates found. Click "Issue New Certificate" to grant credentials.
                  </div>
                )}

                {!issuedLoading &&
                  filteredIssuedCerts.map((cert) => (
                    <div key={cert._id} className="p-4 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h4 className="font-semibold text-sm text-white">{cert.clientName}</h4>
                          {cert.clientEmail && (
                            <p className="text-[11px] text-gray-400 truncate">{cert.clientEmail}</p>
                          )}
                        </div>
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                            cert.status === 'Active'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : cert.status === 'Expired'
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                              : 'bg-red-500/20 text-red-400 border border-red-500/30'
                          }`}
                        >
                          {cert.status || 'Active'}
                        </span>
                      </div>

                      <div className="bg-black/25 rounded-xl p-3 border border-white/5 space-y-2 text-xs">
                        <div className="font-semibold text-white">{cert.certificateTitle}</div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-400">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-gray-300">
                            {cert.category || 'Completion'}
                          </span>
                          <span>Issued: {cert.issueDate ? new Date(cert.issueDate).toLocaleDateString() : 'N/A'}</span>
                        </div>

                        <div className="inline-flex items-center gap-1.5 bg-[#111111] px-2.5 py-1 rounded-lg border border-[#E8472A]/40">
                          <span className="font-mono text-xs font-bold text-[#E8472A]">
                            {cert.verificationKey}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyKey(cert.verificationKey)}
                            className="p-1 hover:text-white text-gray-400 transition-colors"
                            title="Copy Verification Key"
                          >
                            {copiedKey === cert.verificationKey ? (
                              <Check className="w-3 h-3 text-emerald-400" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setPreviewCert(cert)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#D4AF37]/15 hover:bg-[#D4AF37]/30 text-[#D4AF37] text-[11px] font-bold cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>Certificate</span>
                        </button>
                        <Link
                          to={`/verify/${cert.verificationKey}`}
                          target="_blank"
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-gray-300"
                          title="View Public Verification Record"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          onClick={() => openIssuedModal(cert)}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-gray-300 cursor-pointer"
                          title="Edit Certificate"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteIssued(cert._id)}
                          className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 cursor-pointer"
                          title="Delete Certificate"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#151515] text-[11px] uppercase tracking-wider font-semibold text-gray-400 border-b border-white/10">
                    <tr>
                      <th className="py-4 px-5">Recipient / Client</th>
                      <th className="py-4 px-5">Certificate Title</th>
                      <th className="py-4 px-5">Category</th>
                      <th className="py-4 px-5">Unique Verification Key</th>
                      <th className="py-4 px-5">Issue Date</th>
                      <th className="py-4 px-5">Status</th>
                      <th className="py-4 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {issuedLoading && (
                      <tr>
                        <td colSpan="7" className="py-12 text-center text-gray-400">
                          <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-[#E8472A]" />
                          <span>Loading issued credentials...</span>
                        </td>
                      </tr>
                    )}

                    {!issuedLoading && filteredIssuedCerts.length === 0 && (
                      <tr>
                        <td colSpan="7" className="py-12 text-center text-gray-400">
                          No issued certificates found. Click "Issue New Certificate" to grant credentials.
                        </td>
                      </tr>
                    )}

                    {!issuedLoading &&
                      filteredIssuedCerts.map((cert) => (
                        <tr key={cert._id} className="hover:bg-white/[0.02] transition-colors">
                          <td className="py-4 px-5 font-semibold text-white">
                            <div>{cert.clientName}</div>
                            {cert.clientEmail && (
                              <span className="text-xs text-gray-400 block">{cert.clientEmail}</span>
                            )}
                          </td>

                          <td className="py-4 px-5 text-gray-200">
                            <span className="font-semibold block text-white">{cert.certificateTitle}</span>
                            {cert.description && (
                              <span className="text-xs text-gray-400 line-clamp-1">{cert.description}</span>
                            )}
                          </td>

                          <td className="py-4 px-5">
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-gray-300">
                              {cert.category || 'Completion'}
                            </span>
                          </td>

                          {/* Verification Key badge with quick copy */}
                          <td className="py-4 px-5">
                            <div className="inline-flex items-center gap-1.5 bg-[#111111] px-2.5 py-1 rounded-lg border border-[#E8472A]/40">
                              <span className="font-mono text-xs font-bold text-[#E8472A]">
                                {cert.verificationKey}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleCopyKey(cert.verificationKey)}
                                className="p-1 hover:text-white text-gray-400 transition-colors"
                                title="Copy Verification Key"
                              >
                                {copiedKey === cert.verificationKey ? (
                                  <Check className="w-3 h-3 text-emerald-400" />
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                              </button>
                            </div>
                          </td>

                          <td className="py-4 px-5 text-xs text-gray-300">
                            {cert.issueDate ? new Date(cert.issueDate).toLocaleDateString() : 'N/A'}
                          </td>

                          <td className="py-4 px-5">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                cert.status === 'Active'
                                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                  : cert.status === 'Expired'
                                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                  : 'bg-red-500/20 text-red-400 border border-red-500/30'
                              }`}
                            >
                              {cert.status || 'Active'}
                            </span>
                          </td>

                          <td className="py-4 px-5 text-right space-x-2 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setPreviewCert(cert)}
                              className="p-1.5 inline-flex items-center gap-1 rounded bg-[#D4AF37]/15 hover:bg-[#D4AF37]/30 text-[#D4AF37] transition-colors cursor-pointer text-[11px] font-bold px-2.5"
                              title="View & Print Official PeakForge Certificate"
                            >
                              <Printer className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">Certificate</span>
                            </button>

                            <Link
                              to={`/verify/${cert.verificationKey}`}
                              target="_blank"
                              className="p-1.5 inline-block rounded bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white transition-colors"
                              title="View Public Verification Record"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </Link>

                            <button
                              onClick={() => openIssuedModal(cert)}
                              className="p-1.5 rounded bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white transition-colors cursor-pointer"
                              title="Edit Certificate"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>

                            <button
                              onClick={() => handleDeleteIssued(cert._id)}
                              className="p-1.5 rounded bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition-colors cursor-pointer"
                              title="Delete Certificate"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────────── */}
        {/* TAB 4: SUBSCRIPTION PLANS MANAGEMENT */}
        {/* ─────────────────────────────────────────────────────────────────── */}
        {activeTab === 'plans' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold uppercase">Training Subscription Packages</h3>
                <p className="text-xs text-gray-400 mt-1">
                  Manage the coaching tiers and programs available for client subscription.
                </p>
              </div>
              <button
                onClick={() => openPlanModal()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E8472A] hover:bg-[#D03B20] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#E8472A]/20 cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Plan</span>
              </button>
            </div>

            <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
              {/* Mobile Stacked Cards */}
              <div className="md:hidden divide-y divide-white/10">
                {plansLoading && (
                  <div className="py-12 text-center text-gray-400">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-[#E8472A]" />
                    <span className="text-xs">Loading plans...</span>
                  </div>
                )}

                {!plansLoading && plans.length === 0 && (
                  <div className="py-12 px-4 text-center text-xs text-gray-400">
                    No subscription plans found.
                  </div>
                )}

                {!plansLoading &&
                  plans.map((plan) => (
                    <div key={plan._id} className="p-4 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h4 className="font-semibold text-sm text-white">{plan.name}</h4>
                          <p className="text-[11px] text-gray-400 mt-0.5">{plan.duration}</p>
                        </div>
                        <span className="font-display text-sm font-extrabold text-[#E8472A] shrink-0">
                          +PKR {plan.price?.toLocaleString()}
                        </span>
                      </div>

                      <p className="text-xs text-gray-300 bg-black/25 rounded-xl p-3 border border-white/5">
                        {plan.features?.join(', ') || 'Standard coaching included'}
                      </p>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              plan.isActive
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
                            }`}
                          >
                            {plan.isActive ? 'ACTIVE' : 'INACTIVE'}
                          </span>
                          {plan.isPopular && (
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#E8472A]/20 text-[#E8472A] border border-[#E8472A]/30">
                              ★ POPULAR
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openPlanModal(plan)}
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-gray-300 cursor-pointer"
                            title="Edit Plan"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeletePlan(plan._id)}
                            className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 cursor-pointer"
                            title="Delete Plan"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#151515] text-[11px] uppercase tracking-wider font-semibold text-gray-400 border-b border-white/10">
                    <tr>
                      <th className="py-4 px-5">Plan Name</th>
                      <th className="py-4 px-5">Duration</th>
                      <th className="py-4 px-5">Subscription Fee (PKR)</th>
                      <th className="py-4 px-5">Features Included</th>
                      <th className="py-4 px-5">Popular Badge</th>
                      <th className="py-4 px-5">Status</th>
                      <th className="py-4 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {plansLoading && (
                      <tr>
                        <td colSpan="7" className="py-12 text-center text-gray-400">
                          <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-[#E8472A]" />
                          <span>Loading plans...</span>
                        </td>
                      </tr>
                    )}

                    {!plansLoading && plans.length === 0 && (
                      <tr>
                        <td colSpan="7" className="py-12 text-center text-gray-400">
                          No subscription plans found.
                        </td>
                      </tr>
                    )}

                    {!plansLoading &&
                      plans.map((plan) => (
                        <tr key={plan._id} className="hover:bg-white/[0.02] transition-colors">
                          <td className="py-4 px-5 font-semibold text-white">
                            {plan.name}
                          </td>
                          <td className="py-4 px-5 text-xs text-gray-300">
                            {plan.duration}
                          </td>
                          <td className="py-4 px-5 font-bold text-[#E8472A]">
                            +PKR {plan.price?.toLocaleString()}
                          </td>
                          <td className="py-4 px-5 text-xs text-gray-300 max-w-xs">
                            <span className="line-clamp-1">
                              {plan.features?.join(', ') || 'Standard coaching included'}
                            </span>
                          </td>
                          <td className="py-4 px-5">
                            {plan.isPopular ? (
                              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#E8472A]/20 text-[#E8472A] border border-[#E8472A]/30">
                                ★ POPULAR
                              </span>
                            ) : (
                              <span className="text-xs text-gray-500">Regular</span>
                            )}
                          </td>
                          <td className="py-4 px-5">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                plan.isActive
                                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                  : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
                              }`}
                            >
                              {plan.isActive ? 'ACTIVE' : 'INACTIVE'}
                            </span>
                          </td>
                          <td className="py-4 px-5 text-right space-x-2">
                            <button
                              onClick={() => openPlanModal(plan)}
                              className="p-1.5 rounded bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white transition-colors cursor-pointer"
                              title="Edit Plan"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeletePlan(plan._id)}
                              className="p-1.5 rounded bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition-colors cursor-pointer"
                              title="Delete Plan"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────────── */}
        {/* TAB 5: TRAINER'S OWN CERTIFICATIONS / AWARDS */}
        {/* ─────────────────────────────────────────────────────────────────── */}
        {activeTab === 'certs' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold uppercase">Trainer Accreditations &amp; Official Scans</h3>
                <p className="text-xs text-gray-400 mt-1">
                  Upload certificates, diplomas, and official award scans showcased on the public website credentials gallery.
                </p>
              </div>
              <button
                onClick={() => openCertModal()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E8472A] hover:bg-[#D03B20] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#E8472A]/20 cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Upload Document</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {certs.map((cert) => (
                <div
                  key={cert._id}
                  className="bg-[#1A1A1A] border border-white/10 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="h-44 bg-[#111111] relative overflow-hidden flex items-center justify-center border-b border-white/5">
                      {cert.imageUrl ? (
                        <img
                          src={resolveAssetUrl(cert.imageUrl)}
                          alt={cert.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-gray-500">
                          <Award className="w-10 h-10 text-[#E8472A]/50 mb-1" />
                          <span className="text-xs">No scan image attached</span>
                        </div>
                      )}
                      <span className="absolute top-3 right-3 bg-black/80 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-[#E8472A] border border-[#E8472A]/30">
                        {cert.category}
                      </span>
                    </div>

                    <div className="p-5">
                      <h4 className="font-display text-lg font-bold text-white line-clamp-1">{cert.title}</h4>
                      <p className="text-xs text-gray-400 mt-1 font-medium">{cert.issuingBody}</p>
                      {cert.year && <p className="text-[11px] text-gray-500 mt-0.5">Year: {cert.year}</p>}
                    </div>
                  </div>

                  <div className="p-4 bg-[#151515] border-t border-white/5 flex items-center justify-end gap-2">
                    <button
                      onClick={() => openCertModal(cert)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-gray-300 transition-colors cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => handleDeleteCert(cert._id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-xs font-semibold text-red-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────────── */}
        {/* TAB 8: CONTACT INQUIRIES */}
        {/* ─────────────────────────────────────────────────────────────────── */}
        {activeTab === 'inquiries' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold uppercase text-white flex items-center gap-2">
                  <MessageSquare className="w-6 h-6 text-[#E8472A]" />
                  <span>Contact &amp; Admissions Inquiries ({inquiries.length})</span>
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Messages submitted from the public Contact section appear here for admissions follow-up.
                </p>
              </div>
            </div>

            {/* Search & Status Filter */}
            <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search sender, contact, category, message..."
                  value={inquirySearch}
                  onChange={(e) => setInquirySearch(e.target.value)}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                />
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                <Filter className="w-4 h-4 text-gray-400" />
                <span className="text-xs text-gray-400 font-medium">Status:</span>
                <select
                  value={inquiryStatusFilter}
                  onChange={(e) => setInquiryStatusFilter(e.target.value)}
                  className="bg-[#111111] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E8472A]"
                >
                  <option value="All">All Inquiries</option>
                  <option value="Unread">Unread</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
            </div>

            {/* Inquiries Mobile Cards / Desktop Table */}
            <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
              {/* Mobile Stacked Cards */}
              <div className="md:hidden divide-y divide-white/10">
                {inquiriesLoading && (
                  <div className="py-12 text-center text-gray-400">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-[#E8472A]" />
                    <span className="text-xs">Loading inquiries...</span>
                  </div>
                )}

                {!inquiriesLoading && filteredInquiries.length === 0 && (
                  <div className="py-12 px-4 text-center text-xs text-gray-400">
                    No contact inquiries found.
                  </div>
                )}

                {!inquiriesLoading &&
                  filteredInquiries.map((inq) => (
                    <div key={inq._id} className="p-4 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h4 className="font-semibold text-sm text-white">{inq.name}</h4>
                          <p className="text-xs text-[#E8472A] break-all">{inq.contact}</p>
                        </div>
                        <span className="text-[11px] text-gray-400 shrink-0">
                          {new Date(inq.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      <div className="bg-black/25 rounded-xl p-3 border border-white/5 space-y-1.5">
                        <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-white/10 text-gray-200">
                          {inq.category}
                        </span>
                        <p className="text-xs text-gray-300 leading-relaxed whitespace-pre-wrap">
                          {inq.message}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <select
                          value={inq.status || 'Unread'}
                          disabled={actionLoadingId === inq._id}
                          onChange={(e) => handleUpdateInquiryStatus(inq._id, e.target.value)}
                          className={`text-xs font-semibold rounded-lg px-2.5 py-1.5 border focus:outline-none cursor-pointer ${
                            inq.status === 'Resolved'
                              ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                              : inq.status === 'In Progress'
                              ? 'bg-amber-950/60 border-amber-500/40 text-amber-300'
                              : 'bg-red-950/60 border-red-500/40 text-red-300'
                          }`}
                        >
                          <option value="Unread">Unread</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                        </select>

                        <button
                          type="button"
                          onClick={() => handleDeleteInquiry(inq._id)}
                          disabled={actionLoadingId === inq._id}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-xs font-semibold cursor-pointer"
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
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#151515] text-[11px] uppercase tracking-wider font-semibold text-gray-400 border-b border-white/10">
                    <tr>
                      <th className="py-4 px-5">Sender &amp; Contact</th>
                      <th className="py-4 px-5">Category</th>
                      <th className="py-4 px-5">Message</th>
                      <th className="py-4 px-5">Received</th>
                      <th className="py-4 px-5">Status</th>
                      <th className="py-4 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {inquiriesLoading && (
                      <tr>
                        <td colSpan="6" className="py-12 text-center text-gray-400">
                          <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-[#E8472A]" />
                          <span>Loading inquiries...</span>
                        </td>
                      </tr>
                    )}

                    {!inquiriesLoading && filteredInquiries.length === 0 && (
                      <tr>
                        <td colSpan="6" className="py-12 text-center text-gray-400">
                          No contact inquiries found.
                        </td>
                      </tr>
                    )}

                    {!inquiriesLoading &&
                      filteredInquiries.map((inq) => (
                        <tr key={inq._id} className="hover:bg-white/[0.02] transition-colors align-top">
                          <td className="py-4 px-5">
                            <div className="font-semibold text-white">{inq.name}</div>
                            <div className="text-xs text-[#E8472A] mt-0.5 break-all">{inq.contact}</div>
                          </td>
                          <td className="py-4 px-5">
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/10 text-gray-200 whitespace-nowrap">
                              {inq.category}
                            </span>
                          </td>
                          <td className="py-4 px-5 text-xs text-gray-300 max-w-md whitespace-pre-wrap leading-relaxed">
                            {inq.message}
                          </td>
                          <td className="py-4 px-5 text-xs text-gray-400 whitespace-nowrap">
                            {new Date(inq.createdAt).toLocaleDateString()}
                          </td>
                          <td className="py-4 px-5">
                            <select
                              value={inq.status || 'Unread'}
                              disabled={actionLoadingId === inq._id}
                              onChange={(e) => handleUpdateInquiryStatus(inq._id, e.target.value)}
                              className={`text-xs font-semibold rounded-lg px-2.5 py-1.5 border focus:outline-none cursor-pointer ${
                                inq.status === 'Resolved'
                                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                                  : inq.status === 'In Progress'
                                  ? 'bg-amber-950/60 border-amber-500/40 text-amber-300'
                                  : 'bg-red-950/60 border-red-500/40 text-red-300'
                              }`}
                            >
                              <option value="Unread">Unread</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Resolved">Resolved</option>
                            </select>
                          </td>
                          <td className="py-4 px-5 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => handleDeleteInquiry(inq._id)}
                              disabled={actionLoadingId === inq._id}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/20 text-xs font-semibold cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────────── */}
        {/* TAB 6: SETTINGS */}
        {/* ─────────────────────────────────────────────────────────────────── */}
        {activeTab === 'settings' && (
          <div className="space-y-6 max-w-4xl">
            <div>
              <h3 className="font-display text-2xl font-bold uppercase text-white">
                Platform Settings, Baseline Charges &amp; Contact Info
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Configure admission fees, standard monthly rates, contact details, and social links.
              </p>
            </div>

            <form onSubmit={handleSaveSettings} className="bg-[#1A1A1A] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                    One-time Admission / Assessment Fee (PKR) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={settings.gymFee}
                    onChange={(e) => setSettings({ ...settings, gymFee: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                    Standard Monthly Mentorship Fee (PKR) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={settings.monthlyFee}
                    onChange={(e) => setSettings({ ...settings, monthlyFee: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                  Training Facility Location Address
                </label>
                <input
                  type="text"
                  value={settings.address}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Official Email
                  </label>
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    WhatsApp Number
                  </label>
                  <input
                    type="text"
                    value={settings.whatsapp}
                    onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Phone Line
                  </label>
                  <input
                    type="text"
                    value={settings.phone}
                    onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>
              </div>

              {/* Social Media Tags / Floating Right-Side Dock Controls */}
              <div className="pt-4 border-t border-white/10 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="font-display text-base sm:text-lg font-bold uppercase text-white flex items-center gap-2">
                      <Share2 className="w-4 h-4 text-[#E8472A]" />
                      <span>Website Social Media Tags</span>
                    </h4>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      Only platforms with a saved link appear in the right-side floating bar, Contact section, and Footer. Leave empty to hide.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SOCIAL_PLATFORM_CONFIGS.map(({ key, label, placeholder, Icon }) => {
                    const isConfigured = Boolean(settings[key]?.trim());
                    return (
                      <div key={key}>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <label className="text-xs font-semibold uppercase tracking-wider text-gray-300 flex items-center gap-1.5">
                            <Icon className="w-3.5 h-3.5 text-[#E8472A] shrink-0" />
                            <span>{label} URL</span>
                          </label>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              isConfigured
                                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                                : 'bg-white/5 text-gray-500 border border-white/10'
                            }`}
                          >
                            {isConfigured ? 'Visible' : 'Hidden'}
                          </span>
                        </div>
                        <input
                          type="text"
                          placeholder={placeholder}
                          value={settings[key] || ''}
                          onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                          className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#E8472A]"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-white/10">
                <button
                  type="submit"
                  disabled={settingsSubmitting}
                  className="px-8 py-3 rounded-full bg-[#E8472A] hover:bg-[#D03B20] text-white font-display text-sm font-bold uppercase tracking-wider transition-all shadow-xl shadow-[#E8472A]/30 flex items-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {settingsSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Save Platform Settings</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* MODAL: ISSUE NEW / EDIT CERTIFICATE */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      {issuedModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#1A1A1A] border border-white/15 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <h3 className="font-display text-xl font-bold uppercase text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#E8472A]" />
                <span>{editingIssued ? 'Edit Issued Certificate' : 'Issue Client Certification'}</span>
              </h3>
              <button
                onClick={() => setIssuedModalOpen(false)}
                className="text-gray-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleIssuedSubmit} className="space-y-4">
              <div className="relative">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label className="block text-xs font-semibold uppercase text-gray-300">
                    Client / Recipient Full Name *
                  </label>
                  {autoFilledMemberId && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      Auto-filled from Member Registry
                    </span>
                  )}
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    autoComplete="off"
                    placeholder="Type registered member name (e.g. Ahmad, Zaid)..."
                    value={issuedForm.clientName}
                    onFocus={() => setShowMemberSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowMemberSuggestions(false), 180)}
                    onChange={(e) => {
                      setIssuedForm({ ...issuedForm, clientName: e.target.value });
                      setAutoFilledMemberId(null);
                      setShowMemberSuggestions(true);
                    }}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                {/* Registered Members Suggestion Dropdown */}
                {showMemberSuggestions && !editingIssued && filteredMemberSuggestions.length > 0 && (
                  <div className="absolute z-30 left-0 right-0 mt-1.5 bg-[#151515] border border-[#E8472A]/40 rounded-2xl shadow-2xl overflow-hidden max-h-60 overflow-y-auto">
                    <div className="px-3.5 py-2 bg-[#1D1D1D] border-b border-white/10 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      <span>Registered Members ({filteredMemberSuggestions.length})</span>
                      <span className="text-[#E8472A]">Click to Auto-Fill</span>
                    </div>
                    {filteredMemberSuggestions.map((reg) => {
                      const programLabel =
                        reg.courseId?.title ||
                        reg.courseName ||
                        reg.eventId?.title ||
                        reg.eventName ||
                        (reg.planName && reg.planName !== 'None (Base Only)' ? reg.planName : 'Facility Membership');

                      return (
                        <button
                          key={reg._id}
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            handleSelectRegisteredMember(reg);
                          }}
                          className="w-full px-4 py-2.5 text-left hover:bg-[#E8472A]/15 border-b border-white/5 last:border-b-0 transition-colors cursor-pointer flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white truncate flex items-center gap-2">
                              <span>{reg.fullName}</span>
                              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white/10 text-gray-300">
                                {reg.registrationType || 'Member'}
                              </span>
                            </div>
                            <div className="text-[11px] text-[#D4AF37] truncate mt-0.5">
                              {programLabel}
                            </div>
                            <div className="text-[10px] text-gray-400 truncate mt-0.5">
                              {[reg.email, reg.phone, reg.city].filter(Boolean).join(' • ')}
                            </div>
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#E8472A] shrink-0">
                            Select &rarr;
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                    Client Email
                  </label>
                  <input
                    type="email"
                    placeholder="client@example.com"
                    value={issuedForm.clientEmail}
                    onChange={(e) => setIssuedForm({ ...issuedForm, clientEmail: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                    Client Phone
                  </label>
                  <input
                    type="text"
                    placeholder="+92 300 1234567"
                    value={issuedForm.clientPhone}
                    onChange={(e) => setIssuedForm({ ...issuedForm, clientPhone: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>
              </div>

              {/* Quick Fill from Academy Courses */}
              {!editingIssued && availableCourses.length > 0 && (
                <div className="p-3 rounded-xl bg-[#111111] border border-[#D4AF37]/30">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] mb-1.5">
                    Quick-Fill from Completed Academy Course (Optional)
                  </label>
                  <select
                    defaultValue=""
                    onChange={(e) => {
                      const c = availableCourses.find((course) => course._id === e.target.value);
                      if (c) {
                        setIssuedForm((prev) => ({
                          ...prev,
                          certificateTitle: c.certificationIssued || c.title,
                          courseCode: c.code || '',
                          courseDuration: c.duration || '',
                          description: c.description || prev.description,
                          category: 'Course Certification',
                        }));
                      }
                    }}
                    className="w-full bg-[#181818] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#E8472A]"
                  >
                    <option value="">-- Select a Course to Auto-Fill Details --</option>
                    {availableCourses.map((c) => (
                      <option key={c._id} value={c._id}>
                        [{c.code}] {c.title} ({c.duration})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                  Completed Course / Certificate Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Level 1: Foundation Strength & Conditioning (FSCC)"
                  value={issuedForm.certificateTitle}
                  onChange={(e) => setIssuedForm({ ...issuedForm, certificateTitle: e.target.value })}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                    Course Code (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. FSCC-L1"
                    value={issuedForm.courseCode}
                    onChange={(e) => setIssuedForm({ ...issuedForm, courseCode: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                    Course Duration (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 6 Weeks"
                    value={issuedForm.courseDuration}
                    onChange={(e) => setIssuedForm({ ...issuedForm, courseDuration: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                    Category
                  </label>
                  <select
                    value={issuedForm.category}
                    onChange={(e) => setIssuedForm({ ...issuedForm, category: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  >
                    <option value="Course Certification">Course Certification</option>
                    <option value="Completion">Completion</option>
                    <option value="Achievement">Achievement</option>
                    <option value="Specialist">Specialist</option>
                    <option value="Fitness Level">Fitness Level</option>
                    <option value="Competition">Competition</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                    Status
                  </label>
                  <select
                    value={issuedForm.status}
                    onChange={(e) => setIssuedForm({ ...issuedForm, status: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  >
                    <option value="Active">Active (Verifiable)</option>
                    <option value="Revoked">Revoked</option>
                    <option value="Expired">Expired</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                    Issue Date
                  </label>
                  <input
                    type="date"
                    value={issuedForm.issueDate}
                    onChange={(e) => setIssuedForm({ ...issuedForm, issueDate: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                    Expiry Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={issuedForm.expiryDate}
                    onChange={(e) => setIssuedForm({ ...issuedForm, expiryDate: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                  Description / Performance Remarks
                </label>
                <textarea
                  rows="3"
                  placeholder="Details of the program completed, milestones achieved, lift improvements, or coach feedback..."
                  value={issuedForm.description}
                  onChange={(e) => setIssuedForm({ ...issuedForm, description: e.target.value })}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                ></textarea>
              </div>

              {/* Image upload */}
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                  Certificate Scan / Official Seal Image (Optional)
                </label>
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/webp"
                  onChange={handleIssuedImageChange}
                  className="block w-full text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#E8472A] file:text-white hover:file:bg-[#D03B20] cursor-pointer"
                />
                {issuedImagePreview && (
                  <div className="mt-2 relative w-24 h-16 rounded-xl overflow-hidden border border-white/15 bg-black">
                    <img src={issuedImagePreview} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              {editingIssued && editingIssued.verificationKey && (
                <div className="p-3 rounded-xl bg-[#111111] border border-white/10 text-xs">
                  <span className="text-gray-400">Assigned Verification Key: </span>
                  <span className="font-mono font-bold text-[#E8472A]">{editingIssued.verificationKey}</span>
                </div>
              )}

              <div className="pt-4 flex justify-end gap-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIssuedModalOpen(false)}
                  className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-xs font-semibold text-gray-300 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={issuedSubmitting}
                  className="px-6 py-2.5 rounded-full bg-[#E8472A] hover:bg-[#D03B20] text-xs font-bold uppercase tracking-wider text-white transition-colors flex items-center gap-2 cursor-pointer"
                >
                  {issuedSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{editingIssued ? 'Update Certificate' : 'Issue & Generate Key'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* MODAL: ADD / EDIT PLAN */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      {planModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#1A1A1A] border border-white/15 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <h3 className="font-display text-xl font-bold uppercase text-white">
                {editingPlan ? 'Edit Subscription Plan' : 'Create Subscription Plan'}
              </h3>
              <button
                onClick={() => setPlanModalOpen(false)}
                className="text-gray-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePlanSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                  Plan Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 3-Month Physique Transformation"
                  value={planForm.name}
                  onChange={(e) => setPlanForm({ ...planForm, name: e.target.value })}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                    Duration *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 3 Months"
                    value={planForm.duration}
                    onChange={(e) => setPlanForm({ ...planForm, duration: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                    Subscription Fee (PKR) *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    placeholder="e.g. 7500"
                    value={planForm.price}
                    onChange={(e) => setPlanForm({ ...planForm, price: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                  Features Included (One per line)
                </label>
                <textarea
                  rows="4"
                  placeholder="1-on-1 Personalized Workouts&#10;Macro & Nutrition Architecture&#10;Bi-weekly Biometric Check-ins"
                  value={planForm.featuresText}
                  onChange={(e) => setPlanForm({ ...planForm, featuresText: e.target.value })}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                ></textarea>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={planForm.isPopular}
                    onChange={(e) => setPlanForm({ ...planForm, isPopular: e.target.checked })}
                    className="w-4 h-4 rounded text-[#E8472A] focus:ring-0 bg-[#111111] border-white/20"
                  />
                  <span>Mark as "Recommended Tier"</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-semibold text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={planForm.isActive}
                    onChange={(e) => setPlanForm({ ...planForm, isActive: e.target.checked })}
                    className="w-4 h-4 rounded text-[#E8472A] focus:ring-0 bg-[#111111] border-white/20"
                  />
                  <span>Active &amp; Visible to Clients</span>
                </label>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setPlanModalOpen(false)}
                  className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-xs font-semibold text-gray-300 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={planSubmitting}
                  className="px-6 py-2.5 rounded-full bg-[#E8472A] hover:bg-[#D03B20] text-xs font-bold uppercase tracking-wider text-white transition-colors flex items-center gap-2 cursor-pointer"
                >
                  {planSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{editingPlan ? 'Save Changes' : 'Create Plan'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* MODAL: ADD / EDIT TRAINER ACCREDITATION (CERTS) */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      {certModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#1A1A1A] border border-white/15 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <h3 className="font-display text-xl font-bold uppercase text-white">
                {editingCert ? 'Edit Trainer Accreditation' : 'Upload Trainer Credential Document'}
              </h3>
              <button
                onClick={() => setCertModalOpen(false)}
                className="text-gray-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCertSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                  Certification Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Certified Strength & Conditioning Specialist"
                  value={certForm.title}
                  onChange={(e) => setCertForm({ ...certForm, title: e.target.value })}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                  Issuing Authority / Council *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. NSCA / International Fitness Institute"
                  value={certForm.issuingBody}
                  onChange={(e) => setCertForm({ ...certForm, issuingBody: e.target.value })}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                    Category
                  </label>
                  <select
                    value={certForm.category}
                    onChange={(e) => setCertForm({ ...certForm, category: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  >
                    <option value="Award">Award</option>
                    <option value="License">License</option>
                    <option value="Partnership">Partnership</option>
                    <option value="Achievement">Achievement</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                    Year of Issue
                  </label>
                  <input
                    type="number"
                    min="1990"
                    max="2035"
                    value={certForm.year}
                    onChange={(e) => setCertForm({ ...certForm, year: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                  Remarks / Description
                </label>
                <textarea
                  rows="2"
                  placeholder="Details of accreditation or license..."
                  value={certForm.description}
                  onChange={(e) => setCertForm({ ...certForm, description: e.target.value })}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-[#E8472A]"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-300 mb-1.5">
                  Scan Document / Badge Image
                </label>
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/webp"
                  onChange={handleCertImageChange}
                  className="block w-full text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#E8472A] file:text-white hover:file:bg-[#D03B20] cursor-pointer"
                />
                {certImagePreview && (
                  <div className="mt-3 relative w-32 h-20 rounded-xl overflow-hidden border border-white/15 bg-black">
                    <img src={certImagePreview} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setCertModalOpen(false)}
                  className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-xs font-semibold text-gray-300 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={certSubmitting}
                  className="px-6 py-2.5 rounded-full bg-[#E8472A] hover:bg-[#D03B20] text-xs font-bold uppercase tracking-wider text-white transition-colors flex items-center gap-2 cursor-pointer"
                >
                  {certSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{editingCert ? 'Update Document' : 'Save Document'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* MODAL: OFFICIAL PEAKFORGE CERTIFICATE PREVIEW & PRINT               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      {previewCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="w-full max-w-[1040px] space-y-4 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Preview Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#1A1A1A] border border-white/15 rounded-2xl px-5 py-3 shadow-xl no-print">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-[#D4AF37]" />
                <div>
                  <h4 className="font-display text-sm sm:text-base font-bold uppercase text-white">
                    Official PeakForge Certificate — {previewCert.clientName}
                  </h4>
                  <p className="text-[11px] text-gray-400 font-mono">
                    Verification Key: {previewCert.verificationKey}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Link
                  to={`/verify/${previewCert.verificationKey}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/15 text-xs font-semibold text-gray-200 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Verify Page</span>
                </Link>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E8472A] hover:bg-[#D03B20] text-xs font-bold uppercase tracking-wider text-white transition-colors cursor-pointer shadow-lg shadow-[#E8472A]/20"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-gray-400 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close Preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Designed PeakForge Certificate Sheet */}
            <PeakForgeCertificate cert={previewCert} />
          </div>
        </div>
      )}

      {/* Custom Website-Themed Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!deleteConfirm}
        title={deleteConfirm?.title || 'Confirm Deletion'}
        message={deleteConfirm?.message || 'Are you sure you want to permanently delete this record?'}
        itemName={deleteConfirm?.itemName || ''}
        confirmText="Yes, Delete"
        loading={deleteLoading}
        onConfirm={executeConfirmedDelete}
        onCancel={() => setDeleteConfirm(null)}
      />
    </div>
  );
}
