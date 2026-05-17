import React from 'react';
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';

const HeroSection = () => {
  return (
    <section id="home" className="relative w-full min-h-screen flex flex-col items-center overflow-hidden bg-white dark:bg-gray-950 transition-colors">
      
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: 'url("https://ik.imagekit.io/cbvpkh3in/WhatsApp%20Image%202026-05-17%20at%208.30.25%20PM.jpeg?updatedAt=1779033781075")' 
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 w-full flex justify-center items-end" style={{ height: '75vh' }}>
        <img
          src="https://ik.imagekit.io/cbvpkh3in/WhatsApp_Image_2026-05-17_at_8.37.10_PM-removebg-preview.png"
          alt="Phajja Siri Paye"
          className="w-auto h-full object-contain drop-shadow-2xl"
        />
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-black via-black/90 to-transparent z-20" />

      <div className="relative z-30 -mt-26 text-center px-4 pb-20 w-full max-w-4xl mx-auto">
        
        <h1 className="text-5xl sm:text-7xl font-bold text-white mb-4 tracking-tight drop-shadow-lg">
          Phajja Siri Paye
        </h1>
        
        <p className="text-xl sm:text-2xl text-white/80 mb-10 max-w-xl mx-auto drop-shadow-md">
          Authentic Traditional Taste Since Generations
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="tel:+923001234567"
            className="inline-flex items-center justify-center px-10 py-4 bg-white text-gray-900 text-lg font-bold rounded-full hover:bg-gray-100 transition-all shadow-xl active:scale-95 min-w-[180px]"
          >
            <FaPhoneAlt className="mr-3" size={18} />
            Contact
          </a>

          <a
            href="#menu"
            className="inline-flex items-center justify-center px-10 py-4 border-2 border-white text-white text-lg font-bold rounded-full hover:bg-white hover:text-gray-900 transition-all active:scale-95 min-w-[180px]"
          >
            Menu
          </a>
        </div>

        <p className="mt-8 text-sm text-white/60 font-medium tracking-wide">
          +92 300 123 4567
        </p>
      </div>

      <a
        href="https://wa.me/923001234567"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 hover:scale-110 transition-all"
        title="WhatsApp Us"
      >
        <FaWhatsapp size={26} />
      </a>
    </section>
  );
};

export default HeroSection;