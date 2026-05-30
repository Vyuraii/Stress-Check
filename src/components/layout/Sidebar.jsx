import React, { memo, useCallback } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Brain, BookMarked, BookOpen, BarChart2, TrendingUp, FolderOpen, BookOpenCheck, User, Info, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import logo from '../../assets/logo.png';
import useAuth from '../../hooks/useAuth';

const NAV_SECTIONS = [
  {
    label: 'NAVIGASI UTAMA',
    items: [
      { path: '/', label: 'Beranda', icon: Home },
      { path: '/stress-check', label: 'Cek Stres', icon: Brain },
      { path: '/daily-story', label: 'Jurnal Mood', icon: BookMarked },
      { path: '/wellness/bacaan', label: 'Cerita Harian', icon: BookOpen },
    ]
  },
  {
    label: 'ANALISIS & INSIGHT',
    items: [
      { path: '/laporan', label: 'Laporan Mingguan', icon: BarChart2 },
      { path: '/insights', label: 'Insight', icon: TrendingUp },
      { path: '/riwayat', label: 'Riwayat Harian', icon: FolderOpen },
    ]
  },
  {
    label: 'DUKUNGAN & INFO',
    items: [
      { path: '/edukasi', label: 'Edukasi', icon: BookOpenCheck },
      { path: '/profil', label: 'Profil', icon: User },
      { path: '/tentang', label: 'Tentang', icon: Info },
    ]
  }
];

const Sidebar = memo(function Sidebar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = useCallback(() => {
    logout();
    navigate('/login', { replace: true });
  }, [logout, navigate]);

  return (
    <aside className="hidden md:flex flex-col w-[240px] min-w-[240px] h-screen sticky top-0 left-0 bg-mindcare-forestFloor border-r border-mindcare-forestDeep/5 p-5 z-50 overflow-y-auto sidebar-scroll">
      {/* Logo */}
      <div className="mb-8 flex flex-col items-center justify-center">
        <div className="w-full flex justify-center">
          <div style={{
            width: '110px', height: '110px', borderRadius: '50%',
            background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '5px', boxShadow: '0 4px 16px rgba(45, 80, 22, 0.2)',
            border: '3px solid rgba(45, 80, 22, 0.2)', overflow: 'hidden'
          }}>
            <img src={logo} alt="MindCare" loading="eager" style={{
              width: '100%', height: '100%', objectFit: 'contain',
              objectPosition: 'center center', display: 'block', transform: 'scale(1.05)'
            }} />
          </div>
        </div>
        <p className="text-[10px] font-bold text-mindcare-forestMoss uppercase tracking-[0.3em] mt-4 opacity-70">
          Carelings Hub
        </p>
      </div>

      <div className="flex flex-col gap-1 flex-grow">
        {NAV_SECTIONS.map((section, sIdx) => (
          <div key={section.label} className={sIdx === 0 ? '' : 'mt-5'}>
            <p className="text-[10px] font-bold uppercase tracking-[0.1em] mb-2 ml-3" style={{ color: '#7C6F9F' }}>
              {section.label}
            </p>
            <nav className="flex flex-col gap-1" aria-label={section.label}>
              {section.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                      isActive
                        ? 'bg-[#2D5016] text-white shadow-sm'
                        : 'text-[#3D5A2A] hover:bg-[#EDF2E6]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <item.icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                      <span className="text-[14px] font-medium">{item.label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        ))}
      </div>

      {/* Logout / Keluar Button */}
      <div className="mt-auto pt-4 border-t border-mindcare-forestDeep/10">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-2.5 px-3 py-2.5 rounded-xl transition-all duration-200 text-[#3D5A2A] hover:bg-red-50 hover:text-red-600 focus:outline-none"
        >
          <LogOut size={18} strokeWidth={2} />
          <span className="text-[14px] font-medium">Keluar</span>
        </button>
      </div>

      {/* Footer */}
      <div className="pt-4">
        <p className="text-[9px] text-mindcare-textSecondary font-bold text-center opacity-30 tracking-widest uppercase">
          MindCare v1.0
        </p>
      </div>
    </aside>
  );
});

export default Sidebar;
