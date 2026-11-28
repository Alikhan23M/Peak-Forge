import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, UserCheck } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('gymAdminToken');
    setIsAdminLoggedIn(!!token);
  }, []);

  const isHomePage = location.pathname === '/';

  // Sections requested: Home, Courses, Fitness Tools, Events, Team, About Us, Contact
  const navLinks = [
    { name: 'Home', href: '/#hero' },
    { name: 'Courses', href: '/#courses' },
    { name: 'Fitness Tools', href: '/#fitness-tools' },
    { name: 'Events', href: '/#events' },
    { name: 'Team', href: '/#team' },
    { name: 'About Us', href: '/#about' },
    { name: 'Contact', href: '/#contact' },
  ];

  const handleNavClick = (e, href) => {
    if (href.startsWith('/#')) {
      if (isHomePage) {
        e.preventDefault();
        setMobileMenuOpen(false);
        const targetId = href.replace('/#', '');
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        setMobileMenuOpen(false);
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#111111]/95 backdrop-blur-md border-b border-white/10 py-3 shadow-xl'
          : 'bg-[#111111]/80 backdrop-blur-sm border-b border-white/5 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Academy Name */}
          <Link
            to="/"
            className="flex items-center gap-3 group cursor-pointer"
          >
            <img
              src="/peakforge-logo.jpg"
              alt="PeakForge Strength & Conditioning Academy Logo"
              className="w-11 h-11 rounded-full object-cover border border-[#D4AF37]/60 shadow-lg shadow-[#D4AF37]/20 group-hover:scale-105 transition-transform bg-black shrink-0"
            />
            <div className="flex flex-col">
              <span className="font-display text-xl sm:text-2xl font-bold tracking-wider text-white">
                PEAK<span className="text-[#E8472A]">FORGE</span>
              </span>
              <span className="text-[10px] tracking-widest text-[#D4AF37] -mt-1 font-body font-semibold">
                STRENGTH &amp; CONDITIONING ACADEMY
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-3.5 2xl:gap-5 shrink-0">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-[11px] 2xl:text-xs font-semibold uppercase tracking-wider text-gray-300 hover:text-[#E8472A] transition-colors relative py-1 whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <Link
              to="/portal"
              className="px-3.5 py-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-200 hover:text-white transition-all text-[11px] font-semibold uppercase tracking-wider border border-white/10 whitespace-nowrap"
            >
              Client Portal
            </Link>

            <a
              href="/#enroll"
              onClick={(e) => handleNavClick(e, '/#enroll')}
              className="px-4 py-2 rounded-full bg-[#E8472A] hover:bg-[#D03B20] text-white transition-all text-[11px] font-bold uppercase tracking-wider shadow-md shadow-[#E8472A]/20 cursor-pointer whitespace-nowrap"
            >
              Enroll Now &gt;
            </a>

            {/* ONLY visible to admin AFTER login */}
            {isAdminLoggedIn && (
              <Link
                to="/admin/dashboard"
                className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 border border-white/10 whitespace-nowrap"
              >
                <UserCheck className="w-3.5 h-3.5 text-[#E8472A]" />
                <span>Dashboard</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden text-gray-300 hover:text-white p-2"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#161616] border-b border-white/10 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-base font-medium text-gray-200 hover:text-[#E8472A] transition-colors py-1"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <Link
              to="/portal"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-200 text-sm font-semibold uppercase tracking-wider border border-white/10"
            >
              Client Portal
            </Link>

            <a
              href="/#enroll"
              onClick={(e) => handleNavClick(e, '/#enroll')}
              className="w-full text-center py-2.5 rounded-full bg-[#E8472A] text-white hover:bg-[#D03B20] text-sm font-semibold uppercase tracking-wider cursor-pointer"
            >
              Enroll Now &gt;
            </a>

            {/* ONLY visible to admin AFTER login */}
            {isAdminLoggedIn && (
              <Link
                to="/admin/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 text-sm font-semibold flex items-center justify-center gap-2 border border-white/10"
              >
                <UserCheck className="w-4 h-4 text-[#E8472A]" />
                <span>Admin Dashboard</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
