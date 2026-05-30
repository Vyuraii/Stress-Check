import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

const MOODS = [
  { id: 'happy', emoji: '😊', label: 'Bahagia', color: 'bg-[#DFF0D8]', activeColor: 'bg-mindcare-mint', textColor: '#2D5016' },
  { id: 'neutral', emoji: '😐', label: 'Biasa Saja', color: 'bg-[#F0F5EC]', activeColor: 'bg-mindcare-mint', textColor: '#2D5016' },
  { id: 'sad', emoji: '😢', label: 'Sedih', color: 'bg-[#E4EFE0]', activeColor: 'bg-mindcare-mint', textColor: '#2D5016' },
  { id: 'angry', emoji: '😠', label: 'Frustrasi', color: 'bg-[#E1EDD8]', activeColor: 'bg-mindcare-mint', textColor: '#2D5016' }
];

export default function ManualMoodSelector({ selected, onSelect, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center max-w-2xl mx-auto w-full"
    >
      <div className="text-6xl mb-8">🌿</div>
      <h2 className="font-heading text-4xl font-bold text-mindcare-textPrimary mb-4">
        {title || "Bagaimana perasaanmu?"}
      </h2>
      <p className="text-mindcare-textSecondary text-lg mb-12 max-w-[400px] leading-relaxed">
        {subtitle || "Pilih emosi yang paling menggambarkan apa yang sedang kamu rasakan saat ini."}
      </p>

      <div className="grid grid-cols-2 gap-6 w-full max-w-xl">
        {MOODS.map((mood) => (
          <motion.button
            key={mood.id}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(mood.id)}
            className={`flex flex-col items-center justify-center py-8 rounded-[32px] border transition-all duration-200 shadow-sm ${
              selected === mood.id
                ? `${mood.activeColor} border-[rgba(45,80,22,0.2)] shadow-lg scale-105`
                : `${mood.color} border-[rgba(45,80,22,0.12)] hover:shadow-md`
            }`}
          >
            <span className="text-5xl mb-3">{mood.emoji}</span>
            <span className={`font-bold text-lg text-[#2D5016]`}>
              {mood.label}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}


ManualMoodSelector.propTypes = {
  selected: PropTypes.string,
  onSelect: PropTypes.func.isRequired,
  title: PropTypes.string,
  subtitle: PropTypes.string
};
