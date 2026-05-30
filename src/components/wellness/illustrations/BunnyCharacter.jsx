import React from 'react';
import { motion } from 'framer-motion';

export default function BunnyCharacter({ state }) {
  // state: neck | relax | idle
  
  const isNeck = state === 'neck';

  return (
    <div className="relative w-72 h-72 flex items-center justify-center">
      <svg width="240" height="240" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="120" cy="205" rx="50" ry="10" fill="black" opacity="0.05" />

        <motion.g
          animate={isNeck ? { y: [0, -2, 0] } : { y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {/* Body */}
          <path d="M120 120C90 120 70 140 70 170C70 200 90 210 120 210C150 210 170 200 170 170C170 140 150 120 120 120Z" fill="#F8E8EE" stroke="#333" strokeWidth="1" />
          
          {/* Paws */}
          <circle cx="90" cy="190" r="12" fill="#F8E8EE" stroke="#333" strokeWidth="1" />
          <circle cx="150" cy="190" r="12" fill="#F8E8EE" stroke="#333" strokeWidth="1" />

          {/* Head Group */}
          <motion.g
            animate={isNeck ? { rotate: [-20, 20, -20] } : { rotate: [0, 2, -2, 0] }}
            transition={{ duration: isNeck ? 3 : 5, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: '120px', originY: '130px' }}
          >
            {/* Ears */}
            <motion.path 
              d="M100 80C100 80 90 30 105 30C120 30 110 80 110 80" fill="#F8E8EE" stroke="#333" strokeWidth="1" 
              animate={isNeck ? { rotate: [-10, 10, -10] } : {}}
            />
            <motion.path 
              d="M140 80C140 80 150 30 135 30C120 30 130 80 130 80" fill="#F8E8EE" stroke="#333" strokeWidth="1" 
              animate={isNeck ? { rotate: [10, -10, 10] } : {}}
            />
            {/* Inner Ears */}
            <path d="M103 75C103 75 98 45 105 45C112 45 107 75 107 75" fill="#FFC0CB" opacity="0.5" />
            <path d="M137 75C137 75 142 45 135 45C128 45 133 75 133 75" fill="#FFC0CB" opacity="0.5" />

            {/* Head Face */}
            <circle cx="120" cy="100" r="45" fill="#F8E8EE" stroke="#333" strokeWidth="1" />
            
            {/* Eyes */}
            <motion.g animate={{ scaleY: [1, 0.1, 1] }} transition={{ duration: 4, repeat: Infinity, delay: 1 }}>
              <circle cx="105" cy="100" r="4" fill="#333" />
              <circle cx="135" cy="100" r="4" fill="#333" />
            </motion.g>

            {/* Nose */}
            <path d="M118 112L122 112L120 115Z" fill="#FFC0CB" stroke="#333" strokeWidth="1" />
            
            {/* Cheeks */}
            <circle cx="90" cy="110" r="8" fill="#FFC0CB" opacity="0.3" />
            <circle cx="150" cy="110" r="8" fill="#FFC0CB" opacity="0.3" />
          </motion.g>

          {/* Tail */}
          <circle cx="165" cy="195" r="10" fill="#F8E8EE" stroke="#333" strokeWidth="1" />
        </motion.g>
      </svg>
    </div>
  );
}
