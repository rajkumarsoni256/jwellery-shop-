import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, Mail, MapPin, Clock, ShieldCheck, Heart } from 'lucide-react';
import Logo from './Logo';
import { BUSINESS_INFO } from '../data/jewelleryData';

export default function Footer() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(BUSINESS_INFO.whatsappDefaultMessage);
    window.open(`https://wa.me/918955507213?text=${message}`, '_blank');
  };

  return (
    <footer className="bg-[#18181B] text-[#FAF8F5] border-t-2 border-[#C5A059]/40 relative overflow-hidden">
      {/* Background Subtle Pattern */}
      <div className="absolute inset-0 rajasthani-dark-pattern opacity-20 pointer-events-none" />

      {/* Main Footer Container */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-[#CBD5E1]/20">
          
          {/* Column 1: Brand & Heritage Story */}
          <div className="space-y-5">
            <Logo variant="light" size="large" />
            
            <p className="text-sm font-serif-accent italic text-[#C5A059] leading-relaxed pt-2">
              "Traditional Rajasthani Craftsmanship Since Generations."
            </p>
            
            <p className="text-xs text-[#CBD5E1]/80 leading-relaxed">
              For over 40 years, Dhandhal Jewellers has preserved authentic Rajasthani Desi jewellery techniques in pure gold and sterling silver. Built on trust, hard work, and family craftsmanship.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button 
                onClick={handleWhatsAppClick}
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-[#25D366]/20 border border-[#25D366]/50 flex items-center justify-center text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
              
              {/* Instagram SVG */}
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] hover:bg-[#C5A059] hover:text-[#18181B] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              {/* Facebook SVG */}
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] hover:bg-[#C5A059] hover:text-[#18181B] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-heading text-base font-bold text-[#C5A059] tracking-widest uppercase pb-2 border-b border-[#C5A059]/30 inline-block">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs text-[#CBD5E1]">
              <li>
                <Link to="/" className="hover:text-[#C5A059] transition-colors flex items-center gap-2">
                  <span className="text-[#C5A059]">◆</span> Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#C5A059] transition-colors flex items-center gap-2">
                  <span className="text-[#C5A059]">◆</span> About Us
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#C5A059] transition-colors flex items-center gap-2">
                  <span className="text-[#C5A059]">◆</span> Jewellery Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C5A059] transition-colors flex items-center gap-2">
                  <span className="text-[#C5A059]">◆</span> Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Jewellery Collections */}
          <div className="space-y-4">
            <h3 className="font-heading text-base font-bold text-[#C5A059] tracking-widest uppercase pb-2 border-b border-[#C5A059]/30 inline-block">
              Jewellery Directory
            </h3>
            <ul className="space-y-2.5 text-xs text-[#CBD5E1]">
              <li>
                <Link to="/gallery?category=mens" className="hover:text-[#C5A059] transition-colors flex items-center gap-2">
                  <span className="text-[#C5A059]">◆</span> Men's Jewellery
                </Link>
              </li>
              <li>
                <Link to="/gallery?category=womens" className="hover:text-[#C5A059] transition-colors flex items-center gap-2">
                  <span className="text-[#C5A059]">◆</span> Women's Jewellery
                </Link>
              </li>
              <li>
                <Link to="/gallery?metal=gold" className="hover:text-[#C5A059] transition-colors flex items-center gap-2">
                  <span className="text-[#C5A059]">◆</span> Gold Jewellery
                </Link>
              </li>
              <li>
                <Link to="/gallery?metal=silver" className="hover:text-[#C5A059] transition-colors flex items-center gap-2">
                  <span className="text-[#CBD5E1]">◆</span> Silver Jewellery
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="space-y-4">
            <h3 className="font-heading text-base font-bold text-[#C5A059] tracking-widest uppercase pb-2 border-b border-[#C5A059]/30 inline-block">
              Direct Contact
            </h3>
            <ul className="space-y-3 text-xs text-[#CBD5E1]">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Phone: +91 8955507213</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>WhatsApp: +91 8955507213</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>{BUSINESS_INFO.email}</span>
              </li>
              <li className="flex items-start gap-3 pt-1 text-[#C5A059]">
                <Clock className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.openingHours}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#CBD5E1]/60 gap-4">
          <p>© 2026 Dhandhal Jewellers. All Rights Reserved.</p>
          <div className="flex items-center gap-2 text-[11px]">
            <span>Handcrafted with</span>
            <Heart className="w-3.5 h-3.5 text-[#C5A059] fill-current" />
            <span>& Rajasthani Heritage</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
