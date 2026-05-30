import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Accessibility, ChevronRight, ChevronLeft, CheckCircle2, X, Info, Play, Pause } from 'lucide-react';
import Button from '../ui/Button';
import FloatingParticles from './environment/FloatingParticles';
import WellnessCharacter from './illustrations/WellnessCharacter';

const MOVEMENTS = {
  back: {
    name: 'Fokus Punggung',
    description: 'Meredakan kaku akibat duduk terlalu lama.',
    steps: [
      { id: 1, title: 'Lengkungan Punggung', duration: 30, instruction: 'Tarik bahu ke belakang dan busungkan dada perlahan.', type: 'stretch_shoulders' },
      { id: 2, title: 'Putaran Lembut', duration: 30, instruction: 'Putar tubuh ke kanan dan kiri secara perlahan.', type: 'relax' },
      { id: 3, title: 'Swaying Relaksasi', duration: 30, instruction: 'Goyangkan tubuh pelan untuk melemaskan otot.', type: 'relax' },
    ]
  },
  neck: {
    name: 'Bahu & Leher',
    description: 'Cocok untuk meredakan ketegangan menatap layar.',
    steps: [
      { id: 1, title: 'Peregangan Leher', duration: 30, instruction: 'Miringkan kepala ke kiri dan kanan dengan lembut.', type: 'neck' },
      { id: 2, title: 'Putaran Bahu', duration: 30, instruction: 'Putar bahu ke depan dan belakang secara melingkar.', type: 'stretch_shoulders' },
      { id: 3, title: 'Angkat Bahu', duration: 30, instruction: 'Angkat bahu ke arah telinga lalu lepaskan seketika.', type: 'stretch_shoulders' },
    ]
  },
  fatigue: {
    name: 'Segarkan Tubuh',
    description: 'Gerakan ringan untuk mengusir rasa lesu.',
    steps: [
      { id: 1, title: 'Jalan di Tempat', duration: 40, instruction: 'Angkat lututmu bergantian seperti berjalan santai.', type: 'walk' },
      { id: 2, title: 'Ayunan Lengan', duration: 30, instruction: 'Ayunkan lengan ke depan dan belakang mengikuti irama.', type: 'walk' },
      { id: 3, title: 'Peregangan Seluruh Tubuh', duration: 30, instruction: 'Tarik napas dan angkat tanganmu tinggi-tinggi.', type: 'relax' },
    ]
  }
};

export default function MovementExercise({ onClose }) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const steps = selectedCategory ? MOVEMENTS[selectedCategory].steps : [];

  const getAnimalForStep = () => {
    if (!selectedCategory) return 'panda';
    switch (selectedCategory) {
      case 'back': return 'panda';
      case 'neck': return 'bunny';
      case 'fatigue': return 'capybara';
      default: return 'panda';
    }
  };

  useEffect(() => {
    let timer;
    if (isActive && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (isActive && timeLeft === 0) {
      if (currentStep < steps.length - 1) {
        const next = currentStep + 1;
        setCurrentStep(next);
        setTimeLeft(steps[next].duration);
      } else {
        setIsActive(false);
        setIsComplete(true);
        // Save to localStorage
        const history = JSON.parse(localStorage.getItem('mindcare_activities') || '[]');
        history.push({
          type: 'movement',
          category: MOVEMENTS[selectedCategory].name,
          date: new Date().toISOString()
        });
        localStorage.setItem('mindcare_activities', JSON.stringify(history));
      }
    }
    return () => clearInterval(timer);
  }, [isActive, timeLeft, currentStep, steps, selectedCategory]);

  const startExercise = (cat) => {
    setSelectedCategory(cat);
    setCurrentStep(0);
    setTimeLeft(MOVEMENTS[cat].steps[0].duration);
    setIsActive(true);
    setIsComplete(false);
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      const next = currentStep + 1;
      setCurrentStep(next);
      setTimeLeft(steps[next].duration);
      setIsActive(true);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      const prev = currentStep - 1;
      setCurrentStep(prev);
      setTimeLeft(steps[prev].duration);
      setIsActive(true);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-mindcare-bg/95 backdrop-blur-3xl">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-5xl h-full max-h-[850px] bg-white rounded-[48px] shadow-2xl border border-mindcare-card overflow-hidden flex flex-col md:flex-row relative"
      >
        {/* Ambient Glows */}
        <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-br from-mindcare-sage/10 via-mindcare-cream/5 to-white -z-0" />

        {/* Sidebar Selection */}
        <div className="w-full md:w-80 p-10 border-r border-mindcare-card flex flex-col justify-between bg-white/40 backdrop-blur-md relative z-10">
          <div>
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-mindcare-sage/20 text-mindcare-sage rounded-2xl flex items-center justify-center shadow-sm">
                  <Accessibility size={24} />
                </div>
                <h2 className="font-heading text-2xl font-bold text-mindcare-textPrimary">Gerakan Ringan</h2>
              </div>
              <button onClick={onClose} className="text-mindcare-textSecondary hover:text-mindcare-rose transition-colors p-2 md:hidden">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-8">
              {!selectedCategory ? (
                <div className="flex flex-col gap-4">
                   <p className="text-[11px] font-bold text-mindcare-textSecondary uppercase tracking-widest mb-2">Pilih Program</p>
                   {Object.entries(MOVEMENTS).map(([id, cat]) => (
                    <button
                      key={id}
                      onClick={() => startExercise(id)}
                      className="text-left p-6 bg-white rounded-[32px] border-2 border-transparent hover:border-mindcare-sage hover:shadow-lg transition-all group"
                    >
                      <h4 className="font-bold text-mindcare-textPrimary mb-1">{cat.name}</h4>
                      <p className="text-[10px] text-mindcare-textSecondary leading-relaxed">{cat.description}</p>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  <div className="bg-white/80 p-6 rounded-[32px] border border-mindcare-card shadow-sm">
                    <p className="text-[10px] font-bold text-mindcare-sage uppercase tracking-widest mb-2">Sesi Aktif</p>
                    <h3 className="text-xl font-bold text-mindcare-textPrimary">{MOVEMENTS[selectedCategory].name}</h3>
                  </div>
                  <div className="space-y-4">
                    {steps.map((s, idx) => (
                      <div key={s.id} className="flex items-center gap-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${idx === currentStep ? 'bg-mindcare-sage text-white' : idx < currentStep ? 'bg-mindcare-sage/20 text-mindcare-sage' : 'bg-mindcare-bg text-mindcare-textSecondary'}`}>
                          {idx < currentStep ? '✓' : idx + 1}
                        </div>
                        <p className={`text-sm font-bold ${idx === currentStep ? 'text-mindcare-textPrimary' : 'text-mindcare-textSecondary'}`}>
                          {s.title}
                        </p>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => setSelectedCategory(null)}
                    className="text-sm font-bold text-mindcare-rose hover:underline mt-4 flex items-center gap-2"
                  >
                    <X size={16} /> Ganti Program
                  </button>
                </div>
              )}
            </div>
          </div>
          
          <button onClick={onClose} className="hidden md:flex items-center gap-3 text-mindcare-textSecondary hover:text-mindcare-textPrimary font-bold text-sm transition-colors mt-10">
            <X size={20} /> Tutup Latihan
          </button>
        </div>

        {/* Main Content Area */}
        <div className="flex-grow relative flex flex-col items-center justify-center p-12 overflow-hidden">
          <FloatingParticles />
          
          <AnimatePresence mode="wait">
            {!selectedCategory ? (
              <motion.div 
                key="welcome"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center max-w-md relative z-10"
              >
                <div className="w-32 h-32 bg-mindcare-sage/10 text-mindcare-sage rounded-[40px] flex items-center justify-center mx-auto mb-10 shadow-inner">
                  <Accessibility size={64} />
                </div>
                <h3 className="text-4xl font-heading font-bold text-mindcare-textPrimary mb-4">Ayo Bergerak Sejenak!</h3>
                <p className="text-lg text-mindcare-textSecondary font-medium leading-relaxed">
                  Pilih salah satu program di samping untuk memulai peregangan ringan yang menyegarkan.
                </p>
              </motion.div>
            ) : isComplete ? (
              <motion.div 
                key="complete"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center relative z-10"
              >
                <div className="w-28 h-28 bg-mindcare-sage/20 text-mindcare-sage rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl border-4 border-white">
                  <CheckCircle2 size={56} />
                </div>
                <h3 className="font-heading text-4xl font-bold text-mindcare-textPrimary mb-3">Tubuh Lebih Segar!</h3>
                <p className="text-mindcare-textSecondary mb-12 text-lg font-medium max-w-xs mx-auto">Terima kasih sudah meluangkan waktu untuk dirimu sendiri.</p>
                <Button onClick={onClose} variant="primary" className="px-12 py-5 text-lg">Kembali ke Beranda</Button>
              </motion.div>
            ) : (
              <motion.div 
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col items-center w-full max-w-lg relative z-10"
              >
                {/* Progress Header */}
                <div className="flex items-center gap-4 mb-10 bg-white/60 px-6 py-2 rounded-full border border-mindcare-card shadow-sm backdrop-blur-sm">
                   <span className="text-xs font-bold text-mindcare-textSecondary uppercase tracking-widest">
                     Langkah {currentStep + 1} / {steps.length}
                   </span>
                   <div className="w-24 h-1.5 bg-mindcare-card rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                        className="h-full bg-mindcare-sage"
                      />
                   </div>
                </div>

                {/* Character Animation */}
                <div className="mb-10 scale-125">
                  <WellnessCharacter 
                    animal={getAnimalForStep()} 
                    state={steps[currentStep].type} 
                  />
                </div>

                {/* Instructions */}
                <div className="text-center mb-12">
                   <h3 className="text-4xl font-heading font-bold text-mindcare-textPrimary mb-4">{steps[currentStep].title}</h3>
                   <div className="flex items-start gap-3 bg-white/60 p-6 rounded-[32px] border border-mindcare-card shadow-sm max-w-sm mx-auto backdrop-blur-sm">
                     <div className="w-10 h-10 bg-mindcare-sage/10 rounded-2xl flex items-center justify-center shrink-0">
                        <Info size={20} className="text-mindcare-sage" />
                     </div>
                     <p className="text-sm font-medium text-mindcare-textSecondary text-left leading-relaxed">
                       {steps[currentStep].instruction}
                     </p>
                   </div>
                </div>

                {/* Timer & Main Controls */}
                <div className="w-full flex flex-col items-center gap-10">
                  <div className="flex items-center gap-16 bg-white/40 p-8 rounded-[48px] border border-mindcare-card shadow-sm backdrop-blur-sm">
                     <div className="flex flex-col items-center">
                        <p className="text-5xl font-bold text-mindcare-textPrimary font-heading tracking-tight">{timeLeft}s</p>
                        <p className="text-[10px] font-bold text-mindcare-textSecondary uppercase tracking-widest opacity-60">Sisa Waktu</p>
                     </div>
                     <button 
                        onClick={() => setIsActive(!isActive)}
                        className={`w-24 h-24 rounded-[40px] flex items-center justify-center text-white shadow-2xl transition-all transform hover:scale-105 active:scale-95 ${
                          isActive ? 'bg-mindcare-rose' : 'bg-mindcare-sage'
                        }`}
                      >
                        {isActive ? <Pause size={40} /> : <Play size={40} className="ml-1" />}
                      </button>
                  </div>

                  <div className="flex items-center gap-4 w-full">
                    <button 
                      onClick={prevStep}
                      disabled={currentStep === 0}
                      className="p-6 rounded-[32px] bg-white text-mindcare-textPrimary disabled:opacity-30 transition-all border border-mindcare-card shadow-md hover:bg-mindcare-bg group"
                    >
                      <ChevronLeft size={28} className="group-hover:translate-x-[-2px] transition-transform" />
                    </button>
                    <div className="flex-grow h-px bg-mindcare-card/50" />
                    <button 
                      onClick={nextStep}
                      disabled={currentStep === steps.length - 1}
                      className="p-6 rounded-[32px] bg-white text-mindcare-textPrimary disabled:opacity-30 transition-all border border-mindcare-card shadow-md hover:bg-mindcare-bg group"
                    >
                      <ChevronRight size={28} className="group-hover:translate-x-[2px] transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
