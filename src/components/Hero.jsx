import React from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";

const Hero = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden bg-black"
      aria-label="Dr. ISANI'S DENTAL CLINIC, ORTHODONTICS & IMPLANT CENTRE"
    >
      <Navbar />

      {/* Background Video */}
      <motion.div
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.8 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <video
          src="/videos/herovid.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
      </motion.div>

      <div className="relative z-10 h-full flex flex-col justify-center px-5 md:px-24 pt-20">
        <div className="grid grid-cols-12 gap-4 h-fit md:h-screen items-center">

          {/* Left Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="col-span-12 lg:col-span-7 space-y-8"
          >
            {/* SEO H1 */}
            <motion.h1
              variants={fadeInUp}
              className="text-white text-4xl md:text-6xl font-light leading-none uppercase"
            >
              Dr. ISANI'S DENTAL CLINIC,<br /> ORTHODONTICS &amp; IMPLANT CENTRE
              <br />
              {/* <span className="text-white/90 font-medium">વાપી ડેન્ટલ ક્લિનિક એન્ડ ઇમ્પ્લાન્ટ સેન્ટર</span> */}
            </motion.h1>

            {/* SEO subtext */}
            <motion.p
              variants={fadeInUp}
              className="text-white/70 text-sm md:text-base max-w-lg"
            >
              Dr. ISANI'S DENTAL CLINIC, ORTHODONTICS & IMPLANT CENTRE — Vapi's trusted clinic for implants, orthodontics,
              and comprehensive dental care. Expert treatment delivered with comfort and care.
            </motion.p>

            {/* Service Tags */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap gap-3 pt-4"
            >
              {[
                "Dental Implants",
                "Crowns & Bridges",
                "Root Canal Treatment",
                "Teeth Whitening",
                "Orthodontics",
                "Full Mouth Rehabilitation",
              ].map((service, i) => (
                <motion.span
                  key={i}
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: "rgba(255, 255, 255, 0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="md:px-6 md:py-3 px-3 py-1 bg-white/20 backdrop-blur-md text-white border border-white/20 rounded-full cursor-pointer transition-colors text-sm"
                >
                  {service}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <div className="col-span-12 lg:col-span-5 flex flex-col items-end justify-between h-[60%] py-10">
            <motion.p
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="text-white/80 text-lg font-bold max-w-xs text-right"
            >
              Shop. No. 104, First floor, Dream heights, Vapi-Silvassa Road — Open · Closes 8:30 pm
            </motion.p>

            {/* Doctor Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{
                opacity: 1,
                y: [0, -15, 0],
              }}
              transition={{
                opacity: { delay: 1.2, duration: 0.8 },
                y: { repeat: Infinity, duration: 4, ease: "easeInOut" },
              }}
              className="bg-white/90 backdrop-blur-lg p-4 rounded-3xl flex items-center gap-4 w-80 shadow-2xl mt-20"
            >
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj_b6EZrwzZDLD0GJ-2SfaNQHJnL493CC4UA&s"
                alt="Vapi Dental Clinic - exterior"
                className="w-16 h-16 rounded-2xl object-cover"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/150?text=Vapi+Clinic";
                }}
              />
              <div>
                <h2 className="font-bold text-gray-900 text-sm">Dr. ISANI'S DENTAL CLINIC</h2>
                {/* <p className="text-xs text-gray-500">ડૉક્ટર ઈસાનીનું ડેન્ટલ ક્લિનિક</p> */}
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <span className="text-[10px] font-bold bg-gray-100 px-2 py-1 rounded">⭐ 5.0 (146)</span>
                  <span className="text-[10px] text-gray-400">Open · Closes 8:30 pm</span>
                  <a href="tel:07861081088" className="text-[10px] text-gray-700 font-semibold">078610 81088</a>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;