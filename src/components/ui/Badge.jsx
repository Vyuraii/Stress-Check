import React from 'react';
import PropTypes from 'prop-types';

const Badge = ({ label, type = 'default', className = '' }) => {
  const baseStyles = 'px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] border transition-all';
  
  const types = {
    default: 'bg-mindcare-cream text-mindcare-textPrimary border-mindcare-peach/30',
    low: 'bg-mindcare-sage/30 text-mindcare-textCalm border-mindcare-sage/50',
    moderate: 'bg-mindcare-butter/30 text-mindcare-textAccent border-mindcare-butter/50',
    high: 'bg-mindcare-pink/30 text-mindcare-rose border-mindcare-rose/50',
    mood: 'bg-white text-mindcare-textGentle border-mindcare-lavender/30 shadow-soft',
  };

  return (
    <span className={`${baseStyles} ${types[type] || types.default} ${className}`}>
      {label}
    </span>
  );
};

Badge.propTypes = {
  label: PropTypes.string.isRequired,
  type: PropTypes.oneOf(['default', 'low', 'moderate', 'high', 'mood']),
  className: PropTypes.string,
};

export default Badge;
