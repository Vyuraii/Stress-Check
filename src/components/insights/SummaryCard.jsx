import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import Card from '../ui/Card';

export default function SummaryCard({ icon, label, value, sub, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className={`${color || 'bg-white'} border border-[rgba(45,80,22,0.12)] flex flex-col gap-1 rounded-[28px]`}>
        <span className="text-2xl">{icon}</span>
        <p className="text-xs font-bold uppercase tracking-wider text-[#3D5A2A] mt-1 opacity-70">
          {label}
        </p>
        <p className="font-heading text-3xl font-bold text-[#2D5016] leading-none">
          {value ?? '—'}
        </p>
        {sub && (
          <p className="text-[10px] font-bold text-[#3D5A2A] opacity-50 uppercase tracking-tighter">{sub}</p>
        )}
      </Card>
    </motion.div>
  );
}

SummaryCard.propTypes = {
  icon: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  sub: PropTypes.string,
  color: PropTypes.string
};
