import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import CalendlyButton from './CalendlyButton';

const Contact = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Subtle float-in animation for the cards
      gsap.from(".contact-card", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#F8F9FA] py-20 px-6 md:px-12 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <span className="inline-block border border-gray-300 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-widest mb-6">
            Contact Us
          </span>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-gray-900">
            Contact Dr. ISANI'S DENTAL CLINIC, ORTHODONTICS & IMPLANT CENTRE
          </h2>
        </div>

        {/* Top Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Email Card */}
          <div className="contact-card bg-white p-6 rounded-[32px] flex items-center gap-4 shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-900">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-gray-900 tracking-wider">Email Address</p>
              <p className="font-bold text-gray-900">info@vapidentalclinic.com</p>
            </div>
          </div>

          {/* Phone Card */}
          <div className="contact-card bg-white p-6 rounded-[32px] flex items-center gap-4 shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-900">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-gray-900 tracking-wider">Phone Number</p>
              <p className="font-bold text-gray-900">078610 81088</p>
            </div>
          </div>

          {/* Office Card */}
          <div className="contact-card bg-white p-6 rounded-[32px] flex items-center gap-4 shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-900">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-gray-900 tracking-wider">Our Office</p>
              <p className="font-bold text-gray-900">Shop. No. 104, First floor, Dream heights, Vapi-Silvassa Road, Chanod Colony, Dungra, Vapi, Gujarat 396193</p>
            </div>
          </div>
        </div>

        {/* Form and Map Container */}
        <div className="bg-white rounded-[40px] p-4 md:p-10 shadow-sm border border-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Map Side */}
            <div className="rounded-[32px] overflow-hidden min-h-[400px] h-full relative border border-gray-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119683.78603710858!2d72.78353999726565!3d20.3780111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0cfc8f570b253%3A0x75c6c6f767790ecc!2sVapi%20dental%20clinic%20and%20implant%20centre!5e0!3m2!1sen!2sin!4v1771679731743!5m2!1sen!2sin"
              className="absolute inset-0 w-full h-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Form Side */}
          <form className="space-y-6 flex flex-col justify-center">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 ml-1">Your Name</label>
                <input type="text" placeholder="Your name" className="w-full bg-[#F8F9FA] border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 ml-1">Last Name</label>
                <input type="text" placeholder="Your last name" className="w-full bg-[#F8F9FA] border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-700 ml-1">Email address</label>
              <input type="email" placeholder="Your email address" className="w-full bg-[#F8F9FA] border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-700 ml-1">Message</label>
              <textarea placeholder="Write something..." rows="4" className="w-full bg-[#F8F9FA] border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none resize-none"></textarea>
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
              Submit
            </button>
            <CalendlyButton
              label="Book An Appointment"
              className="w-full bg-gray-900 text-white font-bold py-4 rounded-2xl hover:bg-black transition-colors"
            />
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
