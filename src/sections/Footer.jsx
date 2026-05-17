'use client'
import React from 'react';
import { 
  FaMapMarkerAlt, FaPhoneAlt, FaClock, FaWhatsapp,
  FaFacebook, FaInstagram, FaYoutube, FaTiktok, FaArrowUp
} from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="w-full bg-gray-100 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 transition-colors">
      
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1 - Brand */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Phajja Siri Paye</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
              Serving authentic traditional taste since the 1960s. 
              Lahore's most beloved destination for Siri Paye.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-amber-500 hover:text-gray-900 transition-all">
                <FaFacebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-amber-500 hover:text-gray-900 transition-all">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-amber-500 hover:text-gray-900 transition-all">
                <FaYoutube size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-amber-500 hover:text-gray-900 transition-all">
                <FaTiktok size={18} />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold text-lg mb-5">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-600 dark:text-gray-400 text-sm hover:text-amber-600 dark:hover:text-amber-500 transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-600 dark:text-gray-400 text-sm hover:text-amber-600 dark:hover:text-amber-500 transition-colors">About Us</a></li>
              <li><a href="#menu" className="text-gray-600 dark:text-gray-400 text-sm hover:text-amber-600 dark:hover:text-amber-500 transition-colors">Our Menu</a></li>
              <li><a href="#reviews" className="text-gray-600 dark:text-gray-400 text-sm hover:text-amber-600 dark:hover:text-amber-500 transition-colors">Reviews</a></li>
              <li><a href="#videos" className="text-gray-600 dark:text-gray-400 text-sm hover:text-amber-600 dark:hover:text-amber-500 transition-colors">Videos</a></li>
            </ul>
          </div>

          {/* Column 3 - Contact Info */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold text-lg mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-amber-500 mt-1" />
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Main Market, Gawalmandi</p>
                  <p className="text-gray-500 dark:text-gray-500 text-xs">Lahore, Pakistan</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaPhoneAlt className="text-amber-500 mt-1" />
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">+92 300 123 4567</p>
                  <p className="text-gray-500 text-xs">Order Hotline</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaWhatsapp className="text-green-500 mt-1" />
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">+92 300 123 4567</p>
                  <p className="text-gray-500 text-xs">WhatsApp Orders</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaClock className="text-amber-500 mt-1" />
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">4:00 AM - 12:00 PM</p>
                  <p className="text-gray-500 text-xs">Daily Breakfast Hours</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4 - Map Preview */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold text-lg mb-5">Find Us</h4>
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden h-48 relative">
              <img 
                src="https://ik.imagekit.io/cbvpkh3in/WhatsApp%20Image%202026-05-17%20at%208.30.25%20PM.jpeg?updatedAt=1779033781075"
                alt="Shop Location"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-amber-500 text-gray-900 px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-2">
                  <FaMapMarkerAlt />
                  View on Map
                </div>
              </div>
            </div>
            <p className="text-gray-500 text-xs mt-3 text-center">Same spot since 1960s</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Phajja Siri Paye. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-500 text-sm hover:text-amber-600 dark:hover:text-amber-500">Privacy Policy</a>
            <a href="#" className="text-gray-500 text-sm hover:text-amber-600 dark:hover:text-amber-500">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button 
        onClick={scrollToTop}
        className="fixed bottom-24 right-6 z-40 w-12 h-12 bg-amber-500 text-gray-900 rounded-full shadow-lg hover:bg-amber-400 hover:scale-110 transition-all flex items-center justify-center"
      >
        <FaArrowUp size={20} />
      </button>
    </footer>
  );
};

export default Footer;