import React from 'react';
import { Phone, MessageSquare, Mail, MapPin, Clock, Navigation, ShieldCheck } from 'lucide-react';
import { RoyalDivider } from '../components/DecorativePattern';
import ContactForm from '../components/ContactForm';
import { BUSINESS_INFO } from '../data/jewelleryData';

export default function Contact() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(BUSINESS_INFO.whatsappDefaultMessage);
    window.open(`https://wa.me/918955507213?text=${message}`, '_blank');
  };

  return (
    <div className="pt-28 pb-20 bg-[#FAF8F5] min-h-screen">
      
      {/* Contact Header */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl mb-12">
        <RoyalDivider title="Contact Dhandhal Jewellers" subtitle="Visit Us & Enquire" />
        <p className="text-sm sm:text-base text-[#3F3F46] max-w-2xl mx-auto leading-relaxed mt-2 font-light">
          Have a question about our traditional handmade jewellery or want to discuss a custom design? We'd love to hear from you.
        </p>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Contact Info Cards (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Main Shop Info Box */}
            <div className="bg-[#18181B] text-[#FAF8F5] rounded-2xl p-6 sm:p-8 border-2 border-[#C5A059]/40 shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 rajasthani-dark-pattern opacity-20 pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#C5A059] block mb-1">
                    Family Shop & Workshop
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-[#FAF8F5]">
                    Dhandhal Jewellers
                  </h3>
                  <p className="text-xs text-[#CBD5E1] mt-1 font-light">
                    40+ Years of Traditional Rajasthani Desi Craftsmanship
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t border-[#CBD5E1]/20 text-xs text-[#CBD5E1]">
                  
                  {/* Address */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-full bg-[#FFFFFF]/10 border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-semibold text-[#C5A059] block mb-0.5">Shop Address:</span>
                      <span>{BUSINESS_INFO.address}</span>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-full bg-[#FFFFFF]/10 border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-semibold text-[#C5A059] block mb-0.5">Phone Number:</span>
                      <a href="tel:8955507213" className="hover:underline text-white font-medium">+91 8955507213</a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center text-[#25D366] shrink-0">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-semibold text-[#25D366] block mb-0.5">WhatsApp Enquiry:</span>
                      <button onClick={handleWhatsAppClick} className="hover:underline text-white font-medium">+91 8955507213</button>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-full bg-[#FFFFFF]/10 border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-semibold text-[#C5A059] block mb-0.5">Email Address:</span>
                      <span>{BUSINESS_INFO.email}</span>
                    </div>
                  </div>

                  {/* Opening Hours */}
                  <div className="flex items-start gap-3.5 pt-2 border-t border-[#CBD5E1]/15">
                    <div className="w-8 h-8 rounded-full bg-[#FFFFFF]/10 border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] shrink-0 mt-0.5">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-semibold text-[#C5A059] block mb-0.5">Shop Hours:</span>
                      <span>{BUSINESS_INFO.openingHours}</span>
                    </div>
                  </div>

                </div>

                {/* Quick WhatsApp Action Button */}
                <div className="pt-2">
                  <button
                    onClick={handleWhatsAppClick}
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg hover:scale-[1.02] transition-all"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Connect via WhatsApp (8955507213)
                  </button>
                </div>

              </div>
            </div>

            {/* Heritage Guarantee Note */}
            <div className="bg-[#FFFFFF] rounded-2xl p-6 border border-[#C5A059]/30 flex items-start gap-4 shadow-sm">
              <ShieldCheck className="w-8 h-8 text-[#C5A059] shrink-0 mt-1" />
              <div>
                <h4 className="font-heading text-sm font-bold text-[#18181B] mb-1">
                  Genuine Craftsmanship Assured
                </h4>
                <p className="text-xs text-[#3F3F46] leading-relaxed font-light">
                  We invite you to visit our shop to experience our traditional handmade gold & silver ornaments in person. Custom orders and fitting consultations available.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form (7 Cols) */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

        </div>

        {/* ==================================================
            GOOGLE MAPS PLACEHOLDER SECTION
           ================================================== */}
        <div className="mt-16 bg-[#FFFFFF] rounded-2xl p-6 sm:p-8 border-2 border-[#C5A059]/30 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#C5A059]/20 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059]">
                Shop Location
              </span>
              <h3 className="font-heading text-xl font-bold text-[#18181B]">
                Visit Our Physical Shop
              </h3>
            </div>
            <span className="text-xs text-[#3F3F46] italic flex items-center gap-1">
              <Navigation className="w-3.5 h-3.5 text-[#C5A059]" />
              Sarafa Market • Rajasthan, India
            </span>
          </div>

          {/* Google Maps Embed Container */}
          <div className="relative aspect-[21/9] min-h-[250px] sm:min-h-[320px] rounded-xl overflow-hidden bg-[#FAF8F5] border border-[#C5A059]/30 flex items-center justify-center text-center p-6 group">
            <iframe
              title="Dhandhal Jewellers Shop Location Placeholder"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114349.52988114674!2d72.9348425!3d26.270494!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39418c4e4604561b%3A0x62804b4c73041935!2sSarafa%20Bazaar%2C%20Jodhpur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              className="w-full h-full border-0 filter opacity-85 group-hover:opacity-100 transition-opacity"
              loading="lazy"
              allowFullScreen=""
            />
            
            <div className="absolute bottom-3 right-3 bg-[#18181B]/90 text-[#FAF8F5] text-[10px] px-3 py-1.5 rounded-full border border-[#C5A059]/40 backdrop-blur-sm pointer-events-none">
              📍 Google Maps Location Placeholder
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
