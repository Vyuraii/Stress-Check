import React from 'react';
import PropTypes from 'prop-types';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { Brain, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StressIntro({ onStart, hasProgress }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-[60vh] px-8 py-12 text-center max-w-lg mx-auto bg-[#EBF3E6] rounded-[48px] border border-[rgba(45,80,22,0.12)] shadow-sm"
    >
      <motion.div 
        whileHover={{ rotate: [0, -5, 5, 0] }}
        className="w-24 h-24 bg-white/60 text-mindcare-forestMoss rounded-[32px] flex items-center justify-center mb-8 shadow-lg text-4xl border-4 border-white"
      >
        🧠
      </motion.div>
      
      <h1 className="font-heading text-5xl md:text-6xl font-bold text-[#2D5016] mb-6">
        Cek Stres
      </h1>
      
      <p className="text-[#3D5A2A] mb-10 text-xl max-w-sm leading-relaxed font-medium opacity-80">
        Mari luangkan sejenak untuk mendengarkan apa yang dirasakan oleh pikiran dan tubuhmu.
      </p>

      <div className="flex items-center gap-3 bg-white/60 px-8 py-4 rounded-[24px] border border-[rgba(45,80,22,0.1)] mb-12 text-md text-[#2D5016] font-bold group hover:border-mindcare-forestMoss/30 transition-all">
        <Clock size={20} className="text-mindcare-forestMoss group-hover:scale-110 transition-transform" />
        <span>Cukup 2 Menit</span>
      </div>

      <div className="w-full flex flex-col gap-4">
        {hasProgress ? (
          <>
            <Button onClick={() => onStart(true)} variant="primary" className="w-full py-5 text-xl shadow-lg">
              Lanjutkan Sesi
            </Button>
            <Button onClick={() => onStart(false)} variant="ghost" className="w-full py-4 text-md opacity-60">
              Mulai Dari Awal
            </Button>
          </>
        ) : (
          <Button onClick={() => onStart(false)} variant="primary" className="w-full py-5 text-xl shadow-lg">
            Mulai Sekarang
          </Button>
        )}
      </div>
    </motion.div>
  );
}


StressIntro.propTypes = {
  onStart: PropTypes.func.isRequired,
  hasProgress: PropTypes.bool
};
