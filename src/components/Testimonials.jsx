import React from 'react'
import { motion } from 'framer-motion'

const TestimonialsMarquee = () => {
  const testimonials = [
    {
      name: "Mysha Virani",
      role: "Property Consultant",
      text: "I had an amazing experience at Dr. ISANI'S DENTAL CLINIC! The team is so professional and caring. From simple cleaning to root canal treatment, they made everything painless. The clinic environment is very relaxing and the doctors really take time to explain everything. Highly recommended!"
    },
    {
      name: "Vinod Rathod",
      role: "Verified Review",
      text: "Dr. ISANI'S DENTAL CLINIC has exceptional dental services! The doctors are highly skilled and explain the entire treatment plan before starting. The staff is courteous and the clinic is immaculate. Truly outstanding experience with their precision work and reasonable pricing!"
    },
    {
      name: "Pratibha Agarwal",
      role: "Patient",
      text: "Humble, experienced and affordable Dr. in Vapi. He is doing good work... I have good experience... Thank you Dr!"
    },
    {
      name: "Anis Virani",
      role: "Satisfied Patient",
      text: "One of the finest doctors. Amazing work, no pain. Lots of people recommended me to visit. Best dental experience I've had!"
    },
    {
        name: "Community Patient",
        role: "Local Resident",
        text: "Great clinic with experienced doctors. The treatment quality is exceptional and the staff is very cooperative. Open 24 hours, which is really convenient."
    }
  ];

  // We double the array to ensure the loop is seamless
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 uppercase tracking-tighter">
          Patient Stories
        </h2>
      </div>

      {/* Main Marquee Wrapper */}
      <div className="relative flex w-full overflow-hidden">
        {/* Left & Right Gradient Overlays for "Fade" effect */}
        <div className="absolute inset-y-0 left-0 w-20 md:w-40 z-10 bg-gradient-to-r from-white to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-20 md:w-40 z-10 bg-gradient-to-l from-white to-transparent pointer-events-none" />

        <motion.div
          className="flex flex-nowrap gap-6 py-4"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 40, // Adjust for speed (higher = slower)
            ease: "linear",
            repeat: Infinity,
          }}
          // Pause animation on hover so people can read
          whileHover={{ animationPlayState: "paused" }}
        >
          {duplicatedTestimonials.map((item, index) => (
            <div
              key={index}
              className="w-[300px] md:w-[400px] flex-shrink-0 bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm"
            >
              <div className="flex text-yellow-400 mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              
              {/* Text Wrap is handled by standard block behavior here */}
              <p className="text-gray-700 leading-relaxed text-sm md:text-base whitespace-normal">
                "{item.text}"
              </p>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <p className="font-bold text-gray-900">{item.name}</p>
                <p className="text-xs text-blue-600 font-semibold uppercase tracking-wide">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default TestimonialsMarquee