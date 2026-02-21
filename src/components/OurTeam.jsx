import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const OurTeam = () => {
  const teamRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Animate cards sliding up with a stagger
      gsap.from(".team-card", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: teamRef.current,
          start: "top 80%",
        }
      });
    }, teamRef);

    return () => ctx.revert();
  }, []);

  const team = [
    { name: "Dr. Nidhi Rajesh Chheda", role: "BDS — Dentist | 11+ Years Experience", img: "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg" },
    { name: "Dr. Shalaka Phatak", role: "BDS — Dentist | 11+ Years Experience", img: "https://static.vecteezy.com/system/resources/thumbnails/046/680/085/small/an-pakistani-female-doctor-on-isolated-transparent-background-png.png" },
    { name: "Dr. Axita Dedhia Chheda", role: "MDS — Oral Pathologist | 12+ Years Experience", img: "https://static.vecteezy.com/system/resources/thumbnails/041/409/047/small/ai-generated-a-female-doctor-with-a-stethoscope-isolated-on-transparent-background-free-png.png" }
  ];

  return (
    <section ref={teamRef} className="bg-[#ffffff] py-20 md:py-32 px-6 md:px-60 lg:px-60 font-sans">
      <div className=" mx-auto">
        
        {/* Header Section based on your uploaded Web3 style */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-sm border border-gray-400 rounded-full px-3 py-1 uppercase tracking-tighter">Who</span>
            <span className="text-sm border border-gray-400 rounded-full px-3 py-1 uppercase tracking-tighter">We</span>
            <span className="text-sm border border-gray-400 rounded-full px-3 py-1 uppercase tracking-tighter">Are</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter leading-tight uppercase">
              A Team Of <br /> Dental Experts
            </h2>
            <div className="space-y-6 text-gray-700 max-w-lg">
              <p className="font-bold uppercase text-sm tracking-tight">
                Our clinic started as a small project to bring modern technology to local oral healthcare.
              </p>
              <p className="text-sm leading-relaxed text-gray-600">
                We built a team focused on precision and patient comfort. By combining advanced 
                digital workflows with a human touch, we ensure that every patient receives 
                top-tier care without the traditional "dentist's headache."
              </p>
            </div>
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
          {team.map((member, index) => (
            <div key={index} className="team-card flex flex-col group">
              {/* Image Container with pill shape from your image */}
              <div className="relative aspect-square md:aspect-[4/5] mb-6 overflow-hidden rounded-[40px] bg-white">
                <img 
                  src={member.img} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              {/* Label Styling from Web3 Section */}
              <div className="space-y-1">
                <div className="inline-block border border-black rounded-full px-4 py-1 text-sm font-bold">
                  {member.name}
                </div>
                <p className="text-xs text-gray-500 font-medium ml-1 uppercase mt-2">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurTeam;
