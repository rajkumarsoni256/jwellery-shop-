import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RoyalDivider } from '../components/DecorativePattern';

export default function About() {
  return (
    <div className="pt-28 pb-20 bg-[#FAF8F5] min-h-screen">
      
      {/* About Header */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl mb-12">
        <RoyalDivider title="About Dhandhal Jewellers" subtitle="Our 40-Year Family Legacy" />
        <p className="text-base sm:text-lg text-[#3F3F46] max-w-3xl mx-auto leading-relaxed mt-2 font-serif-accent italic">
          "Built through hard work, authentic craftsmanship, and generations of trust."
        </p>
      </div>

      {/* Main Story Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section 1: History & Heritage */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6 text-[#3F3F46]">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
              Established Over Four Decades Ago
            </span>
            <h2 className="font-heading text-3xl font-bold text-[#18181B]">
              The Story of Dhandhal Jewellers
            </h2>

            <p className="text-sm sm:text-base leading-relaxed font-light">
              For over <strong className="text-[#18181B]">40 years</strong>, Dhandhal Jewellers has stood as a beacon of traditional Indian goldsmithing in Rajasthan. Founded as a family-owned workshop, our business has grown through absolute dedication to quality and word-of-mouth trust.
            </p>

            <p className="text-sm sm:text-base leading-relaxed font-light">
              We specialize in authentic <strong className="text-[#18181B]">Rajasthani Desi jewellery</strong> — pieces that are not merely accessories, but sacred symbols of culture, matrimony, and royal lineage. Every ornament in our collection is handcrafted by master artisans using traditional techniques passed down through generations.
            </p>

            <p className="text-sm sm:text-base leading-relaxed font-light">
              From heavy solid gold Kadas for men to intricate Kundan Aad, Hasli, and silver Payal for women, we preserve the traditional designs that define Rajasthan's rich jewellery heritage.
            </p>
          </div>

          <div className="relative">
            <div className="rounded-2xl overflow-hidden border-2 border-[#C5A059]/40 shadow-xl aspect-[4/3]">
              <img 
                src="/src/assets/images/heritage/artisan_craftsman.jpg" 
                alt="Dhandhal Jewellers Family Artisan Workshop" 
                className="w-full h-full object-cover object-center"
              />
            </div>
            
            <div className="absolute -bottom-6 -right-6 bg-[#18181B] text-[#FAF8F5] p-6 rounded-2xl border-2 border-[#C5A059]/40 shadow-xl hidden sm:block max-w-xs">
              <div className="font-heading text-3xl font-bold text-[#C5A059]">40+ Years</div>
              <div className="text-xs uppercase tracking-wider text-[#CBD5E1] mt-1">
                Handcrafted Family Heritage
              </div>
            </div>
          </div>

        </div>

        {/* Section 2: Four Core Values */}
        <div className="bg-[#FFFFFF] rounded-2xl p-8 sm:p-12 border-2 border-[#C5A059]/30 shadow-lg space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
              What Defines Us
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#18181B] mt-1">
              Our Core Business Values
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="p-6 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/25 space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#18181B] text-[#C5A059] flex items-center justify-center font-bold text-lg">
                1
              </div>
              <h4 className="font-heading text-base font-bold text-[#18181B]">
                Authenticity & Purity
              </h4>
              <p className="text-xs text-[#3F3F46] leading-relaxed font-light">
                We guarantee hallmarked 22K gold and 925 sterling silver in every single creation.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/25 space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#18181B] text-[#C5A059] flex items-center justify-center font-bold text-lg">
                2
              </div>
              <h4 className="font-heading text-base font-bold text-[#18181B]">
                Handmade Precision
              </h4>
              <p className="text-xs text-[#3F3F46] leading-relaxed font-light">
                No mass machine casting. Each ornament is forged with intricate artisan hand tools.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/25 space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#18181B] text-[#C5A059] flex items-center justify-center font-bold text-lg">
                3
              </div>
              <h4 className="font-heading text-base font-bold text-[#18181B]">
                Family Trust
              </h4>
              <p className="text-xs text-[#3F3F46] leading-relaxed font-light">
                We treat our customers like family, building lifelong relationships across generations.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/25 space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#18181B] text-[#C5A059] flex items-center justify-center font-bold text-lg">
                4
              </div>
              <h4 className="font-heading text-base font-bold text-[#18181B]">
                Heritage Preservation
              </h4>
              <p className="text-xs text-[#3F3F46] leading-relaxed font-light">
                Keeping traditional Rajasthani Marwari and Rajputi motifs vibrant for future generations.
              </p>
            </div>

          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center pt-6">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#C5A059] to-[#9A7B31] text-white font-heading font-bold text-xs uppercase tracking-widest shadow-lg hover:scale-105 transition-transform"
          >
            <span>Explore Our Jewellery Collection</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>

    </div>
  );
}
