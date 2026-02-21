import React from 'react';
import { motion } from 'framer-motion';

const scheduleSlots = [
  { period: 'Morning', time: '09:00 AM - 11:45 AM' },
  { period: 'Afternoon', time: '12:00 PM - 03:45 PM' },
  { period: 'Evening', time: '04:00 PM - 07:45 PM' },
  { period: 'Night', time: '08:00 PM - 08:45 PM' }
];

const ScheduleSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.4, duration: 0.8 }}
      className="bg-white/15 backdrop-blur-lg border border-white/20 rounded-3xl p-5 w-80 mt-6"
    >
      <h3 className="text-white text-lg font-semibold uppercase tracking-wide">Schedule</h3>

      <div className="mt-4 space-y-3">
        {scheduleSlots.map((slot) => (
          <div
            key={slot.period}
            className="rounded-2xl bg-black/25 border border-white/10 px-4 py-3"
          >
            <p className="text-white font-medium">{slot.period}</p>
            <p className="text-white/80 text-sm">{slot.time}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ScheduleSection;
