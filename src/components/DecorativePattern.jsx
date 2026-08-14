import React from 'react';

/**
 * Updated Rajasthani Motif & Divider Accent Components
 * Clean White / Warm Ivory + Soft Champagne Gold + Polished Silver Theme.
 */
export function RoyalDivider({ title, subtitle, dark = false }) {
  return (
    <div className="flex flex-col items-center justify-center my-6 text-center select-none">
      {subtitle && (
        <span className={`text-xs uppercase tracking-[0.3em] font-semibold mb-1 ${dark ? 'text-[#D4AF37]' : 'text-[#C5A059]'}`}>
          {subtitle}
        </span>
      )}
      
      {title && (
        <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold tracking-wide ${dark ? 'text-[#FAF8F5]' : 'text-[#18181B]'}`}>
          {title}
        </h2>
      )}

      {/* Decorative Champagne Gold & Silver Arch Line */}
      <div className="flex items-center gap-3 mt-3">
        <div className={`h-[1px] w-12 sm:w-20 ${dark ? 'bg-gradient-to-r from-transparent to-[#D4AF37]' : 'bg-gradient-to-r from-transparent to-[#C5A059]'}`} />
        
        {/* Rajasthani Diamond Lotus Motif */}
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rotate-45 bg-[#CBD5E1] inline-block" />
          <svg className="w-5 h-5 text-[#C5A059] fill-current" viewBox="0 0 24 24">
            <path d="M12,2 L14.5,9 L22,12 L14.5,15 L12,22 L9.5,15 L2,12 L9.5,9 Z" />
          </svg>
          <span className="w-1.5 h-1.5 rotate-45 bg-[#CBD5E1] inline-block" />
        </div>

        <div className={`h-[1px] w-12 sm:w-20 ${dark ? 'bg-gradient-to-l from-transparent to-[#D4AF37]' : 'bg-gradient-to-l from-transparent to-[#C5A059]'}`} />
      </div>
    </div>
  );
}
