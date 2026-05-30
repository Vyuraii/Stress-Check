import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import Card from '../ui/Card';

export default function MotivationalInsight({ text }) {
  if (!text) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-gradient-to-br from-[#F0EDF8] to-[#EDF5ED] border border-mindcare-lavender/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-28 h-28 bg-white/30 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10">
          <span className="text-2xl mb-2 block">✨</span>
          <p className="font-heading text-[17px] font-semibold text-mindcare-textPrimary leading-snug">
            {text}
          </p>
        </div>
      </Card>
    </motion.div>
  );
}

MotivationalInsight.propTypes = {
  text: PropTypes.string
};
