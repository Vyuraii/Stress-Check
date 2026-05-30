import React from 'react';
import { motion } from 'framer-motion';

export default function CapybaraCharacter({ state }) {
  // state: walk | idle | relax
  
  const isWalking = state === 'walk';

  return (
    <div className="relative w-72 h-72 flex items-center justify-center">
      <svg width="240" height="240" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Shadow */}
        <motion.ellipse 
          cx="120" cy="200" rx="70" ry="15" fill="black" opacity="0.05" 
          animate={isWalking ? { scaleX: [1, 1.1, 1] } : {}}
          transition={{ duration: 0.6, repeat: Infinity }}
        />

        <motion.g
          animate={isWalking ? {
            y: [-2, 2, -2],
            rotate: [-1, 1, -1]
          } : {
            y: [0, -3, 0]
          }}
          transition={{ duration: isWalking ? 0.6 : 3, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Back Leg Left */}
          <motion.rect 
            x="140" y="160" width="20" height="40" rx="10" fill="#8B5E3C" 
            animate={isWalking ? { y: [-5, 5, -5], rotate: [10, -10, 10] } : {}}
            transition={{ duration: 0.6, repeat: Infinity }}
          />
          {/* Front Leg Left */}
          <motion.rect 
            x="70" y="160" width="20" height="40" rx="10" fill="#8B5E3C" 
            animate={isWalking ? { y: [5, -5, 5], rotate: [-10, 10, -10] } : {}}
            transition={{ duration: 0.6, repeat: Infinity }}
          />

          {/* Body Main */}
          <rect x="60" y="90" width="120" height="90" rx="45" fill="#A67B5B" />
          
          {/* Neck Area */}
          <rect x="50" y="80" width="60" height="70" rx="30" fill="#A67B5B" />

          {/* Head */}
          <motion.g
            animate={isWalking ? { rotate: [-2, 2, -2] } : { rotate: [0, 5, 0] }}
            transition={{ duration: isWalking ? 0.6 : 4, repeat: Infinity }}
            style={{ originX: '80px', originY: '110px' }}
          >
            <rect x="40" y="60" width="70" height="60" rx="25" fill="#A67B5B" />
            {/* Nose Area */}
            <rect x="35" y="85" width="40" height="35" rx="15" fill="#8B5E3C" opacity="0.3" />
            {/* Eyes (always chill/squinty) */}
            <rect x="55" y="80" width="8" height="2" rx="1" fill="#333" />
            {/* Ear */}
            <circle cx="95" cy="75" r="8" fill="#8B5E3C" />
            {/* Nose Dot */}
            <circle cx="45" cy="100" r="3" fill="#333" />
          </motion.g>

          {/* Back Leg Right */}
          <motion.rect 
            x="160" y="165" width="20" height="40" rx="10" fill="#8B5E3C" 
            animate={isWalking ? { y: [5, -5, 5], rotate: [-10, 10, -10] } : {}}
            transition={{ duration: 0.6, repeat: Infinity }}
          />
          {/* Front Leg Right */}
          <motion.rect 
            x="90" y="165" width="20" height="40" rx="10" fill="#8B5E3C" 
            animate={isWalking ? { y: [-5, 5, -5], rotate: [10, -10, 10] } : {}}
            transition={{ duration: 0.6, repeat: Infinity }}
          />

          {/* Tiny Tail */}
          <circle cx="180" cy="140" r="5" fill="#A67B5B" />
        </motion.g>

        {/* Interaction: Orange on head (Capybara iconic look) */}
        <motion.g
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <circle cx="85" cy="55" r="12" fill="#FFA500" />
          <path d="M85 45V40" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" />
        </motion.g>
      </svg>
    </div>
  );
}
