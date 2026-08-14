import React, { useState } from 'react';
import { Send, CheckCircle, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '../data/jewelleryData';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    interest: "Traditional Women's Gold Jewellery",
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleSendToWhatsApp = () => {
    const text = `Hello Dhandhal Jewellers, I am interested in your ${formData.interest}.

Details:
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email || 'N/A'}
Message: ${formData.message || 'Please share more details.'}`;

    window.open(`https://wa.me/918955507213?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="bg-[#FFFFFF] rounded-2xl p-6 sm:p-8 lg:p-10 border-2 border-[#C5A059]/30 shadow-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#C5A059]/10 to-transparent pointer-events-none" />

      <div className="mb-6">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A059] block mb-1">
          Direct Customer Enquiry
        </span>
        <h3 className="font-heading text-2xl font-bold text-[#18181B]">
          Send Us A Message
        </h3>
        <p className="text-xs text-[#3F3F46] mt-1 font-light">
          Fill out your details below and our family team will assist you with custom designs, pricing guidance, and shop appointments.
        </p>
      </div>

      {submitted ? (
        <div className="bg-[#FAF8F5] border-2 border-[#C5A059]/40 rounded-xl p-8 text-center space-y-4 animate-fadeIn">
          <div className="w-14 h-14 bg-[#C5A059]/20 rounded-full flex items-center justify-center mx-auto text-[#C5A059]">
            <CheckCircle className="w-8 h-8 text-[#18181B]" />
          </div>
          <h4 className="font-heading text-xl font-bold text-[#18181B]">
            Thank You, {formData.name}!
          </h4>
          <p className="text-xs text-[#3F3F46] max-w-md mx-auto leading-relaxed font-light">
            Your enquiry regarding <strong>"{formData.interest}"</strong> has been recorded. We will connect with you shortly on <strong>+91 8955507213</strong>.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={handleSendToWhatsApp}
              className="py-3 px-6 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:scale-105 transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              Send Directly via WhatsApp
            </button>
            
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({ name: '', phone: '', email: '', interest: "Traditional Women's Gold Jewellery", message: '' });
              }}
              className="py-3 px-6 rounded-xl bg-[#18181B] text-[#FAF8F5] font-bold text-xs uppercase tracking-wider hover:bg-[#27272A] transition-all"
            >
              Send Another Enquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#18181B] mb-1 uppercase tracking-wider">
                Your Full Name *
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="e.g. Vikram Singh"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/30 text-xs text-[#18181B] focus:outline-none focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#18181B] mb-1 uppercase tracking-wider">
                Phone Number / WhatsApp *
              </label>
              <input
                type="tel"
                name="phone"
                required
                placeholder="8955507213"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/30 text-xs text-[#18181B] focus:outline-none focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#18181B] mb-1 uppercase tracking-wider">
                Email Address (Optional)
              </label>
              <input
                type="email"
                name="email"
                placeholder="your.name@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/30 text-xs text-[#18181B] focus:outline-none focus:border-[#C5A059] transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#18181B] mb-1 uppercase tracking-wider">
                Jewellery Category Interest
              </label>
              <select
                name="interest"
                value={formData.interest}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/30 text-xs text-[#18181B] focus:outline-none focus:border-[#C5A059] transition-all"
              >
                <option value="Traditional Women's Gold Jewellery">Women's Gold Jewellery (Aad / Haar / Kundan)</option>
                <option value="Traditional Women's Silver Jewellery">Women's Silver Jewellery (Payal / Hasli)</option>
                <option value="Men's Gold Royal Kada & Rings">Men's Gold Kada, Chains & Rings</option>
                <option value="Men's Silver Jewellery">Men's Silver Kada & Chains</option>
                <option value="Custom Traditional Jewellery Order">Custom Handmade Jewellery Order</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#18181B] mb-1 uppercase tracking-wider">
              Your Message or Specific Design Query
            </label>
            <textarea
              name="message"
              rows={4}
              placeholder="Tell us about the design, weight preference, or occasion you are looking for..."
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/30 text-xs text-[#18181B] focus:outline-none focus:border-[#C5A059] transition-all"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#C5A059] to-[#9A7B31] text-[#FFFFFF] font-heading font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-md hover:shadow-[#C5A059]/30 hover:scale-[1.01] transition-all"
            >
              <Send className="w-4 h-4 text-[#FFFFFF]" />
              Send Enquiry Form
            </button>

            <button
              type="button"
              onClick={handleSendToWhatsApp}
              className="py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:scale-[1.01] transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              WhatsApp Instant Chat
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
