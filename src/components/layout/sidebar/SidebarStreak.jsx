import React, { useContext, useMemo } from 'react';
import { AppContext } from '../../../context/AppContext';

export default function SidebarStreak() {
  const { history } = useContext(AppContext);

  const streak = useMemo(() => {
    if (!history || history.length === 0) return 0;
    
    // Sort history by date descending
    const sorted = [...history].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    let count = 0;
    let lastDate = new Date();
    lastDate.setHours(0, 0, 0, 0);

    // Check if there's a session today or yesterday
    const todayStr = lastDate.toISOString().split('T')[0];
    const yesterday = new Date(lastDate);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    const hasToday = sorted.some(s => s.date === todayStr);
    const hasYesterday = sorted.some(s => s.date === yesterdayStr);

    if (!hasToday && !hasYesterday) return 0;

    let checkDate = hasToday ? lastDate : yesterday;

    for (let i = 0; i < 365; i++) {
      const dateStr = checkDate.toISOString().split('T')[0];
      if (sorted.some(s => s.date === dateStr)) {
        count++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }
    return count;
  }, [history]);

  const getMotivationalText = (s) => {
    if (s === 0) return "Mulai hari ini yuk! 🌱";
    if (s <= 2) return "Awal yang bagus! ✨";
    if (s <= 6) return "Kamu konsisten! 💪";
    return "Luar biasa, Careling! 🏆";
  };

  return (
    <div className="bg-gradient-to-br from-mindcare-forestDeep to-mindcare-forestMoss rounded-3xl p-6 text-white shadow-forest relative overflow-hidden group">
      <div className="absolute -top-4 -right-4 w-20 h-20 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
      <h3 className="text-[10px] font-bold text-white/60 uppercase tracking-[0.2em] mb-3">
        Streak Kamu
      </h3>
      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-4xl font-heading font-bold">{streak}</span>
        <span className="text-sm font-bold opacity-90">🔥 Hari Berturut-turut</span>
      </div>
      <p className="text-[11px] font-bold text-white/80 italic">
        {getMotivationalText(streak)}
      </p>
    </div>
  );
}
