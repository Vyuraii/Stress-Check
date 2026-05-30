import React from 'react';
import { motion } from 'framer-motion';

export default function BreathingCharacter({ step, duration }) {
  // step: ready | inhale | hold1 | exhale | hold2
  
  const isHolding = step === 'hold1' || step === 'hold2';
  const isExhaling = step === 'exhale';
  const isInhaling = step === 'inhale';

  // Animation variants
  const bodyVariants = {
    ready: { scale: 1, y: 0 },
    inhale: { 
      scale: 1.15, 
      y: -10,
      transition: { duration: duration, ease: "easeInOut" }
    },
    hold1: { scale: 1.15, y: -10 },
    exhale: { 
      scale: 1, 
      y: 0,
      transition: { duration: duration, ease: "easeInOut" }
    },
    hold2: { scale: 1, y: 0 }
  };

  const armVariants = {
    ready: { rotate: 0 },
    inhale: { 
      rotate: -30,
      transition: { duration: duration, ease: "easeInOut" }
    },
    hold1: { rotate: -30 },
    exhale: { 
      rotate: 0,
      transition: { duration: duration, ease: "easeInOut" }
    },
    hold2: { rotate: 0 }
  };

  const eyeVariants = {
    ready: { scaleY: 1 },
    inhale: { scaleY: 0.2 }, // Closed eyes during deep breath
    hold1: { scaleY: 0.2 },
    exhale: { scaleY: 1 },
    hold2: { scaleY: 1 }
  };

  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      {/* Glow Effect */}
      <motion.div 
        animate={{
          scale: isInhaling || isHolding ? 1.4 : 1,
          opacity: isInhaling || isHolding ? 0.6 : 0.2,
        }}
        transition={{ duration: duration, ease: "easeInOut" }}
        className="absolute w-40 h-40 bg-mindcare-sky rounded-full blur-3xl"
      />

      <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Character Body */}
        <motion.g variants={bodyVariants} animate={step}>
          {/* Main Body Blob */}
          <path d="M100 40C60 40 40 70 40 110C40 150 60 180 100 180C140 180 160 150 160 110C160 70 140 40 100 40Z" fill="#D6C8F2" />
          
          {/* Cheeks */}
          <circle cx="70" cy="115" r="8" fill="#FFC0CB" opacity="0.6" />
          <circle cx="130" cy="115" r="8" fill="#FFC0CB" opacity="0.6" />

          {/* Eyes */}
          <motion.g variants={eyeVariants} animate={step}>
            <rect x="65" y="95" width="10" height="4" rx="2" fill="#42385E" />
            <rect x="125" y="95" width="10" height="4" rx="2" fill="#42385E" />
          </motion.g>

          {/* Mouth */}
          <motion.path 
            animate={{
              d: isExhaling ? "M90 135C90 135 100 145 110 135" : "M95 130H105",
              scale: isExhaling ? 1.5 : 1
            }}
            stroke="#42385E" strokeWidth="3" strokeLinecap="round" 
          />
        </motion.g>

        {/* Arms */}
        <motion.path 
          variants={armVariants}
          animate={step}
          d="M45 120C35 120 25 110 25 100" 
          stroke="#D6C8F2" strokeWidth="12" strokeLinecap="round" 
          style={{ originX: '45px', originY: '120px' }}
        />
        <motion.path 
          variants={armVariants}
          animate={step}
          d="M155 120C165 120 175 110 175 100" 
          stroke="#D6C8F2" strokeWidth="12" strokeLinecap="round" 
          style={{ originX: '155px', originY: '120px', scaleX: -1 }}
        />
      </svg>
    </div>
  );
}
