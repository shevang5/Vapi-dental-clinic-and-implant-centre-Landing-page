import React from 'react';
import CalendlyButton from './CalendlyButton';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-4 sm:px-6 md:px-24 py-4 md:py-6">
      {/* Logo */}
      <div className="flex items-center gap-2 text-white font-bold text-sm sm:text-lg md:text-2xl">
        Dr. ISANI'S CLINIC
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-8 px-8 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white/90 text-sm">
        <a href="#" className="hover:text-white transition">Home</a>
        <a href="#" className="hover:text-white transition">Services</a>
        <a href="#" className="hover:text-white transition">About us</a>
        <a href="#" className="hover:text-white transition">Testimonials</a>
        <a href="#" className="hover:text-white transition">Blog</a>
        <a href="#" className="hover:text-white transition">Contact</a>
      </div>

      {/* CTA Button */}
      <CalendlyButton
              label="Book An Appointment"
              className="bg-white text-black px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-full text-xs sm:text-sm md:text-base font-medium whitespace-nowrap hover:bg-gray-100 transition-colors"
            />
    </nav>
  );
};

export default Navbar;
