import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Badge from '../ui/Badge';
import Card from '../ui/Card';

const MOOD_EMOJIS = { happy: '😊', neutral: '😐', sad: '😢', angry: '😠' };

function HistoryItem({ session, index }) {
  const [expanded, setExpanded] = useState(false);

  const date = session.date
    ? new Date(session.date + 'T12:00:00').toLocaleDateString('id-ID', { weekday: 'short', month: 'short', day: 'numeric' })
    : 'Tanggal tidak diketahui';

  const hasStress = typeof session.stressScore === 'number';
  const hasMood = Boolean(session.mood);
  const hasJournal = session.journalEntries && Object.keys(session.journalEntries).length > 0;

  const levelLabels = {
    low: 'Stres Rendah',
    moderate: 'Stres Sedang',
    high: 'Stres Tinggi'
  };

  // Get a short preview of the first journal entry
  const journalPreview = hasJournal
    ? Object.values(session.journalEntries).find(v => v?.trim().length > 0)?.slice(0, 80)
    : null;

  const bgColor = index % 2 === 0 ? 'bg-[#F0F5EC]' : 'bg-[#E4EFE0]';

  return (
    <Card className={`${bgColor} border border-[rgba(45,80,22,0.12)] p-0 overflow-hidden shadow-sm hover:border-mindcare-forestMoss/30 transition-colors rounded-[32px]`}>
      <button
        onClick={() => setExpanded(prev => !prev)}
        className="w-full flex items-center gap-4 p-5 text-left"
      >
        <span className="text-3xl">{MOOD_EMOJIS[session.mood] || '🌿'}</span>
        <div className="flex-grow min-w-0">
          <p className="text-base font-bold text-[#2D5016]">{date}</p>
          {journalPreview && (
            <p className="text-sm text-[#3D5A2A] truncate mt-1 font-medium opacity-80">{journalPreview}...</p>
          )}
        </div>
        <div className="flex items-center gap-3 shrink-0">
          {hasStress && (
            <Badge
              label={levelLabels[session.stressLevel] || session.stressLevel}
              type={session.stressLevel || 'low'}
              className="px-3 py-1 font-bold"
            />
          )}
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown size={20} className="text-[#2D5016] opacity-40" />
          </motion.div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-6 flex flex-col gap-6 border-t border-[rgba(45,80,22,0.1)] pt-5">
              {hasStress && (
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3D5A2A] opacity-60 mb-2">Hasil Cek Stres</p>
                  <p className="text-lg text-[#2D5016] font-bold">
                    Skor: <span className="text-2xl">{session.stressScore}</span><span className="text-sm opacity-40">/40</span> —{' '}
                    <span>{levelLabels[session.stressLevel] || session.stressLevel}</span>
                  </p>
                </div>
              )}

              {hasJournal && (
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3D5A2A] opacity-60 mb-3">Jurnal Harian</p>
                  <div className="flex flex-col gap-3">
                    {Object.values(session.journalEntries).map((text, i) =>
                      text?.trim() ? (
                        <p key={i} className="text-base text-[#3D5A2A] bg-white/40 rounded-2xl p-4 leading-relaxed font-medium">
                          {text}
                        </p>
                      ) : null
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

export default function HistoryLog({ sessions }) {
  if (!sessions || sessions.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-bold text-[#2D5016] text-xl px-1">Riwayat Catatan</h3>
      <div className="flex flex-col gap-4">
        {sessions.map((session, index) => (
          <HistoryItem key={session.id || session.date} session={session} index={index} />
        ))}
      </div>
    </div>
  );
}


HistoryLog.propTypes = {
  sessions: PropTypes.array.isRequired
};
