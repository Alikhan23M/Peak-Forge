import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

export default function PeakForgeCertificate({ cert, certRef }) {
  if (!cert) return null;

  const issueDateObj = cert.issueDate ? new Date(cert.issueDate) : new Date();
  const formattedIssueDate = issueDateObj.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const issueYear = issueDateObj.getFullYear();

  const verificationKey = cert.verificationKey || 'PF-PENDING';
  const origin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173';
  const verifyUrl = `${origin}/verify/${verificationKey}`;

  const isRevoked = cert.status === 'Revoked';
  const isExpired = cert.status === 'Expired';

  const headingByCategory = {
    Completion: 'CERTIFICATE OF COMPLETION',
    'Course Certification': 'CERTIFICATE OF COMPLETION / ACHIEVEMENT',
    Achievement: 'CERTIFICATE OF ACHIEVEMENT',
    Specialist: 'SPECIALIST CREDENTIAL CERTIFICATE',
    'Fitness Level': 'CERTIFICATE OF ATHLETIC PROFICIENCY',
    Competition: 'CERTIFICATE OF PARTICIPATION / EXCELLENCE',
  };

  const mainHeading = headingByCategory[cert.category] || 'CERTIFICATE OF COMPLETION / ACHIEVEMENT';

  return (
    <div className="printable-certificate-wrapper w-full flex justify-center">
      {/* Certificate Sheet (Landscape Aspect ~ 1.414 / A4) */}
      <div
        ref={certRef}
        className="printable-certificate relative w-full max-w-[980px] bg-[#FAF6EC] text-[#1A1A1A] shadow-[0_25px_70px_rgba(0,0,0,0.65)] overflow-hidden select-text"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 45%, #FFFDF8 0%, #F7F1E1 65%, #EFE6CF 100%)',
        }}
      >
        {/* Ornate Outer Patterned Border Frame (Gold & Obsidian Lattice) */}
        <div
          className="p-2.5 sm:p-3.5"
          style={{
            background:
              'repeating-linear-gradient(45deg, #161616 0px, #161616 6px, #C8921E 6px, #C8921E 12px, #2A2110 12px, #2A2110 18px)',
          }}
        >
          {/* Inner Gold Trim & Parchment Surface */}
          <div className="relative bg-[#FAF6EC] border-[3px] border-[#C8921E] p-4 sm:p-7 md:p-9 overflow-hidden">
            {/* Subtle Fine Inner Hairline Border */}
            <div className="pointer-events-none absolute inset-2 border border-[#C8921E]/45"></div>

            {/* Diagonal Corner Sash Ribbons (Top-Left & Bottom-Right matching template) */}
            <div className="pointer-events-none absolute -top-8 -left-14 w-44 h-16 bg-gradient-to-r from-[#111111] via-[#262626] to-[#111111] -rotate-45 border-b-4 border-[#D4AF37] shadow-md z-10"></div>
            <div className="pointer-events-none absolute -top-5 -left-14 w-44 h-3 bg-gradient-to-r from-[#A67814] via-[#F0CE6D] to-[#A67814] -rotate-45 z-10"></div>

            <div className="pointer-events-none absolute -bottom-8 -right-14 w-44 h-16 bg-gradient-to-r from-[#111111] via-[#262626] to-[#111111] -rotate-45 border-t-4 border-[#D4AF37] shadow-md z-10"></div>
            <div className="pointer-events-none absolute -bottom-5 -right-14 w-44 h-3 bg-gradient-to-r from-[#A67814] via-[#F0CE6D] to-[#A67814] -rotate-45 z-10"></div>

            {/* Center Background Watermark Crest */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.055]">
              <img
                src="/peakforge-logo.jpg"
                alt=""
                className="w-72 h-72 sm:w-96 sm:h-96 rounded-full object-cover grayscale"
              />
            </div>

            {/* Revoked / Expired Stamp Overlay */}
            {(isRevoked || isExpired) && (
              <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
                <div className="px-10 py-3 border-4 border-red-700/80 text-red-700/85 font-cert-serif text-3xl sm:text-5xl font-extrabold uppercase tracking-widest -rotate-12 bg-white/80 backdrop-blur-[1px] rounded-xl shadow-lg">
                  {isRevoked ? 'REVOKED' : 'EXPIRED'}
                </div>
              </div>
            )}

            {/* ──────────────────────────────────────────────────────────── */}
            {/* TOP HEADER BAND: Academy Crest | Center Lockup | QR Code     */}
            {/* ──────────────────────────────────────────────────────────── */}
            <div className="relative z-20 flex flex-col sm:flex-row items-center justify-between gap-4 pb-3">
              {/* Top-Left: Academy Logo Seal */}
              <div className="flex items-center gap-2.5 sm:w-56">
                <img
                  src="/peakforge-logo.jpg"
                  alt="PeakForge Strength & Conditioning Academy"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-[#C8921E] shadow-md bg-black shrink-0"
                />
                <div className="text-left leading-tight">
                  <span className="font-cert-serif text-xs sm:text-sm font-extrabold text-[#141414] tracking-wider block">
                    PEAKFORGE
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-bold text-[#8A5A00] uppercase tracking-wider block">
                    S&amp;C Academy
                  </span>
                  <span className="text-[8px] sm:text-[9px] text-gray-600 font-medium block mt-0.5">
                    Swabi, Pakistan
                  </span>
                </div>
              </div>

              {/* Top-Center: Institutional Name & Motto */}
              <div className="text-center flex-1">
                <span className="font-cert-serif text-sm sm:text-base md:text-lg font-extrabold text-[#141414] tracking-widest uppercase block">
                  PEAKFORGE ACADEMY
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-[#8A5A00] uppercase tracking-[0.18em] block">
                  Strength &amp; Conditioning Institute
                </span>
                <div className="w-32 h-[1.5px] bg-gradient-to-r from-transparent via-[#C8921E] to-transparent mx-auto my-1"></div>
                <span className="text-[9px] sm:text-[10px] italic font-cert-playfair text-gray-700 tracking-wider">
                  Train &bull; Perform &bull; Transform
                </span>
              </div>

              {/* Top-Right: Verification QR Code & Special Verification Code */}
              <div className="flex flex-col items-center sm:items-end sm:w-56">
                <div className="bg-white p-1.5 rounded-lg border-2 border-[#C8921E] shadow-sm flex flex-col items-center">
                  <QRCodeSVG
                    value={verifyUrl}
                    size={68}
                    level="M"
                    bgColor="#FFFFFF"
                    fgColor="#141414"
                  />
                  <span className="text-[7px] font-bold uppercase tracking-widest text-[#141414] mt-1">
                    Scan to Verify
                  </span>
                </div>
                <span className="mt-1 font-mono text-[9px] sm:text-[10px] font-bold text-[#8A5A00] tracking-wider">
                  ID: {verificationKey}
                </span>
              </div>
            </div>

            {/* ──────────────────────────────────────────────────────────── */}
            {/* MAIN CERTIFICATE TITLE & GOLD RIBBON BANNER                  */}
            {/* ──────────────────────────────────────────────────────────── */}
            <div className="relative z-20 text-center mt-1 sm:mt-2">
              <h2 className="font-cert-serif text-xl sm:text-2xl md:text-[28px] font-extrabold text-[#141414] tracking-[0.06em] uppercase leading-tight">
                {mainHeading}
              </h2>

              {/* Metallic Gold Ribbon Banner */}
              <div className="relative inline-block mt-2.5 px-8 sm:px-14 py-1.5 bg-gradient-to-r from-[#9B6D12] via-[#E6C05A] to-[#9B6D12] text-[#141414] shadow-md">
                {/* Left & right subtle ribbon notch illusion */}
                <span className="hidden sm:block absolute left-0 top-0 bottom-0 w-3 bg-[#FAF6EC]" style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }}></span>
                <span className="hidden sm:block absolute right-0 top-0 bottom-0 w-3 bg-[#FAF6EC]" style={{ clipPath: 'polygon(100% 0, 0 50%, 100% 100%)' }}></span>
                <span className="font-cert-serif text-xs sm:text-sm md:text-base font-extrabold tracking-[0.14em] uppercase">
                  PEAKFORGE STRENGTH &amp; CONDITIONING ACADEMY
                </span>
              </div>

              {/* Year Display with Flanking Gold Rules */}
              <div className="flex items-center justify-center gap-4 mt-2.5 max-w-md mx-auto">
                <div className="flex-1 h-[1.5px] bg-gradient-to-r from-transparent to-[#C8921E]"></div>
                <span className="font-cert-serif text-xl sm:text-2xl font-extrabold text-[#141414] tracking-widest">
                  {issueYear}
                </span>
                <div className="flex-1 h-[1.5px] bg-gradient-to-l from-transparent to-[#C8921E]"></div>
              </div>
            </div>

            {/* ──────────────────────────────────────────────────────────── */}
            {/* CENTER BODY WITH SIDE GRAPHICS, RECIPIENT & COURSE DETAILS    */}
            {/* ──────────────────────────────────────────────────────────── */}
            <div className="relative z-20 grid grid-cols-1 md:grid-cols-12 items-center gap-3 my-3 sm:my-4">
              {/* Left Side Graphic: Dynamic Athletic Silhouette */}
              <div className="hidden md:flex md:col-span-2 flex-col items-center justify-center opacity-90">
                <svg viewBox="0 0 120 120" className="w-24 h-24 text-[#141414]" fill="none">
                  {/* Motion Swooshes */}
                  <path d="M12 95 C 5 65, 25 32, 65 25" stroke="#C8921E" strokeWidth="3.5" strokeLinecap="round" />
                  <path d="M22 104 C 18 76, 35 45, 75 36" stroke="#141414" strokeWidth="3" strokeLinecap="round" />
                  {/* Stylized Barbell Lifter / Athlete */}
                  <circle cx="62" cy="34" r="8" fill="#141414" />
                  <path d="M58 43 L50 67 L35 88 L42 92 L57 73 L69 92 L76 88 L64 64 L71 48 Z" fill="#141414" />
                  {/* Barbell overhead / grip */}
                  <line x1="30" y1="50" x2="96" y2="38" stroke="#C8921E" strokeWidth="3" strokeLinecap="round" />
                  <rect x="25" y="42" width="6" height="16" rx="1.5" fill="#141414" transform="rotate(-10 28 50)" />
                  <rect x="94" y="30" width="6" height="16" rx="1.5" fill="#141414" transform="rotate(-10 97 38)" />
                </svg>
              </div>

              {/* Center Recipient & Course Text */}
              <div className="md:col-span-8 text-center px-2 space-y-2">
                <p className="font-cert-playfair text-xs sm:text-sm text-gray-700 font-medium">
                  This is to certify that
                </p>

                {/* Recipient Script Name */}
                <div className="pt-0.5 pb-1">
                  <h3 className="font-cert-script normal-case tracking-normal text-4xl sm:text-5xl md:text-[54px] text-[#141414] leading-none px-2">
                    {cert.clientName}
                  </h3>
                  <div className="w-3/4 max-w-md h-[1.5px] bg-gradient-to-r from-transparent via-[#C8921E] to-transparent mx-auto mt-2"></div>
                </div>

                <p className="font-cert-playfair text-xs sm:text-sm text-gray-700 pt-1">
                  has successfully completed the accredited course / qualification
                </p>

                {/* Course Title */}
                <h4 className="font-cert-playfair normal-case tracking-normal text-base sm:text-lg md:text-xl font-bold text-[#8A5A00] leading-snug max-w-xl mx-auto">
                  {cert.certificateTitle}
                </h4>

                {/* Course Code & Duration (if provided) */}
                {(cert.courseCode || cert.courseDuration) && (
                  <div className="inline-flex flex-col sm:flex-row flex-wrap items-center justify-center gap-1 sm:gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#141414] bg-[#C8921E]/15 border border-[#C8921E]/40 px-3.5 py-1 sm:py-0.5 rounded-xl sm:rounded-full max-w-full">
                    {cert.courseCode && <span>Course Code: {cert.courseCode}</span>}
                    {cert.courseCode && cert.courseDuration && <span className="hidden sm:inline">&bull;</span>}
                    {cert.courseDuration && <span>Duration: {cert.courseDuration}</span>}
                  </div>
                )}

                {/* Course Completion Details */}
                <p className="font-cert-playfair text-[11px] sm:text-xs text-gray-700 leading-relaxed max-w-lg mx-auto">
                  {cert.description ||
                    'in recognition of dedication, practical biomechanics mastery, and excellence in strength and conditioning performance.'}
                </p>

                {/* Academy Motto Highlight */}
                <p className="font-cert-playfair italic font-bold text-xs sm:text-sm text-[#8A5A00] pt-1 tracking-wide">
                  Train &nbsp;|&nbsp; Perform &nbsp;|&nbsp; Transform
                </p>
              </div>

              {/* Right Side Graphic: Tilted Calligraphic Motto */}
              <div className="hidden md:flex md:col-span-2 flex-col items-center justify-center">
                <div className="-rotate-6 text-center leading-tight">
                  <span className="font-cert-playfair italic font-bold text-base text-[#141414] block">
                    Strength
                  </span>
                  <span className="font-cert-playfair italic font-bold text-base text-[#8A5A00] block">
                    Builds
                  </span>
                  <span className="font-cert-playfair italic font-bold text-base text-[#141414] block">
                    Stronger
                  </span>
                  <span className="font-cert-playfair italic font-bold text-base text-[#8A5A00] block">
                    Athletes
                  </span>
                  <div className="w-16 h-1 bg-gradient-to-r from-[#C8921E] to-[#141414] rounded-full mx-auto mt-1.5"></div>
                </div>
              </div>
            </div>

            {/* ──────────────────────────────────────────────────────────── */}
            {/* BOTTOM FOOTER ROW: Issue Date & Code | Gold Seal | Signature  */}
            {/* ──────────────────────────────────────────────────────────── */}
            <div className="relative z-20 grid grid-cols-1 sm:grid-cols-3 items-end gap-4 pt-3 mt-2">
              {/* Left: Issue Date, Campus, Special Verification Code */}
              <div className="text-center sm:text-left space-y-1">
                <div className="inline-flex sm:flex items-baseline gap-2 border-b border-[#141414]/40 pb-1 max-w-[230px]">
                  <span className="font-cert-playfair font-bold text-xs text-[#141414]">Date:</span>
                  <span className="font-cert-playfair font-semibold text-xs sm:text-sm text-[#141414]">
                    {formattedIssueDate}
                  </span>
                </div>
                <p className="text-[10px] sm:text-[11px] font-medium text-gray-700">
                  Panjpir, Swabi, Pakistan
                </p>
                <div className="inline-block bg-[#141414] text-[#E6C05A] font-mono text-[10px] font-bold px-2.5 py-0.5 rounded border border-[#C8921E] whitespace-nowrap">
                  VERIFY CODE: {verificationKey}
                </div>
              </div>

              {/* Center: Embossed Gold Rosette Seal with Ribbons */}
              <div className="flex justify-center">
                <svg viewBox="0 0 110 120" className="w-20 h-22 sm:w-24 sm:h-26 drop-shadow-md">
                  {/* Hanging Ribbons */}
                  <polygon points="38,72 52,72 44,114 35,105 26,112" fill="#1A1A1A" stroke="#C8921E" strokeWidth="1.5" />
                  <polygon points="58,72 72,72 84,112 75,105 66,114" fill="#1A1A1A" stroke="#C8921E" strokeWidth="1.5" />
                  {/* Scalloped Gold Medal */}
                  <circle cx="55" cy="48" r="34" fill="url(#goldSealGrad)" stroke="#8A6010" strokeWidth="2" />
                  <circle cx="55" cy="48" r="28" fill="none" stroke="#FFF4C2" strokeWidth="1.2" strokeDasharray="3 2" />
                  <circle cx="55" cy="48" r="22" fill="#141414" stroke="#E5C158" strokeWidth="1.5" />
                  {/* Monogram PF inside seal */}
                  <text
                    x="55"
                    y="53"
                    textAnchor="middle"
                    fill="#E5C158"
                    fontSize="16"
                    fontWeight="800"
                    fontFamily="Cinzel, Georgia, serif"
                  >
                    PF
                  </text>
                  <text
                    x="55"
                    y="64"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="5.5"
                    fontWeight="700"
                    letterSpacing="1"
                  >
                    VERIFIED
                  </text>
                  <defs>
                    <linearGradient id="goldSealGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#F4DA7A" />
                      <stop offset="50%" stopColor="#C8921E" />
                      <stop offset="100%" stopColor="#8A6010" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Right: Signature & Authorized Signatory */}
              <div className="text-center sm:text-right flex flex-col items-center sm:items-end">
                {/* Stylized Vector Signature */}
                <svg viewBox="0 0 180 48" className="w-36 h-10 -mb-1 text-[#1B315E]" fill="none">
                  <path
                    d="M14 36 C 22 12, 34 10, 28 34 C 24 44, 42 18, 52 24 C 58 28, 48 36, 62 30 C 74 24, 78 14, 74 34 C 72 42, 88 22, 98 28 C 106 32, 118 20, 134 26 C 146 30, 158 24, 168 25"
                    stroke="#1D3557"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="w-48 border-t border-[#141414]/60 pt-1 text-center">
                  <span className="font-cert-playfair font-bold text-xs sm:text-sm text-[#141414] block">
                    Coach Niqab Ali
                  </span>
                  <span className="text-[10px] font-semibold text-gray-700 uppercase tracking-wider block">
                    Founder &amp; Head Director
                  </span>
                  <span className="text-[9px] text-[#8A5A00] font-bold uppercase tracking-wider block">
                    PeakForge S&amp;C Academy
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
