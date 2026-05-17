'use client';

import React, { useEffect, useState } from 'react';
import { FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa';
import { useTheme } from '@/components/ThemeProvider';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  const themeToggle = mounted ? (
    <button
      type="button"
      onClick={toggleTheme}
      className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800 transition-colors"
      aria-label="Toggle dark mode"
    >
      {resolvedTheme === 'dark' ? <FaSun size={20} /> : <FaMoon size={20} />}
    </button>
  ) : (
    <span className="w-9 h-9" aria-hidden />
  );

  const linkClass =
    'font-medium transition-colors text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white';

  return (
    <nav className="w-full bg-white/95 dark:bg-gray-950/95 backdrop-blur-sm shadow-sm sticky top-0 z-50 border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
              Phajja Siri Paye
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <a href="#home" className={linkClass}>
              Home
            </a>
            <a href="#menu" className={linkClass}>
              Menu
            </a>
            <a href="#about" className={linkClass}>
              About
            </a>
            <a href="#contact" className={linkClass}>
              Contact
            </a>
            {themeToggle}
          </div>

          <div className="md:hidden flex items-center gap-1">
            {themeToggle}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-gray-900 dark:text-gray-200 dark:hover:text-white p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <a
              href="#home"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-gray-700 dark:text-gray-300 font-medium rounded-md hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              Home
            </a>
            <a
              href="#menu"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-gray-700 dark:text-gray-300 font-medium rounded-md hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              Menu
            </a>
            <a
              href="#about"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-gray-700 dark:text-gray-300 font-medium rounded-md hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              About
            </a>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-gray-700 dark:text-gray-300 font-medium rounded-md hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
