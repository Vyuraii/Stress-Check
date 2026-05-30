import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../ui/Button';

export default function EmptyInsights() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center min-h-[65vh] text-center px-6"
    >
      <div className="text-7xl mb-6">🌱</div>
      <h2 className="font-heading text-2xl font-bold text-mindcare-textPrimary mb-3">
        Your journey starts here
      </h2>
      <p className="text-mindcare-textSecondary text-sm mb-10 max-w-[280px] leading-relaxed">
        Complete your first stress check or daily story to start seeing your wellness patterns.
      </p>
      <div className="w-full max-w-xs flex flex-col gap-3">
        <Button onClick={() => navigate('/stress-check')} variant="primary" className="w-full">
          Start Stress Check 🧠
        </Button>
        <Button onClick={() => navigate('/daily-story')} variant="ghost" className="w-full">
          Write Today's Story 📖
        </Button>
      </div>
    </motion.div>
  );
}
