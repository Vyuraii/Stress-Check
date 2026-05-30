import React, { useState, useContext, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, Brain, Heart, ArrowLeft, 
  Filter, Calendar, Sparkles
} from 'lucide-react';
import { AppContext } from '../context/AppContext';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';

const MOOD_EMOJIS = { happy: '😊', neutral: '😐', sad: '😢', angry: '😠' };
const MOOD_LABELS = { happy: 'Bahagia', neutral: 'Biasa Saja', sad: 'Sedih', angry: 'Frustrasi' };

const FILTERS = [
  { id: 'all', label: 'Semua' },
  { id: 'week', label: 'Minggu Ini' },
  { id: 'month', label: 'Bulan Ini' },
];

const LEVEL_LABELS = {
  low: 'Rendah',
  moderate: 'Sedang',
  high: 'Tinggi'
};

export default function RiwayatHarian() {
  const navigate = useNavigate();
  const { history } = useContext(AppContext);
  const sessions = Array.isArray(history) ? history : [];

  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedId, setExpandedId] = useState(null);

  // ── Filter Logic ──
  const filteredSessions = useMemo(() => {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];

    let filtered = [...sessions];

    if (activeFilter === 'week') {
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      const cutoff = sevenDaysAgo.toISOString().split('T')[0];
      filtered = sessions.filter(s => s.date >= cutoff);
    } else if (activeFilter === 'month') {
      const yearMonth = todayStr.substring(0, 7); // "2026-05"
      filtered = sessions.filter(s => s.date && s.date.startsWith(yearMonth));
    }

    // Sort newest first
    return filtered.sort((a, b) => {
      const da = new Date(b.completedAt || b.date);
      const db = new Date(a.completedAt || a.date);
      return da - db;
    });
  }, [sessions, activeFilter]);

  // ── Summary Stats ──
  const summaryStats = useMemo(() => {
    const total = filteredSessions.length;
    
    const stressSessions = filteredSessions.filter(s => typeof s.stressScore === 'number');
    const avgStress = stressSessions.length > 0 
      ? (stressSessions.reduce((sum, s) => sum + s.stressScore, 0) / stressSessions.length).toFixed(1)
      : null;

    // Most frequent mood
    const moodCounts = {};
    filteredSessions.forEach(s => {
      if (s.mood) {
        moodCounts[s.mood] = (moodCounts[s.mood] || 0) + 1;
      }
    });
    const topMood = Object.keys(moodCounts).length > 0
      ? Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0][0]
      : null;

    return { total, avgStress, topMood };
  }, [filteredSessions]);

  const toggleExpand = (id) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  const formatDateFull = (dateStr) => {
    try {
      const d = new Date(dateStr + 'T12:00:00');
      return d.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="flex flex-col gap-8 pb-12">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate(-1)} 
          className="p-3 hover:bg-white/20 rounded-full transition-colors text-mindcare-forestDeep"
        >
          <ArrowLeft size={24} />
        </button>
        <div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-[#2D5016]">
            Riwayat Harian 📋
          </h1>
          <p className="text-[#3D5A2A] text-lg font-medium opacity-80 mt-1">
            Semua catatan perjalanan wellnessmu
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-3 flex-wrap">
        <Filter size={16} className="text-mindcare-forestMoss opacity-50" />
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => { setActiveFilter(f.id); setExpandedId(null); }}
            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
              activeFilter === f.id
                ? 'bg-mindcare-forestDeep text-white shadow-sm'
                : 'bg-[#E8F2E3] text-[#2D5016] hover:bg-[#DFF0D8]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Summary Stats Bar */}
      {filteredSessions.length > 0 && (
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#F0F5EC] rounded-2xl p-4 border border-[rgba(45,80,22,0.12)] text-center">
            <p className="text-[10px] font-bold text-[#3D5A2A] uppercase tracking-widest opacity-60">Total Sesi</p>
            <p className="text-2xl font-bold text-[#2D5016] mt-1">{summaryStats.total}</p>
          </div>
          <div className="bg-[#E8F2E3] rounded-2xl p-4 border border-[rgba(45,80,22,0.12)] text-center">
            <p className="text-[10px] font-bold text-[#3D5A2A] uppercase tracking-widest opacity-60">Rata-rata Stres</p>
            <p className="text-2xl font-bold text-[#2D5016] mt-1">
              {summaryStats.avgStress !== null ? summaryStats.avgStress : '-'}
            </p>
          </div>
          <div className="bg-[#DFF0D8] rounded-2xl p-4 border border-[rgba(45,80,22,0.12)] text-center">
            <p className="text-[10px] font-bold text-[#3D5A2A] uppercase tracking-widest opacity-60">Mood Terbanyak</p>
            <p className="text-2xl font-bold text-[#2D5016] mt-1">
              {summaryStats.topMood 
                ? `${MOOD_EMOJIS[summaryStats.topMood]} ${MOOD_LABELS[summaryStats.topMood]}` 
                : '-'}
            </p>
          </div>
        </div>
      )}

      {/* Session Cards */}
      {filteredSessions.length === 0 ? (
        sessions.length === 0 ? (
          /* True Empty State — No sessions at all */
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-8xl mb-6">🌱</div>
            <h2 className="font-heading text-3xl font-bold text-[#2D5016] mb-3">
              Belum ada riwayat
            </h2>
            <p className="text-[#3D5A2A] font-medium opacity-70 mb-8 max-w-sm">
              Mulai perjalanan wellnessmu hari ini
            </p>
            <button
              onClick={() => navigate('/stress-check')}
              className="px-8 py-4 bg-mindcare-forestDeep text-white rounded-[32px] font-bold text-lg shadow-lg hover:scale-[1.02] transition-all flex items-center gap-3"
            >
              <Sparkles size={20} /> Mulai Cek Stres
            </button>
          </div>
        ) : (
          /* Filter-specific empty */
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="text-6xl mb-4">🌿</div>
            <p className="text-[#3D5A2A] font-bold text-lg">
              Tidak ada catatan untuk periode ini
            </p>
          </div>
        )
      ) : (
        <div className="flex flex-col gap-4">
          {filteredSessions.map((session) => {
            const sessionId = session.id || session.date;
            const isExpanded = expandedId === sessionId;
            const hasStress = typeof session.stressScore === 'number';
            const hasMood = Boolean(session.mood);
            const hasJournal = session.journalEntries && Object.keys(session.journalEntries).length > 0;
            
            // Journal preview
            const journalPreview = hasJournal
              ? (() => {
                  const entries = session.journalEntries;
                  const firstNonEmpty = typeof entries === 'object' 
                    ? Object.values(entries).find(v => v?.trim?.()?.length > 0)
                    : null;
                  return firstNonEmpty ? firstNonEmpty.slice(0, 80) : null;
                })()
              : null;

            return (
              <Card 
                key={sessionId} 
                className={`${isExpanded ? 'bg-[#DFF0D8]' : 'bg-[#E8F2E3]'} border border-[rgba(45,80,22,0.12)] p-0 overflow-hidden shadow-sm hover:border-mindcare-forestMoss/30 transition-colors rounded-2xl`}
              >
                {/* Card Header (clickable) */}
                <button
                  onClick={() => toggleExpand(sessionId)}
                  className="w-full flex items-center gap-4 p-5 text-left"
                >
                  {/* Mood emoji */}
                  <span className="text-3xl shrink-0">{MOOD_EMOJIS[session.mood] || '🌿'}</span>
                  
                  {/* Date + preview */}
                  <div className="flex-grow min-w-0">
                    <p className="text-base font-bold text-[#2D5016]">
                      {formatDateFull(session.date)}
                    </p>
                    {!isExpanded && journalPreview && (
                      <p className="text-sm text-[#3D5A2A] truncate mt-1 font-medium opacity-80">
                        {journalPreview}...
                      </p>
                    )}
                    {!isExpanded && hasMood && (
                      <p className="text-xs text-[#3D5A2A] mt-1 font-medium opacity-60">
                        Mood: {MOOD_LABELS[session.mood] || session.mood}
                      </p>
                    )}
                  </div>

                  {/* Right: badges + chevron */}
                  <div className="flex items-center gap-3 shrink-0">
                    {hasStress && (
                      <Badge
                        label={LEVEL_LABELS[session.stressLevel] || session.stressLevel}
                        type={session.stressLevel || 'low'}
                        className="px-3 py-1 font-bold"
                      />
                    )}
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown size={20} className="text-[#2D5016] opacity-40" />
                    </motion.div>
                  </div>
                </button>

                {/* Expanded content */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      key="detail"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6 flex flex-col gap-6 border-t border-[rgba(45,80,22,0.1)] pt-5">
                        {/* Stress Info */}
                        {hasStress && (
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3D5A2A] opacity-60 mb-2">
                              Hasil Cek Stres
                            </p>
                            <p className="text-lg text-[#2D5016] font-bold">
                              Skor: <span className="text-2xl">{session.stressScore}</span>
                              <span className="text-sm opacity-40">/40</span> — {LEVEL_LABELS[session.stressLevel] || session.stressLevel}
                            </p>
                          </div>
                        )}

                        {/* Journal entries */}
                        {hasJournal && (
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3D5A2A] opacity-60 mb-3">
                              Jurnal Harian
                            </p>
                            <div className="flex flex-col gap-3">
                              {Object.entries(session.journalEntries).map(([key, text], i) => 
                                text?.trim() ? (
                                  <div key={i} className="bg-white/40 rounded-2xl p-4">
                                    <p className="text-[10px] font-bold text-[#3D5A2A] opacity-50 uppercase tracking-wider mb-1">
                                      Pertanyaan {i + 1}
                                    </p>
                                    <p className="text-base text-[#3D5A2A] leading-relaxed font-medium">
                                      {text}
                                    </p>
                                  </div>
                                ) : null
                              )}
                            </div>
                          </div>
                        )}

                        {/* AI Stress Reflection */}
                        {session.stressReflection && (
                          <>
                            <div className="h-px bg-[rgba(45,80,22,0.1)]" />
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3D5A2A] opacity-60 mb-3 flex items-center gap-2">
                                <Brain size={14} /> Insight Stres
                              </p>
                              <p className="text-sm text-[#3D5A2A] font-medium leading-relaxed mb-3">
                                {session.stressReflection.insight || session.stressReflection}
                              </p>
                              {session.stressReflection.suggestions && (
                                <div className="flex flex-wrap gap-2">
                                  {session.stressReflection.suggestions.map((s, i) => (
                                    <span key={i} className="px-3 py-1.5 bg-white/50 rounded-full text-xs font-bold text-[#2D5016]">
                                      {s}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          </>
                        )}

                        {/* AI Journal Reflection */}
                        {session.journalReflection && (
                          <>
                            <div className="h-px bg-[rgba(45,80,22,0.1)]" />
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3D5A2A] opacity-60 mb-3 flex items-center gap-2">
                                <Heart size={14} /> Refleksi Jurnal
                              </p>
                              <p className="text-sm text-[#3D5A2A] font-medium leading-relaxed">
                                {session.journalReflection.reflection || session.journalReflection}
                              </p>
                              {session.journalReflection.affirmation && (
                                <p className="text-sm text-mindcare-forestMoss font-bold mt-2 italic">
                                  "{session.journalReflection.affirmation}"
                                </p>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
