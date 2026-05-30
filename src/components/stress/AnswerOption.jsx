import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

export default function AnswerOption({ option, isSelected, onClick, disabled = false }) {
  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.01 }}
      whileTap={disabled ? {} : { scale: 0.99 }}
      onClick={() => !disabled && onClick(option.value)}
      disabled={disabled}
      className={`w-full flex items-center justify-between p-3 mb-1.5 rounded-[18px] transition-all duration-200 border ${
        isSelected
          ? 'bg-mindcare-mint border-mindcare-forestMoss/40 shadow-sm'
          : 'bg-[#F0F5EC] border-[rgba(45,80,22,0.12)] hover:border-mindcare-forestMoss/40 hover:bg-[#E8F2E3]'
      } disabled:opacity-60 disabled:cursor-not-allowed`}
      style={!isSelected ? { boxShadow: '0 2px 8px rgba(0,0,0,0.01)' } : {}}
    >
      <span className={`text-sm font-bold ${isSelected ? 'text-[#2D5016]' : 'text-[#3D5A2A]'}`}>
        {option.label}
      </span>
      <span className="text-lg md:text-xl">{option.emoji}</span>
    </motion.button>
  );
}

AnswerOption.propTypes = {
  option: PropTypes.shape({
    value: PropTypes.number.isRequired,
    label: PropTypes.string.isRequired,
    emoji: PropTypes.string.isRequired
  }).isRequired,
  isSelected: PropTypes.bool,
  onClick: PropTypes.func.isRequired,
  disabled: PropTypes.bool
};
