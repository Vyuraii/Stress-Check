import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  className = '', 
  hoverLift = false,
  padding = 'p-8',
  animate = true
}) => {
  const content = (
    <div className={`
      bg-white 
      rounded-[40px] 
      border border-mindcare-lavender/20 
      shadow-soft 
      ${padding} 
      ${className}
    `}>
      {children}
    </div>
  );

  if (!animate) return content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={hoverLift ? { 
        y: -8, 
        boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.08)",
        borderColor: "rgba(232, 225, 239, 0.6)"
      } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {content}
    </motion.div>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  hoverLift: PropTypes.bool,
  padding: PropTypes.string,
  animate: PropTypes.bool
};

export default Card;
