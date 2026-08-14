import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall, MessageSquare, Sparkles } from 'lucide-react';
import Logo from './Logo';
import { BUSINESS_INFO } from '../data/jewelleryData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(BUSINESS_INFO.whatsappDefaultMessage);
    window.open(`https://wa.me/918955507213?text=${message}`, '_blank');
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-[#FFFFFF]/95 backdrop-blur-md shadow-md border-b border-[#C5A059]/30 py-2.5' : 'bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#C5A059]/20 py-3.5'}`}>
      
      {/* Top Heritage Info Strip */}
      <div className="hidden lg:block bg-[#18181B] text-[#FAF8F5] text-xs py-1.5 border-b border-[#C5A059]/30">
        <div className="container mx-auto flex items-center justify-between px-6">
          <span className="flex items-center gap-2 text-[#C5A059] font-serif-accent italic">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            40+ Years of Traditional Rajasthani Desi Jewellery Craftsmanship
          </span>
          <div className="flex items-center gap-6 text-[11px] font-sans">
            <a href="tel:8955507213" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 text-[#CBD5E1]">
              <PhoneCall className="w-3 h-3 text-[#C5A059]" /> Call: +91 8955507213
            </a>
            <span className="text-gray-600">|</span>
            <button onClick={handleWhatsAppClick} className="hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 text-[#25D366]">
              <MessageSquare className="w-3 h-3" /> WhatsApp: 8955507213
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Component */}
          <Link to="/" className="outline-none">
            <Logo variant="dark" size="normal" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative font-heading text-xs font-semibold tracking-widest uppercase transition-colors duration-300 py-1 ${isActive ? 'text-[#C5A059]' : 'text-[#18181B] hover:text-[#C5A059]'}`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C5A059]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={handleWhatsAppClick}
              className="relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden text-xs font-bold tracking-widest uppercase rounded-full bg-gradient-to-r from-[#D4AF37] via-[#C5A059] to-[#9A7B31] text-[#FFFFFF] shadow-md hover:shadow-lg hover:shadow-[#C5A059]/25 transition-all duration-300 active:scale-95"
            >
              <span className="relative flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5" />
                Enquire Now
              </span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={handleWhatsAppClick}
              aria-label="WhatsApp enquiry"
              className="p-2 rounded-full bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/30"
            >
              <MessageSquare className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#18181B] hover:bg-[#C5A059]/10 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF8F5] border-b border-[#C5A059]/30 px-6 py-6 transition-all animate-fadeIn">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-heading font-semibold tracking-wider uppercase py-2 border-b border-[#C5A059]/15 flex items-center justify-between ${isActive ? 'text-[#C5A059] pl-2 border-l-2 border-l-[#C5A059]' : 'text-[#18181B] hover:text-[#C5A059]'}`}
                >
                  {link.name}
                  <span className="text-[#C5A059] text-xs">›</span>
                </Link>
              );
            })}

            <div className="pt-4 flex flex-col gap-3">
              <button
                onClick={handleWhatsAppClick}
                className="w-full py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#FFFFFF] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp Direct Enquiry (8955507213)
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
