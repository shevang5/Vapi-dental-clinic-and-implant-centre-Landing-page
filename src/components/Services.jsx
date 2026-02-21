import React from 'react';
import { motion } from 'framer-motion';

const Services = () => {
  const serviceCards = [
    {
      title: "Ceramic Veneers / Crowns",
      image: "https://images.pexels.com/photos/4687905/pexels-photo-4687905.jpeg?_gl=1*1036uqi*_ga*ODY1NTUxMzguMTc2ODE0OTI5NA..*_ga_8JE65Q40S6*czE3NzE1MTYyMDEkbzExJGcxJHQxNzcxNTE2MzI2JGozOSRsMCRoMA..",
    },
    {
      title: "Dental Fillings",
      image: "https://images.pexels.com/photos/19147369/pexels-photo-19147369.jpeg?_gl=1*1icj8sh*_ga*ODY1NTUxMzguMTc2ODE0OTI5NA..*_ga_8JE65Q40S6*czE3NzE1MTYyMDEkbzExJGcxJHQxNzcxNTE2Mzg0JGo0MiRsMCRoMA..",
    },
    {
      title: "Zirconia Crowns",
      image: "https://images.pexels.com/photos/7787956/pexels-photo-7787956.jpeg?_gl=1*fd7ql1*_ga*ODY1NTUxMzguMTc2ODE0OTI5NA..*_ga_8JE65Q40S6*czE3NzE1MTYyMDEkbzExJGcxJHQxNzcxNTE2NDU5JGozNiRsMCRoMA..",
    },
    {
      title: "Scaling / Polishing",
      image: "https://media.istockphoto.com/id/1277527868/photo/hair-transplant.jpg?s=612x612&w=0&k=20&c=dqidFYBhn64m0BTxWvMT-wWf9CApM2DukKqp9pk2sd8=",
    },
    {
      title: "RCT - Root Canal Treatment",
      image: "https://images.pexels.com/photos/9157201/pexels-photo-9157201.jpeg?_gl=1*nrakhy*_ga*ODY1NTUxMzguMTc2ODE0OTI5NA..*_ga_8JE65Q40S6*czE3NzE1MTYyMDEkbzExJGcxJHQxNzcxNTE2Njg0JGo0OCRsMCRoMA..",
    },
    {
      title: "Dental screening and prophylaxis",
      image: "https://images.pexels.com/photos/4687905/pexels-photo-4687905.jpeg?_gl=1*1036uqi*_ga*ODY1NTUxMzguMTc2ODE0OTI5NA..*_ga_8JE65Q40S6*czE3NzE1MTYyMDEkbzExJGcxJHQxNzcxNTE2MzI2JGozOSRsMCRoMA..",
    }
  ];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id='services' className="bg-white py-20 pt-32 px-5 md:px-10 lg:px-60">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="w-full"
      >
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <motion.div variants={itemVariants} className="max-w-2xl">
            <span className="text-gray-500 font-medium text-sm">Our Features /</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mt-2 uppercase tracking-tight leading-tight">
              Discover Our Signature <br /> Dental Services
            </h2>
          </motion.div>
          <motion.div variants={itemVariants} className="max-w-md text-gray-600 text-sm leading-relaxed">
            Experience modern dental care delivered with comfort, precision, and attention to detail. 
            Our clinic provides a calm, welcoming environment designed to make every visit stress-free.
          </motion.div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-12 gap-4 md:gap-6 lg:gap-8">
          
          {/* Left Column: Reviews */}
          <motion.div variants={itemVariants} className="col-span-12 lg:col-span-3 flex flex-col justify-between py-4">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <motion.img 
                    key={i}
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.1 + 0.5, type: "spring", stiffness: 200 }}
                    src={`https://i.pravatar.cc/150?u=${i}`} 
                    className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm" 
                    alt="User"
                  />
                ))}
              </div>
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 1 }}>
                <p className="font-bold text-lg">750+</p>
                <p className="text-xs text-gray-400">Reviews</p>
              </motion.div>
            </div>

            <div className="mt-20">
              <p className="text-gray-600 text-sm max-w-[200px]">
                Discover delighted patient reviews about their comforting and satisfying dental care experience.
              </p>
              
              {/* Navigation Arrows */}
              <div className="flex gap-4 mt-6">
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                </motion.button>
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Service Cards */}
          <motion.div 
            variants={containerVariants}
            className="col-span-12 lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {serviceCards.map((service, index) => (
              <motion.div 
                key={index} 
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="relative group cursor-pointer overflow-hidden rounded-3xl shadow-lg h-[250px] md:h-[400px]"
              >
                <motion.img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity group-hover:opacity-90"></div>
                
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-xl font-semibold leading-tight max-w-[100px] transition-transform duration-300 group-hover:translate-x-2">
                    {service.title}
                  </h3>
                </div>

                {/* Card Arrow Button */}
                <div className="absolute bottom-6 right-6">
                  <motion.div 
                    whileHover={{ backgroundColor: "white", color: "black" }}
                    className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 text-white transition-colors duration-300"
                  >
                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
};

export default Services;
