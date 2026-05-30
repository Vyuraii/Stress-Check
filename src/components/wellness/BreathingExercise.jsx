import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wind, Play, Pause, RotateCcw, X, CheckCircle2 } from 'lucide-react';
import Button from '../ui/Button';
import FloatingParticles from './environment/FloatingParticles';
import WellnessCharacter from './illustrations/WellnessCharacter';
import { AppContext } from '../../context/AppContext';

const BREATH_MODES = {
  box: {
    name: 'Box Breathing',
    sequence: [
      { step: 'inhale', duration: 4, text: 'Tarik Napas...' },
      { step: 'hold1', duration: 4, text: 'Tahan...' },
      { step: 'exhale', duration: 4, text: 'Buang Napas...' },
      { step: 'hold2', duration: 4, text: 'Tahan...' }
    ],
    description: 'Teknik kotak untuk ketenangan instan dan fokus.'
  },
  '478': {
    name: '4-7-8 Breathing',
    sequence: [
      { step: 'inhale', duration: 4, text: 'Tarik Napas...' },
      { step: 'hold1', duration: 7, text: 'Tahan...' },
      { step: 'exhale', duration: 8, text: 'Buang Napas...' }
    ],
    description: 'Membantu tidur dan meredakan kecemasan.'
  },
  coherent: {
    name: 'Coherent Breathing',
    sequence: [
      { step: 'inhale', duration: 6, text: 'Tarik Napas...' },
      { step: 'exhale', duration: 6, text: 'Buang Napas...' }
    ],
    description: 'Menyeimbangkan detak jantung dan saraf.'
  }
};

const DURATIONS = [2, 4, 6]; // minutes

export default function BreathingExercise({ onClose }) {
  const { dispatch } = React.useContext(AppContext);
  const [mode, setMode] = useState('box');
  const [isActive, setIsActive] = useState(false);
  const [cycleIndex, setCycleIndex] = useState(0);
  const [stepTimer, setStepTimer] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120); // seconds
  const [selectedDuration, setSelectedDuration] = useState(2);
  const [isComplete, setIsComplete] = useState(false);
  
  // Use refs for values needed in interval to avoid stale closures
  const modeRef = useRef(mode);
  const dispatchRef = useRef(dispatch);
  
  useEffect(() => { modeRef.current = mode; }, [mode]);
  useEffect(() => { dispatchRef.current = dispatch; }, [dispatch]);

  const currentMode = BREATH_MODES[mode];
  const currentStepData = currentMode.sequence[cycleIndex] || currentMode.sequence[0];

  const reset = useCallback(() => {
    setIsActive(false);
    setCycleIndex(0);
    setStepTimer(0);
    setTimeLeft(selectedDuration * 60);
    setIsComplete(false);
  }, [selectedDuration]);

  useEffect(() => {
    setTimeLeft(selectedDuration * 60);
  }, [selectedDuration]);

  // Completion handler — extracted so it's clean and safe
  const handleComplete = useCallback(() => {
    try {
      const today = new Date().toISOString().split('T')[0];
      
      // Save to localStorage
      try {
        localStorage.setItem('mindcare_breathing_done', JSON.stringify({ date: today, done: true }));
      } catch (e) {
        console.error('Failed to save breathing completion:', e);
      }
      
      // Dispatch to AppContext
      dispatchRef.current({
        type: 'ADD_TO_HISTORY',
        payload: {
          id: Date.now(),
          date: today,
          type: 'breathing',
          breathingDone: true,
          completedAt: new Date().toISOString()
        }
      });
    } catch (error) {
      console.error('Breathing completion error:', error);
    }
  }, []);

  // Master Clock Logic
  useEffect(() => {
    if (!isActive || timeLeft <= 0 || isComplete) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        const nextTime = prev - 1;
        
        if (nextTime <= 0) {
          // Timer finished — complete the exercise
          setIsActive(false);
          setIsComplete(true);
          handleComplete();
          return 0;
        }
        
        return nextTime;
      });
      
      setStepTimer((prev) => {
        const currentSeq = BREATH_MODES[modeRef.current].sequence;
        const next = prev + 1;
        
        setCycleIndex((idx) => {
          const stepDur = currentSeq[idx]?.duration || 4;
          if (next >= stepDur) {
            return (idx + 1) % currentSeq.length;
          }
          return idx;
        });
        
        // Check if we should reset step timer
        const currentIdx = cycleIndex;
        const stepDur = BREATH_MODES[modeRef.current].sequence[currentIdx]?.duration || 4;
        if (next >= stepDur) {
          return 0;
        }
        return next;
      });
    }, 1000);
    
    return () => clearInterval(interval);
  }, [isActive, timeLeft, isComplete, handleComplete, cycleIndex]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const getStepText = () => {
    if (isComplete) return 'Selesai';
    if (!isActive && timeLeft === selectedDuration * 60) return 'Siap Dimulai?';
    if (!isActive) return 'Latihan Dijeda';
    return currentStepData?.text || 'Tarik Napas...';
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-mindcare-bg/95 backdrop-blur-3xl">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-5xl h-full max-h-[850px] bg-white rounded-[48px] shadow-2xl border border-mindcare-card overflow-hidden flex flex-col md:flex-row relative"
      >
        {/* Ambient Glows */}
        <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-br from-mindcare-sky/10 via-mindcare-lavender/5 to-white -z-0" />
        
        {/* Left Side - Controls */}
        <div className="w-full md:w-80 p-10 border-r border-mindcare-card flex flex-col justify-between bg-white/40 backdrop-blur-md relative z-10">
          <div>
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-mindcare-sky/20 text-mindcare-sky rounded-2xl flex items-center justify-center shadow-sm">
                  <Wind size={24} />
                </div>
                <h2 className="font-heading text-2xl font-bold text-mindcare-textPrimary">Latihan Napas</h2>
              </div>
              <button onClick={onClose} className="text-mindcare-textSecondary hover:text-mindcare-rose transition-colors p-2">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-8">
              <div>
                <label className="text-[11px] font-bold text-mindcare-textSecondary uppercase tracking-widest mb-4 block">Pilih Mode</label>
                <div className="flex flex-col gap-3">
                  {Object.entries(BREATH_MODES).map(([id, m]) => (
                    <button
                      key={id}
                      onClick={() => !isActive && setMode(id)}
                      className={`text-left p-5 rounded-3xl border-2 transition-all ${
                        mode === id 
                          ? 'border-mindcare-lavender bg-white shadow-md' 
                          : 'border-transparent bg-mindcare-bg/40 hover:bg-mindcare-bg text-mindcare-textSecondary'
                      } ${isActive ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <p className={`font-bold text-sm ${mode === id ? 'text-mindcare-textPrimary' : ''}`}>{m.name}</p>
                      <p className="text-[11px] mt-1.5 leading-snug font-medium">{m.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-mindcare-textSecondary uppercase tracking-widest mb-4 block">Durasi (Menit)</label>
                <div className="flex gap-3">
                  {DURATIONS.map((d) => (
                    <button
                      key={d}
                      onClick={() => !isActive && setSelectedDuration(d)}
                      className={`flex-1 py-4 rounded-2xl font-bold text-xs transition-all ${
                        selectedDuration === d 
                          ? 'bg-mindcare-textPrimary text-white shadow-lg' 
                          : 'bg-mindcare-bg text-mindcare-textSecondary hover:bg-mindcare-card'
                      } ${isActive ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {d}m
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-white/80 p-5 rounded-3xl border border-mindcare-card/50 shadow-sm">
            <p className="text-[12px] font-bold text-mindcare-textPrimary mb-1">Tips dari Panda: 🐼</p>
            <p className="text-[11px] font-medium text-mindcare-textSecondary leading-relaxed italic">
              "Biarkan perutmu mengembang mengikuti gerakanku. Santai saja ya..."
            </p>
          </div>
        </div>

        {/* Right Side - Animation Area */}
        <div className="flex-grow relative flex flex-col items-center justify-center p-12 overflow-hidden">
          <FloatingParticles />
          
          <AnimatePresence mode="wait">
            {isComplete ? (
              <motion.div 
                key="complete"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center relative z-10"
              >
                <div className="w-28 h-28 bg-mindcare-sage/20 text-mindcare-sage rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl border-4 border-white">
                  <CheckCircle2 size={56} />
                </div>
                <h3 className="font-heading text-4xl font-bold text-mindcare-textPrimary mb-3">Luar biasa!</h3>
                <p className="text-mindcare-textSecondary mb-4 text-lg font-medium max-w-xs mx-auto">
                  Kamu telah menyelesaikan latihan napas 🌿
                </p>
                <p className="text-mindcare-textSecondary mb-12 text-base font-medium max-w-xs mx-auto opacity-70">
                  Tubuh dan pikiranmu terasa lebih tenang sekarang.
                </p>
                <div className="flex flex-col gap-4 max-w-xs mx-auto">
                  <Button onClick={onClose} variant="primary" className="px-12 py-5 text-lg w-full">
                    Kembali ke Beranda
                  </Button>
                  <button 
                    onClick={reset}
                    className="text-sm font-bold text-mindcare-textSecondary hover:text-mindcare-forestDeep transition-colors py-2"
                  >
                    Ulangi Latihan
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center w-full max-w-lg relative z-10">
                
                {/* Character Illustration */}
                <div className="mb-8 scale-110">
                  <WellnessCharacter 
                    animal="panda"
                    state={isActive ? (currentStepData?.step || 'ready') : 'ready'} 
                    duration={currentStepData?.duration || 4} 
                  />
                </div>

                {/* Instruction Text */}
                <motion.div 
                  key={getStepText()}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-12 text-center"
                >
                  <p className="text-4xl md:text-5xl font-heading font-bold text-mindcare-textPrimary mb-3 tracking-tight">
                    {getStepText()}
                  </p>
                  <div className="inline-flex items-center gap-2 bg-white/60 px-4 py-1.5 rounded-full border border-mindcare-card/50 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-mindcare-sky animate-pulse" />
                    <span className="text-xs font-bold text-mindcare-textSecondary uppercase tracking-[0.2em]">
                      {isActive ? `${currentStepData?.duration || 4} Detik` : 'Ambil Posisi Nyaman'}
                    </span>
                  </div>
                </motion.div>

                {/* Timer & Main Controls */}
                <div className="text-center w-full max-w-sm bg-white/60 p-10 rounded-[48px] border border-mindcare-card shadow-xl backdrop-blur-md relative overflow-hidden group">
                  {/* Subtle Background Animation */}
                  <motion.div 
                    animate={isActive ? {
                      scale: (currentStepData?.step === 'inhale') ? 1.1 : 1,
                      opacity: (currentStepData?.step === 'inhale') ? 0.4 : 0.2
                    } : {}}
                    className="absolute inset-0 bg-gradient-to-tr from-mindcare-sky/20 to-mindcare-lavender/20 -z-10"
                  />

                  <div className="mb-8">
                    <p className="text-6xl font-bold text-mindcare-textPrimary font-heading tracking-tighter">{formatTime(timeLeft)}</p>
                    <p className="text-[11px] font-bold text-mindcare-textSecondary uppercase tracking-widest mt-2 opacity-60">Waktu Tersisa</p>
                  </div>

                  <div className="flex items-center justify-center gap-8">
                    <button 
                      onClick={reset}
                      className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-mindcare-textSecondary shadow-md hover:bg-mindcare-bg transition-all border border-mindcare-card group/btn"
                    >
                      <RotateCcw size={24} className="group-hover/btn:rotate-[-45deg] transition-transform" />
                    </button>
                    <button 
                      onClick={() => setIsActive(!isActive)}
                      className={`w-28 h-28 rounded-[40px] flex items-center justify-center text-white shadow-2xl transition-all transform hover:scale-105 active:scale-95 ${
                        isActive ? 'bg-mindcare-rose' : 'bg-mindcare-lavender'
                      }`}
                    >
                      {isActive ? <Pause size={48} /> : <Play size={48} className="ml-2" />}
                    </button>
                    <div className="w-16 h-16" /> {/* Spacer */}
                  </div>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
