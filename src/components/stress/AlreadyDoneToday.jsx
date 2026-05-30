import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

export default function AlreadyDoneToday({ result, onViewResult, onRestart }) {
  const levelLabels = {
    low: 'Stres Rendah',
    moderate: 'Stres Sedang',
    high: 'Stres Tinggi'
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-col items-center justify-center min-h-[60vh] px-8 py-12 text-center max-w-lg mx-auto bg-[#EBF3E6] rounded-[48px] border border-[rgba(45,80,22,0.12)] shadow-sm"
    >
      <div className="text-7xl mb-8">🌿</div>
      <h2 className="font-heading text-3xl font-bold text-[#2D5016] mb-4 leading-tight">
        Kamu sudah melakukan cek hari ini 💚
      </h2>
      
      {result && (
        <div className="mb-10 flex flex-col items-center">
          <p className="text-[#3D5A2A] mb-4 text-lg font-medium opacity-80">Hasil terakhirmu adalah:</p>
          <Badge 
            label={levelLabels[result.level] || result.level} 
            type={result.level} 
            className="px-8 py-2.5 text-lg font-bold shadow-sm" 
          />
        </div>
      )}

      <div className="w-full flex flex-col gap-4">
        <Button onClick={onViewResult} variant="primary" className="w-full py-4 text-lg">
          Lihat Hasil Saya
        </Button>
        <Button onClick={onRestart} variant="ghost" className="w-full py-4 text-lg opacity-60">
          Cek Lagi Saja
        </Button>
      </div>
    </motion.div>
  );
}


AlreadyDoneToday.propTypes = {
  result: PropTypes.shape({
    score: PropTypes.number,
    level: PropTypes.string
  }),
  onViewResult: PropTypes.func.isRequired,
  onRestart: PropTypes.func.isRequired
};
