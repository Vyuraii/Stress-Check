import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowLeft, Check, Plus } from 'lucide-react';
import { PRE_WRITTEN_AFFIRMATIONS } from '../../data/affirmations';
import Button from '../../components/ui/Button';

export default function AffirmationTool() {
  const navigate = useNavigate();
  const [step, setStep] = useState('select'); // select, practice, complete
  const [selectedIds, setSelectedIds] = useState([]);
  const [customText, setCustomText] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [timer, setTimer] = useState(60);
  const [currentAffIndex, setCurrentAffIndex] = useState(0);

  const finalAffirmations = useMemo(() => {
    const selected = PRE_WRITTEN_AFFIRMATIONS.filter((_, i) => selectedIds.includes(i));
    if (customText.trim()) {
      selected.push(customText.trim());
    }
    return selected;
  }, [selectedIds, customText]);

  const toggleSelect = (index) => {
    if (selectedIds.includes(index)) {
      setSelectedIds(selectedIds.filter(i => i !== index));
    } else {
      setSelectedIds([...selectedIds, index]);
    }
  };

  const startPractice = () => {
    if (finalAffirmations.length === 0) return;
    setStep('practice');
  };

  // Timer and Cycle Logic
  useEffect(() => {
    let interval;
    if (step === 'practice' && timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            setStep('complete');
            const today = new Date().toISOString().split('T')[0];
            localStorage.setItem('mindcare_affirmasi_done', JSON.stringify({ date: today, done: true }));
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      const cycleInterval = setInterval(() => {
        setCurrentAffIndex(prev => (prev + 1) % finalAffirmations.length);
      }, 6000);

      return () => {
        clearInterval(interval);
        clearInterval(cycleInterval);
      };
    }
  }, [step, timer, finalAffirmations.length]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 h-full font-['Plus_Jakarta_Sans',sans-serif]">
      <AnimatePresence mode="wait">
        {step === 'select' && (
          <motion.div 
            key="select"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4">
              <button onClick={() => navigate(-1)} className="p-2 hover:bg-mindcare-forestSage/20 rounded-full transition-colors">
                <ArrowLeft />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-mindcare-textPrimary">Afirmasi Positif ✨</h1>
                <p className="text-mindcare-textSecondary">Pilih kalimat yang paling kamu butuhkan hari ini</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Pre-written 8 cards */}
                {PRE_WRITTEN_AFFIRMATIONS.map((text, i) => (
                  <div 
                    key={i}
                    onClick={() => toggleSelect(i)}
                    className={`p-6 rounded-[32px] border cursor-pointer transition-all duration-300 flex items-start gap-4 ${
                      selectedIds.includes(i) 
                        ? 'bg-mindcare-forestDeep text-white border-mindcare-forestDeep shadow-lg' 
                        : `${i % 2 === 0 ? 'bg-[#F0F5EC]' : 'bg-[#E8F2E3]'} border-[rgba(45,80,22,0.12)] hover:border-mindcare-forestMoss/30`
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-1 ${
                      selectedIds.includes(i) ? 'border-white bg-white/20' : 'border-mindcare-forestMoss/20'
                    }`}>
                      {selectedIds.includes(i) && <Check size={14} />}
                    </div>
                    <p className={`font-medium leading-relaxed text-sm md:text-base ${selectedIds.includes(i) ? 'text-white' : 'text-[#3D5A2A]'}`}>{text}</p>
                  </div>
                ))}
              </div>

              {/* Custom Input Container — Full Width */}
              <div className="bg-[#DFF0D8] p-8 rounded-[32px] border border-[rgba(45,80,22,0.12)] shadow-soft space-y-4">
                <label className="text-[10px] font-bold text-[#2D5016] opacity-60 uppercase tracking-[0.2em] px-1">
                  Atau tulis afirmasimu sendiri (opsional)
                </label>
                <textarea 
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Tulis kalimat yang paling kamu butuhkan hari ini..."
                  className="w-full p-1 text-[#2D5016] bg-transparent border-none outline-none resize-none min-h-[80px] text-lg font-bold placeholder:text-mindcare-forestMoss/30 focus:ring-0"
                />
              </div>
            </div>

            <div className="flex justify-center pt-8">
              <Button 
                onClick={startPractice} 
                disabled={finalAffirmations.length === 0}
                className="px-12 py-4 text-lg rounded-full shadow-lg"
              >
                Mulai Latihan (1 Menit)
              </Button>
            </div>
          </motion.div>
        )}

        {step === 'practice' && (
          <motion.div 
            key="practice"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-gradient-to-br from-mindcare-forestFloor to-mindcare-forestSage/30 flex flex-col items-center justify-center p-8 text-center"
          >
            <div className="relative w-48 h-48 mb-12">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-mindcare-forestMoss/10"
                />
                <motion.circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray="553"
                  animate={{ strokeDashoffset: 553 - (553 * timer) / 60 }}
                  className="text-mindcare-forestDeep"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-bold text-mindcare-forestDeep">{timer}</span>
              </div>
            </div>

            <p className="text-mindcare-forestMoss font-bold tracking-widest uppercase mb-12">
              Baca perlahan. Rasakan setiap katanya. 🌿
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentAffIndex}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                transition={{ duration: 1 }}
                className="max-w-2xl"
              >
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-mindcare-textPrimary leading-tight">
                  "{finalAffirmations[currentAffIndex]}"
                </h2>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}

        {step === 'complete' && (
          <motion.div 
            key="complete"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center space-y-8"
          >
            <div className="w-24 h-24 bg-mindcare-forestDeep text-white rounded-full flex items-center justify-center shadow-lg">
              <Check size={48} />
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-mindcare-textPrimary">Latihan Selesai ✨</h2>
              <p className="text-xl text-mindcare-textSecondary max-w-md mx-auto">
                Bagus sekali. Kamu sudah melakukan sesuatu yang baik untuk dirimu. 💚
              </p>
            </div>
            <Button onClick={() => navigate('/')} className="px-12 py-4 rounded-full">
              Selesai
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
