import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import { BUSINESS_INFO } from './data/jewelleryData';

// Helper component to scroll window to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

export default function App() {
  const handleFloatingWhatsApp = () => {
    const message = encodeURIComponent(BUSINESS_INFO.whatsappDefaultMessage);
    window.open(`https://wa.me/918955507213?text=${message}`, '_blank');
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-[#FAF8F5] text-[#18181B] selection:bg-[#C5A059] selection:text-[#FFFFFF]">
        
        {/* Sticky Luxury Navbar */}
        <Navbar />

        {/* Dynamic Page Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Floating WhatsApp Quick Action Button */}
        <button
          onClick={handleFloatingWhatsApp}
          aria-label="Enquire on WhatsApp"
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white shadow-2xl hover:scale-110 hover:shadow-green-500/40 transition-all duration-300 flex items-center gap-2 group border border-white/30"
        >
          <MessageSquare className="w-6 h-6" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 text-xs font-bold uppercase tracking-wider whitespace-nowrap pr-1">
            WhatsApp (8955507213)
          </span>
        </button>

      </div>
    </BrowserRouter>
  );
}
