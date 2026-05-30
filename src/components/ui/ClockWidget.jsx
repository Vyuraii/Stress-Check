import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function ClockWidget() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const getFullDate = (date) => {
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'short'
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center bg-white/60 backdrop-blur-md px-6 py-3 rounded-[28px] border border-mindcare-forestMoss/10 shadow-soft relative overflow-hidden group min-w-[120px]"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute inset-0 bg-mindcare-mint/5 group-hover:bg-mindcare-mint/10 transition-colors" />
      
      <div className="flex items-center gap-2 z-10">
        <span className="font-heading text-2xl font-bold text-mindcare-forestMoss tracking-tight tabular-nums">
          {formatTime(time)}
        </span>
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-2 h-2 bg-mindcare-mint rounded-full shadow-[0_0_8px_rgba(193,225,193,0.8)]"
        />
      </div>
      
      <p className="text-[10px] font-bold text-mindcare-textSecondary/60 uppercase tracking-[0.1em] mt-0.5 z-10">
        {getFullDate(time)}
      </p>
    </motion.div>
  );
}
