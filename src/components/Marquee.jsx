import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
} from "framer-motion";
import { wrap } from "@motionone/utils";
import { 
  PlusIcon, 
  SparklesIcon, 
  ShieldCheckIcon, 
  HeartIcon 
} from "@heroicons/react/24/outline"; // Ensure heroicons is installed or use your own

const MarqueeItem = ({ children }) => {
  const scrollRef = useRef(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  
  // This transforms the scroll velocity into a speed multiplier
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  const baseX = useMotionValue(0);

  // Magic calculation for infinite loop
  const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

  const directionFactor = useRef(1);
  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * -2 * (delta / 1000);

    // Increase speed based on scroll velocity
    moveBy += directionFactor.current * moveBy * velocityFactor.get();

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="overflow-hidden whitespace-nowrap flex flex-nowrap">
      <motion.div className="flex whitespace-nowrap gap-10 text-xl md:text-4xl font-bold uppercase italic text-white" style={{ x }}>
        {Array(4).fill(0).map((_, i) => (
          <span key={i} className="flex items-center gap-10">
            {children}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const Marquee = () => {
  const dentalItems = [
    { text: "Painless Treatment", icon: <HeartIcon className="w-12 h-12" /> },
    { text: "Expert Care", icon: <ShieldCheckIcon className="w-12 h-12" /> },
    { text: "Modern Tech", icon: <SparklesIcon className="w-12 h-12" /> },
    { text: "Gentle Touch", icon: <PlusIcon className="w-12 h-12" /> },
  ];

  return (
    <section className="md:py-10 py-5 bg-gradient-to-b from-[#0C1622] to-slate-400 overflow-hidden ">
      <MarqueeItem>
        {dentalItems.map((item, index) => (
          <div key={index} className="flex items-center gap-6">
            <span className="text-white">{item.text}</span>
            <div className="text-white/30">{item.icon}</div>
          </div>
        ))}
      </MarqueeItem>
    </section>
  );
};

export default Marquee;