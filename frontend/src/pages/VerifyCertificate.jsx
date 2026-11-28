import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck, ShieldAlert, Search, CheckCircle2,
  ArrowLeft, Printer, Copy, Check, Clock, AlertTriangle, QrCode,
  Download, Mail, Phone, Award, Loader2
} from 'lucide-react';
import { toPng } from 'html-to-image';
import api from '../api/axiosInstance';
import Navbar from '../components/Navbar';
import PeakForgeCertificate from '../components/PeakForgeCertificate';

export default function VerifyCertificate() {
  const { key: paramKey } = useParams();
  const navigate = useNavigate();
  const certRef = useRef(null);

  // 'key' | 'contact'
  const [searchMode, setSearchMode] = useState('key');
  const [searchKey, setSearchKey] = useState(paramKey || '');
  const [contactInput, setContactInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const [matchedList, setMatchedList] = useState([]);
  const [certData, setCertData] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const fetchVerification = async (keyToVerify) => {
    if (!keyToVerify || !keyToVerify.trim()) return;
    setLoading(true);
    setError(null);
    setCertData(null);
    setMatchedList([]);

    try {
      const formattedKey = keyToVerify.trim().toUpperCase();
      const res = await api.get(`/issued-certs/verify/${formattedKey}`);
      setCertData(res.data);
    } catch (err) {
      console.error('Verification error:', err);
      const msg = err.response?.data?.message || 'Certificate not found. Please verify that the Key / ID is typed correctly.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const fetchByContact = async (contactValue) => {
    const trimmed = (contactValue || '').trim();
    if (!trimmed) return;
    setLoading(true);
    setError(null);
    setCertData(null);
    setMatchedList([]);

    try {
      const res = await api.get(`/issued-certs/lookup?contact=${encodeURIComponent(trimmed)}`);
      const list = Array.isArray(res.data) ? res.data : [];
      if (list.length === 0) {
        setError('No issued certificates found for the provided email or phone number.');
      } else {
        setMatchedList(list);
        setCertData(list[0]);
      }
    } catch (err) {
      console.error('Lookup error:', err);
      const msg = err.response?.data?.message || 'No issued certificates found for the provided email or phone number.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (paramKey) {
      setSearchMode('key');
      setSearchKey(paramKey);
      fetchVerification(paramKey);
    }
  }, [paramKey]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchMode === 'key') {
      const val = searchKey.trim();
      if (!val) return;
      // Smart fallback: if user typed an email or pure phone digits into the Key tab, handle as contact lookup
      const digitsOnly = val.replace(/[^0-9]/g, '');
      if (val.includes('@') || (digitsOnly.length >= 7 && !val.toUpperCase().startsWith('PF-') && !val.toUpperCase().startsWith('FF-'))) {
        setSearchMode('contact');
        setContactInput(val);
        fetchByContact(val);
        return;
      }
      const keyUpper = val.toUpperCase();
      navigate(`/verify/${keyUpper}`);
      fetchVerification(keyUpper);
    } else {
      if (!contactInput.trim()) return;
      fetchByContact(contactInput);
    }
  };

  const handleCopyLink = () => {
    const key = certData?.verificationKey;
    const shareUrl = key ? `${window.location.origin}/verify/${key}` : window.location.href;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPng = async () => {
    if (!certRef.current || !certData) return;
    try {
      setDownloading(true);
      const dataUrl = await toPng(certRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#FAF6EC',
      });
      const link = document.createElement('a');
      link.download = `PeakForge-Certificate-${certData.verificationKey || 'Credential'}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('PNG download error:', err);
      // Fallback to print/Save PDF if browser restricts canvas capture
      window.print();
    } finally {
      setDownloading(false);
    }
  };

  const isRevoked = certData?.status === 'Revoked';
  const isExpired = certData?.status === 'Expired';
  const isActive = certData?.status === 'Active';

  return (
    <div className="min-h-screen bg-[#111111] text-white flex flex-col font-body selection:bg-[#E8472A] selection:text-white">
      {/* Top Navigation */}
      <div className="no-print">
        <Navbar />
      </div>

      <main className="flex-grow pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        {/* Back Link */}
        <div className="mb-8 no-print">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-[#E8472A] transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to PeakForge Academy</span>
          </Link>
        </div>

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 no-print">
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
            <span className="text-xs font-bold tracking-widest text-[#E8472A] uppercase font-display">
              PeakForge Credential Registry
            </span>
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-wide uppercase">
            VERIFY &amp; <span className="text-[#E8472A]">DOWNLOAD CERTIFICATE</span>
          </h1>
          <p className="mt-3 text-gray-400 text-sm sm:text-base leading-relaxed">
            Verify an existing Certificate ID, or look up and download your official PeakForge certificate for the first time using your registered email or phone number.
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="max-w-xl mx-auto mb-4 no-print">
          <div className="grid grid-cols-2 gap-2 p-1.5 bg-[#1A1A1A] border border-white/10 rounded-2xl">
            <button
              type="button"
              onClick={() => {
                setSearchMode('key');
                setError(null);
              }}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                searchMode === 'key'
                  ? 'bg-[#E8472A] text-white shadow-lg shadow-[#E8472A]/20'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Verify by Certificate ID</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSearchMode('contact');
                setError(null);
              }}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                searchMode === 'contact'
                  ? 'bg-[#E8472A] text-white shadow-lg shadow-[#E8472A]/20'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Download className="w-4 h-4" />
              <span>Find via Email / Phone</span>
            </button>
          </div>
        </div>

        {/* Search / Lookup Form */}
        <div className="max-w-xl mx-auto mb-12 no-print">
          <form
            onSubmit={handleSearchSubmit}
            className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-2.5 sm:p-3 shadow-2xl flex flex-col sm:flex-row gap-2.5 items-stretch"
          >
            {searchMode === 'key' ? (
              <div className="relative flex-grow">
                <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchKey}
                  onChange={(e) => setSearchKey(e.target.value.toUpperCase())}
                  placeholder="Enter Certificate ID (e.g. PF-2026A1-9F4C)"
                  className="w-full bg-[#111111] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white font-mono tracking-wider placeholder-gray-500 focus:outline-none focus:border-[#E8472A] uppercase"
                />
              </div>
            ) : (
              <div className="relative flex-grow">
                <Mail className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  placeholder="Enter registered Email or Phone (e.g. 03001234567)"
                  className="w-full bg-[#111111] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#E8472A]"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-xl bg-[#E8472A] hover:bg-[#D03B20] text-white font-display text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#E8472A]/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 shrink-0"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  <span>Searching...</span>
                </>
              ) : searchMode === 'key' ? (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verify Credential</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Find Certificate</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Format Hint */}
          {searchMode === 'key' ? (
            <div className="mt-3 text-center text-xs text-gray-400">
              <span>Example format: <span className="font-mono text-gray-300">PF-XXXXXX-XXXX</span></span>
            </div>
          ) : (
            <div className="mt-3 text-center text-xs text-gray-400">
              <span>Enter the email or phone number submitted during registration to view and download your certificate.</span>
            </div>
          )}
        </div>

        {/* Verification Error */}
        {error && (
          <div className="max-w-2xl mx-auto p-6 sm:p-8 bg-red-950/40 border border-red-500/40 rounded-3xl text-center shadow-2xl animate-in zoom-in-95 duration-200 no-print">
            <div className="w-16 h-16 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center mx-auto mb-4 text-red-400">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider">
              {searchMode === 'contact' ? 'No Certificate Found' : 'Verification Failed'}
            </h3>
            <p className="text-gray-300 text-sm mt-2 max-w-md mx-auto">{error}</p>
            <p className="text-xs text-gray-400 mt-4">
              Please double check your details or contact PeakForge Academy administration.
            </p>
          </div>
        )}

        {/* Multiple Certificates Selector (when Email / Phone matches > 1) */}
        {matchedList.length > 1 && (
          <div className="max-w-[980px] mx-auto mb-6 bg-[#1A1A1A] border border-white/10 rounded-2xl p-4 no-print">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-300 mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-[#D4AF37]" />
              <span>Found {matchedList.length} Certificates Issued to You — Select One to View / Download:</span>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {matchedList.map((item) => {
                const isSelected = certData?.verificationKey === item.verificationKey;
                return (
                  <button
                    key={item._id || item.verificationKey}
                    type="button"
                    onClick={() => setCertData(item)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#E8472A]/15 border-[#E8472A] text-white'
                        : 'bg-[#121212] border-white/10 text-gray-300 hover:border-white/30'
                    }`}
                  >
                    <p className="text-xs font-bold line-clamp-1">{item.certificateTitle}</p>
                    <div className="flex items-center justify-between gap-2 mt-1 text-[10px] text-gray-400">
                      <span className="font-mono text-[#D4AF37]">{item.verificationKey}</span>
                      <span>
                        {item.issueDate ? new Date(item.issueDate).toLocaleDateString() : ''}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Verification Result + Official Certificate Layout */}
        {certData && (
          <div className="space-y-6 animate-in zoom-in-95 duration-300">
            {/* Status Verification & Download Toolbar */}
            <div className="max-w-[980px] mx-auto bg-[#1A1A1A] border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 no-print">
              <div className="flex items-center gap-3">
                {isActive && (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Authentic &amp; Active Credential
                  </span>
                )}
                {isRevoked && (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-red-500/20 text-red-300 border border-red-500/40">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                    Revoked Certificate
                  </span>
                )}
                {isExpired && (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40">
                    <Clock className="w-4 h-4 text-amber-400" />
                    Certificate Expired
                  </span>
                )}

                <span className="text-xs text-gray-400 hidden sm:inline">
                  Verification ID: <strong className="text-[#E8472A] font-mono">{certData.verificationKey}</strong>
                </span>
              </div>

              <div className="w-full sm:w-auto grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-gray-200 transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> : <Copy className="w-3.5 h-3.5 shrink-0" />}
                  <span>{copied ? 'Link Copied!' : 'Copy Verify Link'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadPng}
                  disabled={downloading}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold uppercase tracking-wider text-white transition-colors cursor-pointer shadow-lg shadow-emerald-600/20 disabled:opacity-60"
                >
                  {downloading ? <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" /> : <Download className="w-3.5 h-3.5 shrink-0" />}
                  <span>{downloading ? 'Preparing...' : 'Download Certificate'}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-xl bg-[#E8472A] hover:bg-[#D03B20] text-xs font-bold uppercase tracking-wider text-white transition-colors cursor-pointer shadow-lg shadow-[#E8472A]/20"
                >
                  <Printer className="w-3.5 h-3.5 shrink-0" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </div>

            {/* Official Designed PeakForge Certificate */}
            <PeakForgeCertificate cert={certData} certRef={certRef} />

            {/* Digital QR Notice Bar */}
            <div className="max-w-[980px] mx-auto flex flex-wrap items-center justify-between gap-4 bg-[#1A1A1A] border border-white/10 rounded-2xl p-4 no-print text-xs text-gray-400">
              <div className="flex items-start sm:items-center gap-2.5">
                <QrCode className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5 sm:mt-0" />
                <span>Scanning the embedded QR code directs employers and athletic boards directly to this verified PeakForge Academy record.</span>
              </div>
              {certData.expiryDate && (
                <span className="text-gray-300">
                  Valid Until: <strong>{new Date(certData.expiryDate).toLocaleDateString()}</strong>
                </span>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
