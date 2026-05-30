import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, ChevronRight, X, Heart, Eye, Hand, Volume2, Flower2, Soup } from 'lucide-react';
import Button from '../ui/Button';

const STEPS = [
  {
    id: 5,
    title: '5 Hal yang Kamu Lihat',
    description: 'Perhatikan sekelilingmu secara perlahan. Sebutkan 5 benda yang tertangkap oleh matamu.',
    instruction: 'Contoh: Sebuah jam, tanaman, kursi, cahaya lampu, atau bingkai foto.',
    icon: Eye,
    color: 'bg-mindcare-sky'
  },
  {
    id: 4,
    title: '4 Hal yang Kamu Sentuh',
    description: 'Rasakan tekstur di sekitarmu. Fokuskan pikiran pada apa yang bisa disentuh oleh kulitmu.',
    instruction: 'Contoh: Tekstur pakaianmu, dinginnya meja, rambutmu, atau permukaan lantai.',
    icon: Hand,
    color: 'bg-mindcare-sage'
  },
  {
    id: 3,
    title: '3 Suara yang Kamu Dengar',
    description: 'Tutup mata sejenak jika membantu. Dengarkan 3 suara yang ada di sekitarmu sekarang.',
    instruction: 'Contoh: Suara kipas, burung di luar, detak jam, atau deru kendaraan.',
    icon: Volume2,
    color: 'bg-mindcare-lavender'
  },
  {
    id: 2,
    title: '2 Bau yang Kamu Cium',
    description: 'Tarik napas dalam. Cobalah mengenali 2 aroma yang tercium di udara.',
    instruction: 'Contoh: Wangi kopi, aroma sabun, wangi bunga, atau bau udara segar.',
    icon: Flower2,
    color: 'bg-mindcare-peach'
  },
  {
    id: 1,
    title: '1 Rasa yang Kamu Rasakan',
    description: 'Fokuskan pada indra perasamu. Apa satu hal yang bisa kamu rasakan di mulutmu?',
    instruction: 'Contoh: Sisa rasa minuman terakhir, atau cukup rasakan posisi lidah di dalam mulut.',
    icon: Soup,
    color: 'bg-mindcare-rose'
  }
];

export default function GroundingExercise({ onClose }) {
  const [currentStep, setCurrentStep] = useState(-1); // -1 is intro
  
  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setCurrentStep(99); // complete
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-mindcare-rose/20 backdrop-blur-2xl">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-2xl bg-white rounded-[48px] shadow-[0_32px_64px_rgba(0,0,0,0.1)] border border-mindcare-rose/20 overflow-hidden"
      >
        <div className="p-10 flex flex-col items-center text-center">
          <AnimatePresence mode="wait">
            {currentStep === -1 ? (
              <motion.div 
                key="intro"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center"
              >
                <div className="w-20 h-20 bg-mindcare-rose text-white rounded-[28px] flex items-center justify-center mb-8 shadow-xl shadow-mindcare-rose/30">
                  <ShieldAlert size={40} />
                </div>
                <h2 className="font-heading text-4xl font-bold text-mindcare-textPrimary mb-4">Mari Menenangkan Diri</h2>
                <p className="text-lg text-mindcare-textSecondary mb-10 max-w-sm leading-relaxed">
                  Teknik grounding 5-4-3-2-1 akan membantumu kembali ke momen saat ini dengan tenang.
                </p>
                <div className="flex flex-col gap-4 w-full">
                  <Button onClick={handleNext} variant="primary" className="py-5 text-xl shadow-mindcare-lavender/40">
                    Mulai Sekarang
                  </Button>
                  <button onClick={onClose} className="text-sm font-bold text-mindcare-textSecondary hover:text-mindcare-rose transition-colors py-2">
                    Nanti Saja
                  </button>
                </div>
              </motion.div>
            ) : currentStep === 99 ? (
              <motion.div 
                key="complete"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center"
              >
                <div className="w-20 h-20 bg-mindcare-sage text-white rounded-[28px] flex items-center justify-center mb-8 shadow-xl shadow-mindcare-sage/30">
                  <Heart size={40} fill="currentColor" />
                </div>
                <h2 className="font-heading text-4xl font-bold text-mindcare-textPrimary mb-4">Kamu Hebat!</h2>
                <p className="text-lg text-mindcare-textSecondary mb-10 max-w-sm leading-relaxed font-medium">
                  Tarik napas dalam satu kali lagi. Kamu sudah kembali, kamu aman, dan kamu baik-baik saja. 🌿
                </p>
                <Button onClick={onClose} variant="primary" className="px-12 py-5 text-lg">
                  Selesai
                </Button>
              </motion.div>
            ) : (
              <motion.div 
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col items-center"
              >
                <div className="flex items-center gap-2 mb-10 bg-mindcare-bg px-5 py-2 rounded-full border border-mindcare-card">
                  <span className="text-sm font-bold text-mindcare-textSecondary">Langkah {currentStep + 1} dari 5</span>
                </div>

                <div className={`w-24 h-24 ${STEPS[currentStep].color} text-white rounded-[32px] flex items-center justify-center mb-8 shadow-lg`}>
                  {React.createElement(STEPS[currentStep].icon, { size: 48 })}
                </div>

                <h3 className="text-3xl font-bold text-mindcare-textPrimary mb-4">{STEPS[currentStep].title}</h3>
                <p className="text-xl text-mindcare-textPrimary font-medium mb-6 leading-relaxed max-w-md">
                  {STEPS[currentStep].description}
                </p>
                <div className="bg-mindcare-bg/50 p-6 rounded-3xl border-2 border-dashed border-mindcare-card mb-12 max-w-md">
                  <p className="text-sm text-mindcare-textSecondary italic leading-relaxed">
                    {STEPS[currentStep].instruction}
                  </p>
                </div>

                <Button onClick={handleNext} variant="primary" className="w-full py-5 text-xl group">
                  Sudah, Lanjut <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
      
      {/* Background Pulse for grounding */}
      {currentStep >= 0 && currentStep < 99 && (
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="fixed inset-0 bg-mindcare-lavender -z-10 pointer-events-none"
        />
      )}
    </div>
  );
}
