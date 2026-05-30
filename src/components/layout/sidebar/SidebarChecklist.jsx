import React, { useContext, memo } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle } from 'lucide-react';
import { AppContext } from '../../../context/AppContext';

const CHECKLIST_ITEMS = [
  { id: 'stress', label: 'Cek Stres hari ini' },
  { id: 'journal', label: 'Tulis jurnal hari ini' },
  { id: 'breathing', label: 'Latihan napas' },
];

const SidebarChecklist = memo(function SidebarChecklist() {
  const { history } = useContext(AppContext);
  
  const today = new Date().toISOString().split('T')[0];
  const todaySession = history.find(s => s.date === today) || {};
  
  const status = {
    stress: !!todaySession.stressLevel,
    journal: !!(todaySession.journalEntries && todaySession.journalEntries.length > 0),
    breathing: !!todaySession.breathingDone
  };

  return (
    <div className="bg-[#EBF3E6] rounded-3xl p-5 border border-[rgba(45,80,22,0.12)] shadow-sm">
      <h3 className="text-[10px] font-bold text-[#2D5016] uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
        Target Harianmu
      </h3>
      <div className="space-y-3">
        {CHECKLIST_ITEMS.map((item) => {
          const isDone = status[item.id];
          return (
            <div
              key={item.id}
              className="flex items-center gap-3 w-full text-left py-1"
            >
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
    </div>
  );
});

export default SidebarChecklist;
