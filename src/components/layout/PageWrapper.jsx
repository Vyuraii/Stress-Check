import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import PropTypes from 'prop-types';

export default function PageWrapper({ children, title, className = "" }) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (title) {
      document.title = title;
    }
  }, [title]);

  const motionProps = shouldReduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.15 } }
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -10 },
        transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
      };

  return (
    <motion.main
      {...motionProps}
      role="main"
      className={`min-h-screen max-w-7xl mx-auto w-full px-4 ${className || 'pb-24 md:pb-12 md:px-12 pt-6 md:pt-14'}`}
    >
      {children}
    </motion.main>
  );
}

PageWrapper.propTypes = {
  children: PropTypes.node.isRequired,
  title: PropTypes.string,
};
