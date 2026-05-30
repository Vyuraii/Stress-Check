import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Brain, BookOpen, TrendingUp, User } from 'lucide-react';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { path: '/', label: 'Beranda', icon: Home },
  { path: '/stress-check', label: 'Cek', icon: Brain },
  { path: '/daily-story', label: 'Jurnal', icon: BookOpen },
  { path: '/insights', label: 'Insight', icon: TrendingUp },
  { path: '/profil', label: 'Profil', icon: User },
];

const BottomNav = React.memo(() => {
  return (
    <nav
      aria-label="Main navigation"
      className="md:hidden fixed bottom-6 left-4 right-4 bg-white/95 backdrop-blur-xl border border-mindcare-card/30 rounded-[32px] shadow-[0_8px_32px_rgba(0,0,0,0.08)] pb-[env(safe-area-inset-bottom)] z-50 px-2 overflow-hidden"
    >
      <div className="flex justify-around items-center h-16 max-w-md mx-auto relative">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            aria-label={item.label}
            className={({ isActive }) =>
              `relative z-10 flex flex-col items-center justify-center w-full h-full transition-all duration-300 ${
                isActive ? 'text-mindcare-lavender scale-110' : 'text-mindcare-textSecondary opacity-60'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <motion.div
                  animate={{ y: isActive ? -4 : 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="mb-0.5"
                >
                  <item.icon
                    size={22}
                    strokeWidth={isActive ? 2.8 : 2}
                    aria-hidden="true"
                  />
                </motion.div>
                <span className={`text-[9px] font-bold tracking-wider uppercase transition-all ${isActive ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
                  {item.label}
                </span>
                {isActive && (
                  <motion.div 
                    layoutId="bottom-nav-indicator"
                    className="absolute -bottom-2 w-1 h-1 bg-mindcare-lavender rounded-full"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
});


BottomNav.displayName = 'BottomNav';

export default BottomNav;
