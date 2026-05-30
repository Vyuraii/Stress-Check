import React, { useContext, useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Brain, BookOpen, Wind, 
  Accessibility, Sparkles, ChevronRight, 
  MousePointer2, Music, CheckCircle2, Circle
} from 'lucide-react';
import { AppContext } from '../context/AppContext';
import { getGreeting } from '../utils/helpers';
import ClockWidget from '../components/ui/ClockWidget';
import { motion } from 'framer-motion';

// Wellness Components
import BreathingExercise from '../components/wellness/BreathingExercise';
import MovementExercise from '../components/wellness/MovementExercise';
import GroundingExercise from '../components/wellness/GroundingExercise';

/* ──────────────────────────────────────────
   Home Dashboard — Target & Mood INLINE
   ────────────────────────────────────────── */

const CHECKLIST_ITEMS = [
  { id: 'stress', label: 'Cek Stres hari ini' },
  { id: 'journal', label: 'Tulis jurnal hari ini' },
  { id: 'breathing', label: 'Latihan napas' },
];

const MOOD_MAP = { happy: '😊', sad: '😢', angry: '😠', neutral: '😐' };
const MOOD_LABELS_MAP = { happy: 'Bahagia', neutral: 'Biasa Saja', sad: 'Sedih', angry: 'Frustrasi' };
const DAYS = ['SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB', 'MIN'];

export default function Home() {
  const { history, setOpenTool } = useContext(AppContext);
  const navigate = useNavigate();
  
  // Stabilize derived data with useMemo
  const today = useMemo(() => new Date().toISOString().split('T')[0], []);
  const todaySession = useMemo(() => {
    return history.find(s => s.date === today) || null;
  }, [history, today]);

  // ── Checklist status ──
  const checklistStatus = useMemo(() => ({
    stress: !!todaySession?.stressLevel,
    journal: !!(todaySession?.journalEntries && Object.keys(todaySession.journalEntries).length > 0),
    breathing: !!todaySession?.breathingDone
  }), [todaySession]);

  // ── Mood 7 Days ──
  const recentDates = useMemo(() => {
    const dates = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      dates.push(d.toISOString().split('T')[0]);
    }
    return dates;
  }, []);

  return (
    <div className="relative">
      {/* Background Blobs */}
      <div className="blob top-[-100px] left-[-100px] opacity-20 bg-mindcare-forestMoss" />
      <div className="blob bottom-[-100px] right-[20%] opacity-10 bg-mindcare-forestDeep" />

      {/* Main Content */}
      <main className="space-y-12">
        
        {/* ═══════ Header Section — 2 Columns ═══════ */}
        <header className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT: Greeting + Clock (≈65%) */}
            <div className="lg:col-span-7">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="z-10"
              >
                <h2 className="font-playful text-2xl text-mindcare-forestMoss font-bold mb-1">Hai Carelings 👋</h2>
                <h1 className="font-heading text-4xl md:text-5xl font-bold text-mindcare-textPrimary leading-tight max-w-2xl">
                  Selamat datang di MindCare
                </h1>
                
                <div className="flex flex-wrap items-center gap-4 mt-6">
                  <div className="flex items-center gap-2 text-mindcare-forestMoss font-bold text-[11px] bg-mindcare-forestMoss/10 px-4 py-2 rounded-2xl border border-mindcare-forestMoss/10">
                    <div className="w-1.5 h-1.5 bg-mindcare-mint rounded-full animate-pulse" />
                    Ruang Amanmu
                  </div>
                  <ClockWidget />
                </div>
              </motion.div>
            </div>

            {/* RIGHT: Target Harianmu + Mood 7 Hari (≈35%) */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {/* Target Harianmu Card */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-[#EBF3E6] rounded-3xl p-5 border border-[rgba(45,80,22,0.12)] shadow-sm"
              >
                <h3 className="text-[10px] font-bold text-[#2D5016] uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                  Target Harianmu
                </h3>
                <div className="space-y-3">
                  {CHECKLIST_ITEMS.map((item) => {
                    const isDone = checklistStatus[item.id];
                    return (
                      <div key={item.id} className="flex items-center gap-3 w-full text-left py-1">
                        <motion.div 
                          initial={false}
                          animate={{ 
                            scale: isDone ? [1, 1.2, 1] : 1,
                            color: isDone ? '#4A7C2F' : '#D1DBBD'
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          {isDone ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                        </motion.div>
                        <span className={`text-xs font-bold transition-all duration-300 ${
                          isDone 
                            ? 'line-through text-[#3D5A2A] opacity-40' 
                            : 'text-[#2D5016]'
                        }`}>
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Mood 7 Hari Card */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-[#F0F5EC] rounded-3xl p-4 border border-[rgba(45,80,22,0.12)] shadow-sm w-full overflow-hidden"
              >
                <h3 className="text-[10px] font-bold text-[#2D5016] uppercase tracking-[0.2em] mb-2.5 px-1">
                  Mood 7 Hari
                </h3>
                <div className="grid grid-cols-7 gap-0 w-full">
                  {recentDates.map((date) => {
                    const session = history.find(s => s.date === date);
                    const dateObj = new Date(date + 'T12:00:00');
                    const dayIndex = dateObj.getDay() === 0 ? 6 : dateObj.getDay() - 1;
                    const dayLabel = DAYS[dayIndex];
                    
                    return (
                      <div key={date} className="flex flex-col items-center justify-center">
                        <div className="h-[24px] flex items-center justify-center mb-1">
                          {session?.mood ? (
                            <span className="text-[18px] leading-none">
                              {MOOD_MAP[session.mood] || '😐'}
                            </span>
                          ) : (
                            <div 
                              className="w-[20px] h-[20px] rounded-full border-[1.5px] border-mindcare-forestMoss/25 bg-transparent" 
                              title="No data"
                            />
                          )}
                        </div>
                        <span className="text-[9px] font-bold text-mindcare-textSecondary uppercase tracking-tighter text-center leading-none">
                          {dayLabel}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Decorative Leaf Illustration */}
          <div className="absolute top-0 right-0 opacity-10 pointer-events-none -mr-10">
            <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100 20C100 20 60 60 60 120C60 120 60 120 60 120C60 180 100 180 100 180C100 180 140 180 140 120C140 60 100 20 100 20Z" fill="#4A7C2F" />
              <path d="M100 20V180" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <path d="M100 60L130 90" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <path d="M100 90L70 120" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <path d="M100 120L130 150" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        </header>

        {/* Aktivitas Hari Ini Section */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-heading font-bold text-mindcare-textPrimary text-2xl flex items-center gap-3">
              <Sparkles className="text-mindcare-forestMoss" /> Aktivitas Hari Ini
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ActivityCard 
              title="Cek Stres 🧠"
              desc="Bagaimana kondisi pikiranmu saat ini? Mari cek sebentar."
              action={todaySession?.stressLevel ? 'Cek Ulang' : 'Mulai Cek'}
              onClick={() => navigate('/stress-check')}
              icon={Brain}
              borderColor="border-mindcare-sky"
              bgColor="#DFF0D8"
            />
            <ActivityCard 
              title="Cerita Harian 📖"
              desc="Tuangkan apa yang kamu rasakan ke dalam tulisan yang aman."
              action={todaySession?.mood ? 'Tulis Lagi' : 'Mulai Menulis'}
              onClick={() => navigate('/daily-story')}
              icon={BookOpen}
              borderColor="border-mindcare-lavender"
              bgColor="#E8F2E3"
            />
          </div>
        </section>

        {/* Wellness Tools Section */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-heading font-bold text-mindcare-textPrimary text-2xl">Wellness Tools</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ToolCard 
              title="Latihan Napas"
              duration="2-6 Menit"
              description="Kendalikan detak jantung dan tenangkan pikiran"
              icon={Wind}
              onClick={() => setOpenTool('breathing')}
              color="text-mindcare-sky"
              bgColor="#F0F5EC"
            />
            <ToolCard 
              title="Gerakan Ringan"
              duration="3-5 Menit"
              description="Peregangan lembut untuk melepas ketegangan tubuh"
              icon={Accessibility}
              onClick={() => setOpenTool('movement')}
              color="text-mindcare-forestMoss"
              bgColor="#D4EAC8"
            />
            <ToolCard 
              title="Grounding 5-4-3-2-1"
              duration="5 Menit"
              description="Teknik sensorik untuk kembali ke momen saat ini"
              icon={MousePointer2}
              onClick={() => setOpenTool('grounding')}
              color="text-mindcare-textAccent"
              bgColor="#E4EFE0"
            />
            <ToolCard 
              title="Afirmasi Positif"
              duration="1 Menit"
              description="Baca & rasakan kalimat penyemangat untukmu"
              icon={Sparkles}
              onClick={() => navigate('/wellness/afirmasi')}
              color="text-mindcare-lavender"
              bgColor="#EBF3E6"
            />
            <ToolCard 
              title="Bacaan Penenang"
              duration="5 Menit"
              description="Cerita pendek hangat untuk mengalihkan stres"
              icon={BookOpen}
              onClick={() => navigate('/wellness/bacaan')}
              color="text-mindcare-forestMoss"
              bgColor="#C8E3BC"
            />
            <ToolCard 
              title="Terapi Musik"
              duration="Pilihan kamu"
              description="Pilih musik penenang sesuai suasana hatimu"
              icon={Music}
              onClick={() => navigate('/wellness/musik')}
              color="text-mindcare-textAccent"
              bgColor="#E1EDD8"
            />
          </div>
        </section>

        {/* Bottom padding for mobile visibility */}
        <div className="h-24 md:hidden" />
      </main>
    </div>
  );
}

function ActivityCard({ title, desc, action, onClick, icon: Icon, borderColor, bgColor }) {
  return (
    <div 
      onClick={onClick}
      style={{ backgroundColor: bgColor }}
      className={`pentol-card p-8 cursor-pointer group flex flex-col h-full border-[rgba(45,80,22,0.12)] border-l-8 ${borderColor}`}
    >
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all bg-white/40 text-mindcare-forestMoss shadow-sm`}>
        <Icon size={32} />
      </div>
      <h3 className="font-heading font-bold text-2xl text-[#2D5016] mb-3">{title}</h3>
      <p className="text-[#3D5A2A] mb-8 flex-grow text-sm leading-relaxed font-medium opacity-80">
        {desc}
      </p>
      <div className="flex items-center gap-2 font-bold text-mindcare-forestMoss mt-auto">
        <span className="text-base">{action}</span>
        <ChevronRight className="group-hover:translate-x-2 transition-transform" />
      </div>
    </div>
  );
}

function ToolCard({ title, duration, description, icon: Icon, onClick, color, bgColor }) {
  return (
    <button 
      onClick={onClick}
      style={{ backgroundColor: bgColor }}
      className="pentol-card p-6 flex items-center gap-5 group hover:shadow-premium border border-[rgba(45,80,22,0.12)] hover:border-mindcare-forestMoss/20 transition-all text-left"
    >
      <div className={`w-14 h-14 bg-white/40 ${color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm shrink-0`}>
        <Icon size={28} />
      </div>
      <div className="flex-grow">
        <h4 className="font-bold text-[#2D5016] text-base leading-tight">{title}</h4>
        <p className={`text-[9px] font-bold ${color} uppercase tracking-wider mt-0.5 opacity-80`}>{duration}</p>
        <p className="text-[#3D5A2A] mt-1 leading-snug font-medium line-clamp-2">{description}</p>
      </div>
      <ChevronRight className="text-mindcare-forestMoss/20 group-hover:translate-x-1 transition-all shrink-0" />
    </button>
  );
}
