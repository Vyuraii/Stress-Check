import React from 'react';

const LeafSVG = () => (
  <svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <path d="M50 5 C20 20, 5 50, 10 90 C15 120, 40 135, 50 135 C60 135, 85 120, 90 90 C95 50, 80 20, 50 5 Z" fill="currentColor"/>
    <line x1="50" y1="10" x2="50" y2="130" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
    <line x1="50" y1="40" x2="30" y2="60" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
    <line x1="50" y1="55" x2="70" y2="72" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
    <line x1="50" y1="70" x2="28" y2="88" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
    <line x1="50" y1="85" x2="72" y2="100" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
  </svg>
);

const ForestBackground = () => {
  const leaves = [
    { id: 1, top: '4%', right: '3%', size: '120px', rotation: '15deg', opacity: 0.08, color: '#2D5016', animated: true, delay: '0s' },
    { id: 2, top: '8%', right: '8%', size: '80px', rotation: '-20deg', opacity: 0.06, color: '#4A7C2F' },
    { id: 3, top: '15%', left: '1%', size: '70px', rotation: '45deg', opacity: 0.07, color: '#3D5A2A' },
    { id: 4, top: '35%', right: '2%', size: '90px', rotation: '-10deg', opacity: 0.07, color: '#2D5016', animated: true, delay: '2s' },
    { id: 5, top: '50%', left: '0.5%', size: '60px', rotation: '30deg', opacity: 0.06, color: '#4A7C2F' },
    { id: 6, top: '65%', right: '5%', size: '75px', rotation: '25deg', opacity: 0.08, color: '#3D5A2A' },
    { id: 7, top: '75%', left: '2%', size: '85px', rotation: '-35deg', opacity: 0.07, color: '#2D5016', animated: true, delay: '4s' },
    { id: 8, top: '85%', right: '1%', size: '65px', rotation: '50deg', opacity: 0.06, color: '#4A7C2F' },
    { id: 9, top: '25%', right: '15%', size: '45px', rotation: '-45deg', opacity: 0.05, color: '#8FAF6A' },
    { id: 10, top: '55%', right: '12%', size: '55px', rotation: '70deg', opacity: 0.05, color: '#8FAF6A' },
    { id: 11, top: '40%', left: '3%', size: '50px', rotation: '-60deg', opacity: 0.06, color: '#3D5A2A' },
    { id: 12, top: '90%', left: '5%', size: '100px', rotation: '20deg', opacity: 0.07, color: '#2D5016' },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
      {leaves.map((leaf) => (
        <div
          key={leaf.id}
          style={{
            position: 'absolute',
            top: leaf.top,
            left: leaf.left,
            right: leaf.right,
            width: leaf.size,
            height: leaf.size,
            opacity: leaf.opacity,
            color: leaf.color,
            '--rotation': leaf.rotation,
            transform: `rotate(${leaf.rotation})`,
            animation: leaf.animated ? `leafFloat 6s ease-in-out infinite` : 'none',
            animationDelay: leaf.delay || '0s',
          }}
        >
          <LeafSVG />
        </div>
      ))}
    </div>
  );
};

export default ForestBackground;
