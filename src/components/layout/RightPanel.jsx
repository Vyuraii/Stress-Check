import React, { useContext, useMemo, useState, useEffect } from 'react';
import { Quote as QuoteIcon, ShieldAlert, History, Heart, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { AppContext } from '../../context/AppContext';
import { getDailyQuote } from '../../services/QuoteService';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

export default function RightPanel() {
  const { history, setOpenTool } = useContext(AppContext);
  const [quote, setQuote] = useState(getDailyQuote());

  const today = useMemo(() => new Date().toISOString().split('T')[0], []);

  const lastSession = useMemo(() => {
    if (!Array.isArray(history) || history.length === 0) return null;
    const sorted = [...history].sort((a, b) => new Date(b.completedAt || b.date) - new Date(a.completedAt || a.date));
    return sorted[0];
  }, [history]);

  useEffect(() => {
    const interval = setInterval(() => setQuote(getDailyQuote()), 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <aside className="hidden lg:flex flex-col w-full h-full overflow-y-auto p-6 bg-white/40 backdrop-blur-sm border-l border-mindcare-forestMoss/10 space-y-6 right-panel-scroll">
      {/* Panic Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setOpenTool('grounding')}
        className="w-full flex flex-col items-center gap-3 bg-mindcare-rose text-white p-5 rounded-[28px] shadow-soft hover:shadow-premium transition-all"
      >
        <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
          <ShieldAlert size={28} />
        </div>
        <div className="text-center">
          <p className="font-bold text-base">Bantu Aku Sekarang</p>
          <p className="text-[9px] font-bold uppercase tracking-widest opacity-80 mt-0.5">Teknik Grounding</p>
        </div>
      </motion.button>

      {/* Quote Section */}
      <div className="space-y-3">
        <h2 className="font-heading font-bold text-[#2D5016] text-lg flex items-center gap-2">
          <QuoteIcon size={18} className="text-mindcare-forestMoss" /> Kutipan Hari Ini
        </h2>
        <Card className="bg-[#E8F2E3] border border-[rgba(45,80,22,0.12)] p-6 relative overflow-hidden rounded-[32px]">
          <QuoteIcon className="text-mindcare-forestMoss/10 absolute -top-3 -right-3 rotate-12" size={60} />
          <p className="font-playful text-lg text-[#3D5A2A] leading-relaxed relative z-10 italic">
            "{quote}"
          </p>
        </Card>
      </div>

      {/* Catatan Kamu Summary */}
      <div className="space-y-3">
        <h2 className="font-heading font-bold text-[#2D5016] text-lg flex items-center gap-2">
          <History size={18} className="text-mindcare-forestMoss" /> Catatan Kamu
        </h2>
        <div className="pentol-card p-5 bg-[#E4EFE0] border-[rgba(45,80,22,0.12)]">
          {!lastSession ? (
            <div className="text-center py-4">
              <div className="w-14 h-14 bg-mindcare-forestMoss/5 rounded-full flex items-center justify-center mx-auto mb-3">
                <BookOpen className="text-mindcare-forestMoss/20" size={28} />
              </div>
              <p className="text-[#3D5A2A] font-bold text-sm leading-snug">
                Belum ada catatan.<br />
                <span className="text-xs font-medium opacity-60">Ayo mulai sekarang!</span>
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-[#3D5A2A] uppercase tracking-widest mb-0.5 opacity-60">
                    {lastSession.date === today ? 'Terakhir (Hari Ini)' : 'Sesi Terakhir'}
                  </span>
                  <span className="font-bold text-[#2D5016] text-sm">
                    {new Date(lastSession.completedAt || lastSession.date).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                {lastSession.stressLevel && (
                  <Badge
                    label={lastSession.stressLevel === 'low' ? 'Sangat Baik' : lastSession.stressLevel === 'moderate' ? 'Cukup Baik' : 'Butuh Rehat'}
                    type={lastSession.stressLevel}
                    className="text-[9px]"
                  />
                )}
              </div>
              <div className="flex items-center gap-3 bg-mindcare-forestCream p-3 rounded-xl border border-mindcare-forestMoss/5">
                <span className="text-3xl">
                  {lastSession.mood === 'happy' ? '😊' : lastSession.mood === 'sad' ? '😢' : lastSession.mood === 'angry' ? '😠' : '😐'}
                </span>
                <p className="text-xs font-bold text-[#2D5016] leading-tight">
                  {lastSession.date === today ? 'Hari ini terasa ' : 'Saat itu terasa '}
                  <span className="text-mindcare-forestMoss">{lastSession.mood === 'happy' ? 'menyenangkan' : lastSession.mood === 'sad' ? 'berat' : lastSession.mood === 'angry' ? 'menantang' : 'biasa saja'}</span>.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Saran MindCare Card */}
      <div className="pentol-card p-5 bg-[#DFF0D8] border-[rgba(45,80,22,0.12)]">
        <h4 className="font-heading font-bold text-[#2D5016] text-base mb-3 flex items-center gap-2">
          <Heart size={16} className="text-mindcare-forestMoss" /> Saran MindCare
        </h4>
        <ul className="space-y-3">
          {[
            "Minum segelas air putih hangat.",
            "Tarik napas dalam 3 kali.",
            "Puji satu hal tentang dirimu."
          ].map((tip, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-[#3D5A2A] font-medium leading-tight opacity-90">
              <div className="w-1.5 h-1.5 bg-mindcare-forestMoss rounded-full mt-1.5 shrink-0" />
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
