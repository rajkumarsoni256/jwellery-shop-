import React, { useEffect } from 'react';
import { X, MessageSquare, Sparkles, CheckCircle2, PhoneCall } from 'lucide-react';
import { BUSINESS_INFO } from '../data/jewelleryData';

export default function LightboxModal({ item, onClose }) {
  if (!item) return null;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const handleWhatsAppEnquiry = () => {
    // Exact requirement: "Hello Dhandhal Jewellers, I am interested in your [JEWELLERY NAME]. Please share more details."
    const text = `Hello Dhandhal Jewellers, I am interested in your ${item.name}. Please share more details.`;
    window.open(`https://wa.me/918955507213?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-fadeIn">
      {/* Dark Backdrop Overlay */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-[#18181B]/75 backdrop-blur-md transition-opacity"
      />

      {/* Modal Card */}
      <div className="relative bg-[#FFFFFF] w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl border-2 border-[#C5A059]/40 z-10 flex flex-col md:flex-row max-h-[90vh]">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          aria-label="Close details"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#18181B]/80 text-[#FAF8F5] border border-[#C5A059]/40 flex items-center justify-center hover:bg-[#18181B] hover:scale-105 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Image Section */}
        <div className="w-full md:w-1/2 bg-[#FAF8F5] relative min-h-[300px] md:min-h-[450px] flex items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-[#C5A059]/20">
          <img 
            src={item.image} 
            alt={item.name} 
            className="w-full h-full object-cover object-center max-h-[450px]"
          />
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#18181B] text-[#FAF8F5] border border-[#C5A059]/40">
              {item.metal === 'gold' ? '✨ 22K Gold' : '💎 Sterling Silver'}
            </span>
          </div>
        </div>

        {/* Right Details Section */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto bg-[#FFFFFF]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold text-[#C5A059] uppercase tracking-widest">
                {item.tag} • {item.subcategory}
              </span>
            </div>

            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#18181B] mb-3 leading-snug">
              {item.name}
            </h2>

            <p className="text-xs sm:text-sm text-[#3F3F46] leading-relaxed mb-4 font-light">
              {item.description || item.shortDescription}
            </p>

            {/* Heritage Craftsmanship Guarantee Box */}
            <div className="bg-[#FAF8F5] p-4 rounded-xl border border-[#C5A059]/30 mb-5 space-y-2">
              <span className="text-xs font-heading font-bold text-[#18181B] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                Dhandhal Family Craft Assurance
              </span>
              <p className="text-[11px] text-[#3F3F46] leading-relaxed">
                Handcrafted using traditional Rajasthani goldsmithing techniques passed down through 40+ years of family experience.
              </p>
            </div>

            {/* Features List */}
            {item.features && item.features.length > 0 && (
              <div className="mb-6">
                <h4 className="text-xs font-heading font-bold uppercase tracking-wider text-[#18181B] mb-2">
                  Key Highlights:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {item.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#3F3F46]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action CTAs */}
          <div className="pt-4 border-t border-[#C5A059]/20 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleWhatsAppEnquiry}
              className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg hover:shadow-green-500/20 hover:scale-[1.02] transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              Enquire on WhatsApp
            </button>

            <a
              href="tel:8955507213"
              className="py-3 px-4 rounded-xl bg-[#18181B] text-[#FAF8F5] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-[#C5A059]/40 hover:bg-[#27272A] transition-all"
            >
              <PhoneCall className="w-4 h-4 text-[#C5A059]" />
              Call Shop
            </a>
          </div>

        </div>

      </div>
    </div>
  );
}
