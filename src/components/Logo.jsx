import React from 'react';

/**
 * Updated Dhandhal Jewellers Logo Component
 * White, Soft Champagne Gold, Polished Silver & Dark Charcoal theme.
 */
export default function Logo({ variant = 'dark', size = 'normal' }) {
  const isDarkVariant = variant === 'light'; // variant === 'light' means rendered on dark header/footer

  const logoHeight = size === 'large' ? 'h-14 sm:h-16' : size === 'small' ? 'h-9 sm:h-10' : 'h-11 sm:h-12';
  const textSize = size === 'large' ? 'text-2xl sm:text-3xl' : size === 'small' ? 'text-lg' : 'text-xl sm:text-2xl';
  const subtextSize = size === 'large' ? 'text-xs tracking-[0.35em]' : size === 'small' ? 'text-[9px] tracking-[0.25em]' : 'text-[10px] sm:text-[11px] tracking-[0.3em]';

  return (
    <div className="flex items-center gap-3 group cursor-pointer select-none">
      {/* Emblem Icon with Soft Gold & Polished Silver Borders */}
      <div className={`relative ${logoHeight} aspect-square flex items-center justify-center rounded-full p-1.5 transition-transform duration-500 group-hover:scale-105 ${isDarkVariant ? 'bg-[#18181B] border border-[#C5A059]/60 shadow-md' : 'bg-[#FFFFFF] border border-[#C5A059]/50 shadow-sm'}`}>
        <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
          {/* Outer Silver Accent Circle */}
          <circle cx="50" cy="50" r="46" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
          
          {/* Inner Champagne Gold Jharokha Arch */}
          <path d="M50,14 C32,14 20,28 20,52 C20,76 34,84 50,84 C66,84 80,76 80,52 C80,28 68,14 50,14 Z" fill="none" stroke="#C5A059" strokeWidth="2.5" />
          
          {/* Top Royal Crown Accent */}
          <path d="M50,12 L54,20 L62,16 L58,24 L68,24 L60,30 L50,25 L40,30 L32,24 L42,24 L38,16 L46,20 Z" fill="#D4AF37" />

          {/* Central Monogram 'D' */}
          <text x="50" y="64" textAnchor="middle" fontSize="30" fontFamily="Cinzel, serif" fontWeight="bold" fill={isDarkVariant ? "#FAF8F5" : "#18181B"}>
            D
          </text>
          
          {/* Silver Pearl Drops Accent */}
          <circle cx="50" cy="78" r="3" fill="#CBD5E1" />
          <circle cx="40" cy="76" r="2" fill="#C5A059" />
          <circle cx="60" cy="76" r="2" fill="#C5A059" />
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col">
        <span className={`font-heading ${textSize} font-bold tracking-wider leading-none ${isDarkVariant ? 'text-[#FAF8F5]' : 'text-[#18181B]'}`}>
          DHANDHAL
        </span>
        <span className={`font-heading ${subtextSize} font-semibold uppercase leading-tight mt-0.5 ${isDarkVariant ? 'text-[#D4AF37]' : 'text-[#C5A059]'}`}>
          JEWELLERS
        </span>
        <span className={`text-[8px] tracking-[0.2em] font-serif-accent italic opacity-75 ${isDarkVariant ? 'text-[#CBD5E1]' : 'text-[#71717A]'}`}>
          ESTD. 1986 • RAJASTHAN
        </span>
      </div>
    </div>
  );
}
