import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Award, ShieldCheck, Hammer, Gem, Users, ArrowRight } from 'lucide-react';
import { RoyalDivider } from '../components/DecorativePattern';

export default function Home() {
  return (
    <div className="space-y-0 overflow-hidden">

      {/* ==================================================
          1. HERO SECTION (White / Warm Ivory + Champagne Gold + Silver)
         ================================================== */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 bg-[#FAF8F5] text-[#18181B] overflow-hidden">
        
        {/* Subtle Background Pattern & Soft Gradient Overlay */}
        <div className="absolute inset-0 z-0 opacity-40 rajasthani-pattern-bg" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF]/90 via-[#FAF8F5]/95 to-[#F4EFEB] z-0" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl">
          
          {/* Heritage Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFFFF] border border-[#C5A059]/40 shadow-sm mb-6 animate-fadeIn">
            <Sparkles className="w-4 h-4 text-[#C5A059]" />
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#C5A059]">
              40+ Years of Family Heritage
            </span>
          </div>

          {/* Main Brand Title */}
          <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-wider leading-tight text-[#18181B] mb-4">
            DHANDHAL <span className="gold-gradient-text">JEWELLERS</span>
          </h1>

          {/* Subtitle */}
          <p className="font-serif-accent text-xl sm:text-2xl md:text-3xl italic text-[#C5A059] mb-6 max-w-3xl mx-auto font-normal">
            "Traditional Rajasthani Craftsmanship, Handcrafted With Heritage"
          </p>

          {/* Supporting Text */}
          <p className="text-sm sm:text-base text-[#3F3F46] max-w-2xl mx-auto leading-relaxed mb-10 font-light">
            Specialists in traditional Rajasthani Desi jewellery, handcrafted with generations of experience and timeless craftsmanship.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/gallery"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#C5A059] to-[#9A7B31] text-white font-heading font-bold text-xs uppercase tracking-widest shadow-lg hover:shadow-[#C5A059]/30 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <span>Explore Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#FFFFFF] border-2 border-[#C5A059] text-[#18181B] font-heading font-bold text-xs uppercase tracking-widest hover:bg-[#C5A059]/10 transition-all duration-300 flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Contact Us</span>
            </Link>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 opacity-60">
          <span className="text-[10px] tracking-widest uppercase text-[#C5A059]">Scroll</span>
          <div className="w-4 h-7 border-2 border-[#C5A059] rounded-full flex justify-center p-1">
            <div className="w-1 h-1.5 bg-[#C5A059] rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ==================================================
          STATS HIGHLIGHT BAR (Slate Dark Charcoal + Silver & Champagne Gold)
         ================================================== */}
      <section className="bg-[#18181B] text-[#FAF8F5] border-y-2 border-[#C5A059]/40 py-8 relative z-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            
            <div className="p-4 border-r border-[#CBD5E1]/15 last:border-r-0">
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-[#C5A059]">
                40+
              </div>
              <div className="text-xs uppercase tracking-wider text-[#CBD5E1] mt-1 font-medium">
                Years of Experience
              </div>
            </div>

            <div className="p-4 border-r border-[#CBD5E1]/15 last:border-r-0">
              <div className="font-heading text-2xl sm:text-3xl font-bold text-[#FAF8F5]">
                Handcrafted
              </div>
              <div className="text-xs uppercase tracking-wider text-[#CBD5E1] mt-1 font-medium">
                Traditional Jewellery
              </div>
            </div>

            <div className="p-4 border-r border-[#CBD5E1]/15 last:border-r-0">
              <div className="font-heading text-2xl sm:text-3xl font-bold text-[#C5A059]">
                Gold & Silver
              </div>
              <div className="text-xs uppercase tracking-wider text-[#CBD5E1] mt-1 font-medium">
                Authentic Collections
              </div>
            </div>

            <div className="p-4">
              <div className="font-heading text-2xl sm:text-3xl font-bold text-[#FAF8F5]">
                Traditional
              </div>
              <div className="text-xs uppercase tracking-wider text-[#CBD5E1] mt-1 font-medium">
                Rajasthani Designs
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==================================================
          2. ABOUT US SECTION
         ================================================== */}
      <section id="about" className="py-20 bg-[#FAF8F5] relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <RoyalDivider title="About Dhandhal Jewellers" subtitle="Our Legacy & Craft" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-12">
            
            {/* Visual Image Box */}
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-[#C5A059] via-[#CBD5E1] to-[#D4AF37] rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500" />
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#C5A059]/40 shadow-xl aspect-[4/3]">
                <img 
                  src="/src/assets/images/heritage/artisan_craftsman.jpg" 
                  alt="Master Goldsmith at Dhandhal Jewellers Workshop" 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#18181B] via-[#18181B]/80 to-transparent p-6 text-[#FAF8F5]">
                  <span className="text-xs font-bold text-[#C5A059] uppercase tracking-widest block">
                    Authentic Family Workshop
                  </span>
                  <span className="font-serif-accent text-sm italic text-[#CBD5E1]">
                    "Every ornament carries four decades of dedication and hard work."
                  </span>
                </div>
              </div>
            </div>

            {/* Story Text Content */}
            <div className="space-y-6 text-[#3F3F46]">
              <p className="text-base sm:text-lg leading-relaxed font-light">
                For over <strong className="text-[#18181B]">40 years</strong>, <strong className="text-[#18181B]">Dhandhal Jewellers</strong> has been dedicated to the art of traditional Rajasthani Desi jewellery. Our journey is built on craftsmanship, trust and a deep connection with our heritage.
              </p>

              <p className="text-sm sm:text-base leading-relaxed font-light">
                Every piece is carefully crafted by hand, preserving the traditional designs and techniques that have been passed down through generations.
              </p>

              <p className="text-sm sm:text-base leading-relaxed font-light">
                From traditional men's jewellery to elegant women's jewellery, we create timeless pieces in both gold and silver, combining traditional Rajasthani artistry with quality craftsmanship.
              </p>

              {/* Core Pillars */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#C5A059]/25">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#18181B] text-[#C5A059] flex items-center justify-center shrink-0">
                    <Hammer className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-[#18181B] uppercase tracking-wider">
                    Handmade Craft
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#18181B] text-[#C5A059] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-[#18181B] uppercase tracking-wider">
                    Uncompromising Trust
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-widest text-[#18181B] hover:text-[#C5A059] transition-colors"
                >
                  <span>Read Full Family Story</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                </Link>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ==================================================
          3. HERITAGE / CRAFTSMANSHIP SECTION
         ================================================== */}
      <section className="py-20 bg-[#FFFFFF] border-y border-[#C5A059]/25 relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <RoyalDivider title="Our Craft. Our Heritage." subtitle="Centuries of Artistry" />

          <p className="text-center max-w-2xl mx-auto text-sm sm:text-base text-[#3F3F46] mb-14 leading-relaxed font-light">
            Our jewellery is lovingly handmade and inspired by authentic Rajasthani designs. We take immense pride in preserving traditional hand-crafting methods.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="bg-[#FAF8F5] p-8 rounded-2xl border border-[#C5A059]/30 hover:border-[#C5A059] transition-all duration-300 hover:-translate-y-2 group shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#18181B] text-[#C5A059] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Hammer className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-base font-bold text-[#18181B] mb-2">
                Handmade Craftsmanship
              </h3>
              <p className="text-xs text-[#3F3F46] leading-relaxed font-light">
                Forged and detailed meticulously by master artisans without modern industrial mass production.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#FAF8F5] p-8 rounded-2xl border border-[#C5A059]/30 hover:border-[#C5A059] transition-all duration-300 hover:-translate-y-2 group shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#18181B] text-[#C5A059] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-base font-bold text-[#18181B] mb-2">
                Rajasthani Heritage
              </h3>
              <p className="text-xs text-[#3F3F46] leading-relaxed font-light">
                Authentic Aad, Hasli, Kundan, and Marwari motifs celebrating royal Desert heritage.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#FAF8F5] p-8 rounded-2xl border border-[#C5A059]/30 hover:border-[#C5A059] transition-all duration-300 hover:-translate-y-2 group shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#18181B] text-[#C5A059] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Gem className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-base font-bold text-[#18181B] mb-2">
                Gold & Silver Jewellery
              </h3>
              <p className="text-xs text-[#3F3F46] leading-relaxed font-light">
                Exquisite creations in pure 22K gold and solid 925 sterling silver tailored for royal occasions.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-[#FAF8F5] p-8 rounded-2xl border border-[#C5A059]/30 hover:border-[#C5A059] transition-all duration-300 hover:-translate-y-2 group shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#18181B] text-[#C5A059] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-base font-bold text-[#18181B] mb-2">
                Generations of Experience
              </h3>
              <p className="text-xs text-[#3F3F46] leading-relaxed font-light">
                Four decades of continuous family dedication ensuring every customer receives genuine authenticity.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ==================================================
          4. FEATURED COLLECTION SECTION
         ================================================== */}
      <section className="py-20 bg-[#FAF8F5]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <RoyalDivider title="Explore Our Jewellery" subtitle="Curated Traditional Categories" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            
            {/* Category Card 1: Men's Jewellery */}
            <div className="group relative rounded-2xl overflow-hidden border-2 border-[#C5A059]/30 shadow-xl aspect-[16/10] bg-[#18181B]">
              <img 
                src="/src/assets/images/men/mens_hero.jpg" 
                alt="Men's Traditional Jewellery" 
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-[#18181B]/40 to-transparent p-8 flex flex-col justify-end">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A059] mb-1">
                  Authentic Heritage
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#FAF8F5] mb-3">
                  Men's Jewellery
                </h3>
                <p className="text-xs text-[#CBD5E1] mb-6 max-w-md line-clamp-2 font-light">
                  Traditional gold and silver Kada, heavy link chains, royal Kundan signet rings, and classic bracelets.
                </p>
                <div>
                  <Link
                    to="/gallery?category=mens"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FAF8F5] text-[#18181B] font-heading font-bold text-xs uppercase tracking-wider hover:bg-[#C5A059] hover:text-white transition-colors shadow-lg"
                  >
                    <span>View Collection</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Category Card 2: Women's Jewellery */}
            <div className="group relative rounded-2xl overflow-hidden border-2 border-[#C5A059]/30 shadow-xl aspect-[16/10] bg-[#18181B]">
              <img 
                src="/src/assets/images/hero/hero_background.jpg" 
                alt="Women's Traditional Rajasthani Jewellery" 
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-[#18181B]/40 to-transparent p-8 flex flex-col justify-end">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A059] mb-1">
                  Rajwadi Elegance
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#FAF8F5] mb-3">
                  Women's Jewellery
                </h3>
                <p className="text-xs text-[#CBD5E1] mb-6 max-w-md line-clamp-2 font-light">
                  Traditional Rajasthani Aad, Hasli, Ghungroo Payal, Mangalsutra, Bajuban, and Hathpan ring sets.
                </p>
                <div>
                  <Link
                    to="/gallery?category=womens"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FAF8F5] text-[#18181B] font-heading font-bold text-xs uppercase tracking-wider hover:bg-[#C5A059] hover:text-white transition-colors shadow-lg"
                  >
                    <span>View Collection</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==================================================
          5. WHY CHOOSE US
         ================================================== */}
      <section className="py-20 bg-[#FFFFFF] border-y border-[#C5A059]/25">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <RoyalDivider title="Why Choose Dhandhal Jewellers?" subtitle="The Mark of Trust" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            
            <div className="p-6 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/30 flex items-start gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#18181B] text-[#C5A059] flex items-center justify-center shrink-0 mt-1">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading text-base font-bold text-[#18181B] mb-1">
                  40+ Years of Experience
                </h4>
                <p className="text-xs text-[#3F3F46] leading-relaxed font-light">
                  Decades of unblemished service delivering traditional purity and genuine Indian goldsmithing expertise.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/30 flex items-start gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#18181B] text-[#C5A059] flex items-center justify-center shrink-0 mt-1">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading text-base font-bold text-[#18181B] mb-1">
                  Traditional Rajasthani Craftsmanship
                </h4>
                <p className="text-xs text-[#3F3F46] leading-relaxed font-light">
                  Specializing in authentic Desi designs including Meenakari, Kundan, and intricate filigree work.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/30 flex items-start gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#18181B] text-[#C5A059] flex items-center justify-center shrink-0 mt-1">
                <Hammer className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading text-base font-bold text-[#18181B] mb-1">
                  Handmade Jewellery
                </h4>
                <p className="text-xs text-[#3F3F46] leading-relaxed font-light">
                  Every ornament is crafted by skilled hand artisans preserving traditional techniques passed through generations.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/30 flex items-start gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#18181B] text-[#C5A059] flex items-center justify-center shrink-0 mt-1">
                <Gem className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading text-base font-bold text-[#18181B] mb-1">
                  Gold & Silver Collections
                </h4>
                <p className="text-xs text-[#3F3F46] leading-relaxed font-light">
                  Extensive variety in 22K hallmarked gold and pure 925 sterling silver for every family milestone.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/30 flex items-start gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#18181B] text-[#C5A059] flex items-center justify-center shrink-0 mt-1">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading text-base font-bold text-[#18181B] mb-1">
                  Trusted Family Business
                </h4>
                <p className="text-xs text-[#3F3F46] leading-relaxed font-light">
                  We value long-term personal relationships with families, built on honesty and authentic word of mouth.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/30 flex items-start gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-[#18181B] text-[#C5A059] flex items-center justify-center shrink-0 mt-1">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading text-base font-bold text-[#18181B] mb-1">
                  Traditional Designs
                </h4>
                <p className="text-xs text-[#3F3F46] leading-relaxed font-light">
                  Timeless aesthetic patterns that remain forever stylish, cultural, and deeply meaningful.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==================================================
          6. CALL TO ACTION (CTA)
         ================================================== */}
      <section className="py-20 bg-[#18181B] text-[#FAF8F5] relative text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-3xl">
          
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C5A059] block mb-2">
            Heritage Jewellery Experience
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FAF8F5] mb-4">
            Looking for Traditional Rajasthani Jewellery?
          </h2>

          <p className="text-sm sm:text-base text-[#CBD5E1] mb-8 leading-relaxed font-light">
            Explore our collection or get in touch with Dhandhal Jewellers for custom handmade gold and silver orders.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/gallery"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#C5A059] to-[#9A7B31] text-white font-heading font-bold text-xs uppercase tracking-widest shadow-xl hover:scale-105 transition-transform"
            >
              View Gallery
            </Link>

            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-transparent border-2 border-[#C5A059] text-[#FAF8F5] font-heading font-bold text-xs uppercase tracking-widest hover:bg-[#C5A059]/20 transition-all"
            >
              Contact Us
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}
