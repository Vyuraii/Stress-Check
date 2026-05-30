import React from 'react';
import { motion } from 'framer-motion';

export default function PandaCharacter({ state, duration }) {
  // state: ready | inhale | hold | exhale | stretch_shoulders | relax
  
  const isBreathing = ['inhale', 'hold1', 'hold2', 'exhale'].includes(state);
  const isInhaling = state === 'inhale';
  const isExhaling = state === 'exhale';
  const isHolding = state === 'hold1' || state === 'hold2';

  const durationSec = duration || 4;

  return (
    <div className="relative w-72 h-72 flex items-center justify-center">
      <svg width="240" height="240" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Shadow */}
        <ellipse cx="120" cy="210" rx="60" ry="12" fill="black" opacity="0.05" />

        <motion.g 
          animate={isBreathing ? {
            y: isInhaling || isHolding ? -12 : 0,
            scale: isInhaling || isHolding ? 1.05 : 1
          } : state === 'stretch_shoulders' ? {
            y: [0, -10, 0],
            rotate: [-2, 2, -2]
          } : {}}
          transition={{ duration: durationSec, ease: "easeInOut", repeat: state === 'stretch_shoulders' ? Infinity : 0 }}
        >
          {/* Ears */}
          <motion.circle 
            cx="75" cy="65" r="18" fill="#333" 
            animate={isInhaling ? { rotate: -10, x: -2 } : { rotate: 0, x: 0 }}
          />
          <motion.circle 
            cx="165" cy="65" r="18" fill="#333" 
            animate={isInhaling ? { rotate: 10, x: 2 } : { rotate: 0, x: 0 }}
          />

          {/* Body */}
          <motion.path 
            d="M120 70C80 70 50 100 50 150C50 200 80 220 120 220C160 220 190 200 190 150C190 100 160 70 120 70Z" 
            fill="white" stroke="#333" strokeWidth="2"
            animate={isBreathing ? {
              d: isInhaling || isHolding 
                ? "M120 65C70 65 40 95 40 150C40 205 70 225 120 225C170 225 200 205 200 150C200 95 170 65 120 65Z"
                : "M120 70C80 70 50 100 50 150C50 200 80 220 120 220C160 220 190 200 190 150C190 100 160 70 120 70Z"
            } : {}}
            transition={{ duration: durationSec, ease: "easeInOut" }}
          />

          {/* Arms */}
          <motion.path 
            d="M60 130C45 130 35 150 40 170" 
            stroke="#333" strokeWidth="20" strokeLinecap="round" 
            animate={isInhaling || isHolding ? { rotate: -20, x: -5, y: -5 } : { rotate: 0 }}
            transition={{ duration: durationSec }}
            style={{ originX: '60px', originY: '130px' }}
          />
          <motion.path 
            d="M180 130C195 130 205 150 200 170" 
            stroke="#333" strokeWidth="20" strokeLinecap="round" 
            animate={isInhaling || isHolding ? { rotate: 20, x: 5, y: -5 } : { rotate: 0 }}
            transition={{ duration: durationSec }}
            style={{ originX: '180px', originY: '130px' }}
          />

          {/* Eyes Patches */}
          <ellipse cx="95" cy="115" rx="15" ry="18" fill="#333" />
          <ellipse cx="145" cy="115" rx="15" ry="18" fill="#333" />

          {/* Eyes */}
          <motion.g
            animate={isHolding || isInhaling ? { scaleY: 0.1 } : { scaleY: 1 }}
            transition={{ duration: 0.3 }}
            style={{ originY: '115px' }}
          >
            <circle cx="95" cy="115" r="4" fill="white" />
            <circle cx="145" cy="115" r="4" fill="white" />
          </motion.g>

          {/* Nose */}
          <path d="M115 130C115 130 120 135 125 130" stroke="#333" strokeWidth="3" strokeLinecap="round" />
          
          {/* Mouth */}
          <motion.path 
            animate={isExhaling ? {
              d: "M110 150C110 150 120 160 130 150",
              scale: 1.2
            } : {
              d: "M115 145H125",
              scale: 1
            }}
            stroke="#333" strokeWidth="2" strokeLinecap="round"
          />

          {/* Belly Detail */}
          <motion.circle 
            cx="120" cy="170" r="30" fill="#F0F0F0" 
            animate={isInhaling || isHolding ? { scale: 1.2 } : { scale: 1 }}
            transition={{ duration: durationSec }}
          />
        </motion.g>
      </svg>
    </div>
  );
}
