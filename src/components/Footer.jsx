import React from 'react';

const Footer = () => {
  return (
    <footer className="relative pt-20 pb-10 px-6 md:px-12 overflow-hidden">
      <div className="absolute inset-0 -z-20">
        <img
          src="https://images.unsplash.com/photo-1704455306251-b4634215d98f?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Dental clinic background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-white/20 -z-10"></div>

      {/* Decorative Background Element for Blur Contrast */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-blue-100 rounded-full blur-[120px] opacity-50 -z-10"></div>

      <div className="max-w-7xl mx-auto">
        {/* Main Footer Glass Card */}
        <div className="bg-white/30 backdrop-blur-2xl border border-white/40 rounded-[40px] p-10 md:p-16 shadow-xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Brand Section */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-2 text-black font-bold text-2xl">
                Dr. ISANI'S CLINIC
              </div>
              <p className="text-gray-600 max-w-sm leading-relaxed">
                Dr. ISANI'S DENTAL CLINIC, ORTHODONTICS & IMPLANT CENTRE — comprehensive dental care with expertise in implants, orthodontics, and restorative dentistry.
              </p>
              <div className="flex gap-4">
                {['FB', 'TW', 'IG', 'LI'].map((social) => (
                  <div key={social} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-xs font-bold hover:bg-black hover:text-white transition-all cursor-pointer">
                    {social}
                  </div>
                ))}
              </div>
            </div>

            {/* Links Columns */}
            <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <h4 className="font-bold text-sm uppercase tracking-widest text-gray-400">Services</h4>
                <ul className="space-y-2 text-sm font-medium text-gray-700">
                  <li className="hover:text-blue-600 cursor-pointer">Teeth Cleaning</li>
                  <li className="hover:text-blue-600 cursor-pointer">Dental Checkups</li>
                  <li className="hover:text-blue-600 cursor-pointer">Gum Treatment</li>
                  <li className="hover:text-blue-600 cursor-pointer">Tooth Filling</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-sm uppercase tracking-widest text-gray-400">Company</h4>
                <ul className="space-y-2 text-sm font-medium text-gray-700">
                  <li className="hover:text-blue-600 cursor-pointer">About Us</li>
                  <li className="hover:text-blue-600 cursor-pointer">Our Team</li>
                  <li className="hover:text-blue-600 cursor-pointer">Testimonials</li>
                  <li className="hover:text-blue-600 cursor-pointer">Blog</li>
                </ul>
              </div>

              <div className="space-y-4 col-span-2 md:col-span-1">
                <h4 className="font-bold text-sm uppercase tracking-widest text-gray-400">Newsletter</h4>
                <p className="text-xs text-gray-500 mb-4">Join our list for dental tips.</p>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Email Address" 
                    className="w-full bg-white/50 border border-gray-200 rounded-full py-3 px-5 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                  <button className="absolute right-2 top-1.5 bg-black text-white p-1.5 rounded-full">
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-400">© 2026 Dr. ISANI'S DENTAL CLINIC, ORTHODONTICS & IMPLANT CENTRE. All rights reserved.</p>
            <div className="flex gap-6 text-xs text-gray-400 font-medium">
              <span className="hover:text-black cursor-pointer">Privacy Policy</span>
              <span className="hover:text-black cursor-pointer">Terms of Service</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
