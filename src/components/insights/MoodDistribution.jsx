import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import Card from '../ui/Card';

const MOODS = [
  { id: 'happy',   emoji: '😊', label: 'Bahagia',      color: 'bg-[#DFF0D8]' },
  { id: 'neutral', emoji: '😐', label: 'Biasa Saja',   color: 'bg-[#F0F5EC]' },
  { id: 'sad',     emoji: '😢', label: 'Sedih',         color: 'bg-[#E4EFE0]' },
  { id: 'angry',   emoji: '😠', label: 'Frustrasi',     color: 'bg-[#E1EDD8]' }
];

export default function MoodDistribution({ distribution }) {
  const total = Object.values(distribution).reduce((a, b) => a + b, 0);
  const hasData = total > 0;

  return (
    <Card className="bg-[#EBF3E6] border border-[rgba(45,80,22,0.12)] shadow-sm p-6 h-full flex flex-col rounded-[32px]">
      <h3 className="font-bold text-[#2D5016] mb-6 text-lg">Suasana Hati Minggu Ini</h3>

      {!hasData ? (
        <div className="flex-grow flex items-center justify-center text-[#3D5A2A] text-lg font-medium bg-white/40 rounded-2xl border border-dashed border-[rgba(45,80,22,0.2)] py-10">
          Tulis Cerita Harian untuk melacak suasana hatimu.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {MOODS.map(({ id, emoji, label, color }) => {
            const count = distribution[id] || 0;
            const pct = total > 0 ? Math.round((count / total) * 100) : 0;
            return (
              <div key={id} className={`${color} rounded-[28px] p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow border border-[rgba(45,80,22,0.12)]`}>
                <span className="text-4xl">{emoji}</span>
                <p className="text-sm font-bold text-[#2D5016]">{label}</p>
                <div className="w-full bg-white/40 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full bg-white/70 rounded-full"
                  />
                </div>
                <p className="text-sm text-[#2D5016] font-bold">
                  {count} hari ({pct}%)
                </p>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}


MoodDistribution.propTypes = {
  distribution: PropTypes.shape({
    happy: PropTypes.number,
    sad: PropTypes.number,
    angry: PropTypes.number,
    neutral: PropTypes.number
  }).isRequired
};
