import React from 'react';
import { motion } from 'framer-motion';

export default function FloatingParticles() {
  const particles = Array.from({ length: 15 });
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-mindcare-peach opacity-20"
          initial={{ 
            x: Math.random() * 100 + '%', 
            y: Math.random() * 100 + '%',
            scale: Math.random() * 0.5 + 0.5 
          }}
          animate={{
            y: [null, Math.random() * -100 - 50 + 'px'],
            opacity: [0, 0.3, 0],
            scale: [null, Math.random() * 1.5]
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 10
          }}
          style={{
            backgroundColor: i % 2 === 0 ? '#F9C6B3' : '#B5D8D3'
          }}
        />
      ))}
    </div>
  );
}
