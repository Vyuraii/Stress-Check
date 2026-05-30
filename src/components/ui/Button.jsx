import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  onClick, 
  disabled = false,
  type = 'button',
  isLoading = false
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-bold transition-all duration-300 rounded-[24px] focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-mindcare-textPrimary text-white shadow-soft hover:shadow-premium hover:-translate-y-0.5 active:translate-y-0',
    secondary: 'bg-white text-mindcare-textPrimary border-2 border-mindcare-lavender/30 shadow-soft hover:shadow-premium hover:border-mindcare-lavender/60',
    ghost: 'bg-transparent text-mindcare-textSecondary hover:bg-mindcare-bg hover:text-mindcare-textPrimary',
    accent: 'bg-mindcare-textAccent text-white shadow-soft hover:shadow-premium hover:-translate-y-0.5',
    calm: 'bg-mindcare-textCalm text-white shadow-soft hover:shadow-premium hover:-translate-y-0.5',
  };

  const sizes = {
    sm: 'px-6 py-2.5 text-xs tracking-wider uppercase',
    md: 'px-8 py-4 text-sm tracking-wide',
    lg: 'px-10 py-5 text-lg',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      type={type}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      disabled={disabled || isLoading}
    >
      {isLoading ? (
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          <span>Sabar ya...</span>
        </div>
      ) : children}
    </motion.button>
  );
};

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'ghost', 'accent', 'calm']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  type: PropTypes.string,
  isLoading: PropTypes.bool
};

export default Button;
