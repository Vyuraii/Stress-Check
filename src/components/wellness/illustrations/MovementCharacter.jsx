import React from 'react';
import { motion } from 'framer-motion';

export default function MovementCharacter({ type }) {
  // type: neck | shoulder | back | walk | relax
  
  const variants = {
    neck: {
      head: { rotate: [-15, 15, -15], transition: { duration: 3, repeat: Infinity, ease: "easeInOut" } },
      body: { y: 0 }
    },
    shoulder: {
      head: { y: [0, -2, 0], transition: { duration: 2, repeat: Infinity } },
      shoulders: { y: [-5, 5, -5], transition: { duration: 2, repeat: Infinity, ease: "easeInOut" } }
    },
    back: {
      body: { rotate: [-10, 10, -10], transition: { duration: 4, repeat: Infinity, ease: "easeInOut" } },
      arms: { rotate: [-20, 20, -20], transition: { duration: 4, repeat: Infinity } }
    },
    walk: {
      body: { y: [-4, 4, -4], transition: { duration: 0.6, repeat: Infinity } },
      legs: { scaleY: [1, 0.8, 1], transition: { duration: 0.6, repeat: Infinity } },
      arms: { rotate: [-30, 30, -30], transition: { duration: 0.6, repeat: Infinity } }
    },
    relax: {
      body: { scale: [1, 1.05, 1], transition: { duration: 4, repeat: Infinity, ease: "easeInOut" } },
      arms: { y: [0, -5, 0], transition: { duration: 4, repeat: Infinity } }
    }
  };

  const v = variants[type] || variants.relax;

  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Shadow */}
        <ellipse cx="100" cy="185" rx="40" ry="10" fill="#000" opacity="0.05" />

        <motion.g animate={v.body}>
          {/* Main Body */}
          <path d="M100 60C70 60 50 80 50 120C50 160 70 180 100 180C130 180 150 160 150 120C150 80 130 60 100 60Z" fill="#C2D9C0" />
          
          {/* Shoulders / Upper Body */}
          <motion.g animate={v.shoulders}>
            <path d="M60 90C60 90 80 80 100 80C120 80 140 90 140 90" stroke="#C2D9C0" strokeWidth="20" strokeLinecap="round" />
          </motion.g>

          {/* Head */}
          <motion.g animate={v.head} style={{ originX: "100px", originY: "70px" }}>
            <circle cx="100" cy="50" r="30" fill="#C2D9C0" />
            {/* Face */}
            <circle cx="85" cy="50" r="3" fill="#42385E" />
            <circle cx="115" cy="50" r="3" fill="#42385E" />
            <path d="M95 65C95 65 100 70 105 65" stroke="#42385E" strokeWidth="2" strokeLinecap="round" />
          </motion.g>

          {/* Arms */}
          <motion.g animate={v.arms} style={{ originX: "100px", originY: "100px" }}>
             {/* Left Arm */}
             <path d="M55 100C40 110 30 130 35 150" stroke="#C2D9C0" strokeWidth="12" strokeLinecap="round" />
             {/* Right Arm */}
             <path d="M145 100C160 110 170 130 165 150" stroke="#C2D9C0" strokeWidth="12" strokeLinecap="round" />
          </motion.g>

          {/* Legs (only for walk) */}
          {type === 'walk' && (
            <motion.g animate={v.legs} style={{ originY: "180px" }}>
               <path d="M80 170V190" stroke="#C2D9C0" strokeWidth="12" strokeLinecap="round" />
               <path d="M120 170V190" stroke="#C2D9C0" strokeWidth="12" strokeLinecap="round" />
            </motion.g>
          )}
        </motion.g>
      </svg>
    </div>
  );
}
