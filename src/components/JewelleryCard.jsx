import React from 'react';
import { Eye, Sparkles } from 'lucide-react';

export default function JewelleryCard({ item, onSelect }) {
  const isGold = item.metal === 'gold';

  return (
    <div 
      onClick={() => onSelect(item)}
      className="group royal-card bg-[#FFFFFF] rounded-xl overflow-hidden border border-[#C5A059]/25 flex flex-col h-full cursor-pointer relative"
    >
      {/* Image Container with Hover Zoom */}
      <div className="relative aspect-[4/3] sm:aspect-square overflow-hidden bg-[#FAF8F5]">
        <img 
          src={item.image} 
          alt={item.name} 
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        
        {/* Subtle Dark Vignette Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onSelect(item);
            }}
            className="w-full py-2.5 rounded-lg bg-[#FFFFFF] text-[#18181B] font-heading font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg hover:bg-[#FAF8F5] transition-colors"
          >
            <Eye className="w-4 h-4 text-[#C5A059]" />
            View Details
          </button>
        </div>

        {/* Top Metal Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase shadow-sm ${isGold ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-white' : 'bg-gradient-to-r from-[#F1F5F9] via-[#CBD5E1] to-[#94A3B8] text-[#18181B]'}`}>
            {isGold ? '✨ 22K Gold' : '💎 925 Silver'}
          </span>
        </div>

        <div className="absolute top-3 right-3 z-10">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#18181B]/80 text-[#FAF8F5] border border-[#C5A059]/30 backdrop-blur-sm">
            {item.tag}
          </span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex flex-col flex-grow justify-between bg-[#FFFFFF]">
        <div>
          <span className="text-[11px] font-serif-accent italic text-[#C5A059] uppercase tracking-widest block mb-1">
            {item.subcategory}
          </span>
          <h3 className="font-heading text-base font-bold text-[#18181B] group-hover:text-[#C5A059] transition-colors line-clamp-1">
            {item.name}
          </h3>
          <p className="text-xs text-[#3F3F46] line-clamp-2 mt-2 leading-relaxed font-light">
            {item.shortDescription}
          </p>
        </div>

        {/* Card Footer Action */}
        <div className="pt-4 mt-4 border-t border-[#C5A059]/15 flex items-center justify-between">
          <span className="text-[11px] text-[#71717A] font-medium flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#C5A059]" />
            Handcrafted
          </span>

          <span className="text-xs font-semibold text-[#C5A059] group-hover:translate-x-1 transition-transform flex items-center gap-1">
            Enquire <span className="text-[#18181B]">→</span>
          </span>
        </div>
      </div>
    </div>
  );
}
