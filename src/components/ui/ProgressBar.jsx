import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

const ProgressBar = ({ current, total, className = '' }) => {
  const percentage = Math.min(Math.max((current / total) * 100, 0), 100);

  return (
    <div className={`w-full ${className}`}>
      <div className="h-2.5 bg-[#F0F5EC] rounded-full overflow-hidden border border-[rgba(45,80,22,0.1)] shadow-inner">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="h-full bg-mindcare-forestMoss rounded-full"
        />
      </div>
    </div>
  );
};

ProgressBar.propTypes = {
  current: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  className: PropTypes.string,
};

export default ProgressBar;
