import React, { useState, useContext, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, CalendarDays, Award, LogOut, Edit3, Check, X, Brain, BookOpen, Wind, Flame } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import { AppContext } from '../context/AppContext';

export default function Profil() {
  const navigate = useNavigate();
  const { user, logout, updateName } = useAuth();
  const { history } = useContext(AppContext);
  const sessions = Array.isArray(history) ? history : [];

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const stats = useMemo(() => {
    const totalSessions = sessions.length;
    const stressSessions = sessions.filter(s => typeof s.stressScore === 'number');
    const avgStress = stressSessions.length > 0
      ? (stressSessions.reduce((sum, s) => sum + s.stressScore, 0) / stressSessions.length).toFixed(1)
      : '-';
    const journalCount = sessions.filter(s => s.journalEntries && Object.keys(s.journalEntries).length > 0).length;

    // Calculate longest streak
    const dates = new Set(sessions.map(s => s.date));
    const sortedDates = [...dates].sort();
    let maxStreak = 0, currentStreak = 0;
    for (let i = 0; i < sortedDates.length; i++) {
      if (i === 0) { currentStreak = 1; }
      else {
        const prev = new Date(sortedDates[i - 1]);
        const curr = new Date(sortedDates[i]);
        const diff = (curr - prev) / (1000 * 60 * 60 * 24);
        currentStreak = diff === 1 ? currentStreak + 1 : 1;
      }
      maxStreak = Math.max(maxStreak, currentStreak);
    }

    return { totalSessions, avgStress, journalCount, maxStreak };
  }, [sessions]);

  const daysSinceJoin = useMemo(() => {
    if (!user?.joinDate) return 0;
    return Math.floor((Date.now() - new Date(user.joinDate).getTime()) / (1000 * 60 * 60 * 24));
  }, [user?.joinDate]);

  const handleSaveName = () => {
    if (editName.trim() && editName.trim() !== user?.name) {
      updateName(editName.trim());
    }
    setIsEditing(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  if (!user) return null;

  return (
    <div className="flex flex-col gap-8 pb-12 max-w-2xl mx-auto">
      {/* Header Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#E8F2E3] rounded-3xl p-8 border border-[rgba(45,80,22,0.12)] text-center"
      >
        <div className="w-20 h-20 bg-mindcare-forestDeep text-white rounded-full flex items-center justify-center mx-auto mb-5 text-3xl font-bold shadow-lg">
          {user.name?.charAt(0)?.toUpperCase() || 'U'}
        </div>

        {isEditing ? (
          <div className="flex items-center justify-center gap-2 mb-3">
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="px-4 py-2 rounded-xl border border-[rgba(45,80,22,0.3)] bg-white text-[#2D5016] font-bold text-xl text-center focus:outline-none focus:border-[#4A7C2F]"
              autoFocus
            />
            <button onClick={handleSaveName} className="p-2 text-green-600 hover:bg-green-50 rounded-lg"><Check size={20} /></button>
            <button onClick={() => { setIsEditing(false); setEditName(user.name); }} className="p-2 text-red-400 hover:bg-red-50 rounded-lg"><X size={20} /></button>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2 mb-3">
            <h1 className="font-heading text-3xl font-bold text-[#2D5016]">{user.name}</h1>
            <button onClick={() => setIsEditing(true)} className="p-1.5 text-[#3D5A2A]/40 hover:text-[#2D5016] transition-colors">
              <Edit3 size={16} />
            </button>
          </div>
        )}

        <div className="flex items-center justify-center gap-2 text-sm text-[#3D5A2A] font-medium opacity-70 mb-4">
          <Mail size={14} /> {user.email}
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-[#3D5A2A] font-medium opacity-50 mb-4">
          <CalendarDays size={14} />
          Bergabung sejak {new Date(user.joinDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4EAC8] rounded-full">
          <Award size={14} className="text-[#2D5016]" />
          <span className="text-xs font-bold text-[#2D5016]">Careling sejak {daysSinceJoin} hari</span>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { icon: Brain, label: 'Total Sesi', value: stats.totalSessions, color: 'bg-[#F0F5EC]' },
          { icon: Flame, label: 'Rata-rata Stres', value: stats.avgStress, color: 'bg-[#E8F2E3]' },
          { icon: BookOpen, label: 'Jurnal Ditulis', value: stats.journalCount, color: 'bg-[#DFF0D8]' },
          { icon: Wind, label: 'Streak Terpanjang', value: `${stats.maxStreak} hari`, color: 'bg-[#D4EAC8]' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`${stat.color} rounded-2xl p-5 border border-[rgba(45,80,22,0.12)] text-center`}
          >
            <stat.icon size={20} className="text-mindcare-forestMoss mx-auto mb-2" />
            <p className="text-2xl font-bold text-[#2D5016]">{stat.value}</p>
            <p className="text-[10px] font-bold text-[#3D5A2A] uppercase tracking-wider opacity-60 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Logout */}
      <button
        onClick={() => setShowLogoutConfirm(true)}
        className="w-full py-4 border-2 border-red-200 text-red-400 rounded-2xl font-bold hover:bg-red-50 transition-all flex items-center justify-center gap-2"
      >
        <LogOut size={18} /> Keluar dari MindCare
      </button>

      {/* Logout Confirm Modal */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm"
            onClick={() => setShowLogoutConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center"
            >
              <div className="text-5xl mb-4">🌿</div>
              <h3 className="font-heading text-xl font-bold text-[#2D5016] mb-2">Yakin ingin keluar?</h3>
              <p className="text-sm text-[#3D5A2A] opacity-70 mb-6">Data kamu tetap tersimpan dengan aman.</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="flex-1 py-3 rounded-xl bg-[#E8F2E3] text-[#2D5016] font-bold hover:bg-[#DFF0D8] transition-colors"
                >
                  Batal
                </button>
                <button
                  onClick={handleLogout}
                  className="flex-1 py-3 rounded-xl bg-red-500 text-white font-bold hover:bg-red-600 transition-colors"
                >
                  Keluar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
