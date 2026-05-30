import React from 'react';
import { motion } from 'framer-motion';

const Butterfly = ({ delay = 0, x, y, color = "#FFB7B2" }) => (
  <motion.div
    initial={{ x, y, opacity: 0 }}
    animate={{ 
      x: [x, x + 40, x - 20, x + 10],
      y: [y, y - 50, y - 20, y - 60],
      opacity: [0, 0.4, 0.4, 0],
      rotate: [0, 15, -15, 0]
    }}
    transition={{ 
      duration: 12, 
      delay, 
      repeat: Infinity, 
      ease: "easeInOut" 
    }}
    className="absolute pointer-events-none select-none z-0"
    style={{ color }}
  >
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12,10c0,0-3-3-5-3S3,9,3,11s3,4,5,4c2,0,4-2,4-2s2,2,4,2s5-2,5-4s-2-4-4-4S12,10,12,10z"/>
    </svg>
  </motion.div>
);

const Firefly = ({ x, y, delay = 0 }) => (
  <motion.div
    initial={{ x, y, opacity: 0, scale: 0 }}
    animate={{ 
      opacity: [0, 0.6, 0],
      scale: [0, 1, 0],
      x: x + (Math.random() * 40 - 20),
      y: y + (Math.random() * 40 - 20)
    }}
    transition={{ 
      duration: 4 + Math.random() * 4, 
      delay, 
      repeat: Infinity, 
      ease: "easeInOut" 
    }}
    className="absolute w-1.5 h-1.5 bg-[#FFF9C4] rounded-full blur-[1px] z-0"
  />
);

const Leaf = ({ x, y, delay = 0, rotation = 0, color = "#2D5016" }) => (
  <motion.div
    initial={{ x, y, opacity: 0, rotate: rotation }}
    animate={{ 
      y: y + 100,
      x: x + 50,
      opacity: [0, 0.08, 0],
      rotate: rotation + 45
    }}
    transition={{ 
      duration: 10 + Math.random() * 5, 
      delay, 
      repeat: Infinity, 
      ease: "linear" 
    }}
    className="absolute pointer-events-none z-0"
    style={{ color }}
  >
    <svg width="30" height="30" viewBox="0 0 100 140" fill="currentColor">
      <path d="M50 5 C20 20, 5 50, 10 90 C15 120, 40 135, 50 135 C60 135, 85 120, 90 90 C95 50, 80 20, 50 5 Z" />
    </svg>
  </motion.div>
);

const Critter = ({ emoji, x, y, delay = 0, animateType = "float" }) => {
  const variants = {
    float: {
      y: [y, y - 10, y],
      transition: { duration: 4, repeat: Infinity, ease: "easeInOut", delay }
    },
    peek: {
      x: [x, x + 10, x],
      transition: { duration: 6, repeat: Infinity, ease: "easeInOut", delay }
    },
    hop: {
      y: [y, y - 15, y],
      scaleX: [1, 1.1, 1],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: delay + 2 }
    }
  };

  return (
    <motion.div
      initial={{ x, y, opacity: 0 }}
      animate={{ opacity: 0.15 }}
      className="absolute text-3xl select-none pointer-events-none z-0"
    >
      <motion.div animate={animateType}>
        {emoji}
      </motion.div>
    </motion.div>
  );
};

export default function AnimatedForest() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden select-none z-0">
      {/* Background Layered Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F5F3EE] via-[#EBF3E6] to-[#DFF0D8] opacity-50" />
      
      {/* Butterflies */}
      <Butterfly x="10vw" y="20vh" delay={0} color="#FFB7B2" />
      <Butterfly x="70vw" y="40vh" delay={4} color="#B2E2F2" />
      <Butterfly x="40vw" y="60vh" delay={2} color="#D8B2F2" />

      {/* Fireflies */}
      {[...Array(12)].map((_, i) => (
        <Firefly 
          key={i} 
          x={`${Math.random() * 100}vw`} 
          y={`${Math.random() * 100}vh`} 
          delay={Math.random() * 5} 
        />
      ))}

      {/* Floating Leaves */}
      {[...Array(10)].map((_, i) => (
        <Leaf 
          key={i} 
          x={`${Math.random() * 100}vw`} 
          y="-10vh" 
          delay={Math.random() * 10} 
          rotation={Math.random() * 360}
          color={i % 2 === 0 ? "#2D5016" : "#4A7C2F"}
        />
      ))}

      {/* Forest Critters */}
      <Critter emoji="🐰" x="5vw" y="85vh" animateType="peek" delay={1} />
      <Critter emoji="🐦" x="85vw" y="15vh" animateType="hop" delay={2} />
      <Critter emoji="🐱" x="90vw" y="80vh" animateType="float" delay={3} />
      <Critter emoji="🐹" x="15vw" y="10vh" animateType="float" delay={0.5} />

      {/* Clouds / Mist */}
      <motion.div 
        animate={{ x: ["-20vw", "120vw"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-10 left-0 text-6xl opacity-[0.03] text-mindcare-forestDeep"
      >
        ☁️
      </motion.div>
      <motion.div 
        animate={{ x: ["120vw", "-20vw"] }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute top-40 left-0 text-7xl opacity-[0.02] text-mindcare-forestDeep"
      >
        ☁️
      </motion.div>

      {/* Soft Blur Blobs */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-mindcare-mint/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-mindcare-sage/10 rounded-full blur-3xl" />
    </div>
  );
}
