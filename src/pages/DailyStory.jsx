import React, { useState, useContext, lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import Button from '../components/ui/Button';
import AIReflectionCard from '../components/ui/AIReflectionCard';
import Card from '../components/ui/Card';
import ManualMoodSelector from '../components/journal/ManualMoodSelector';
import JournalEditor from '../components/journal/JournalEditor';
import useGeminiAI from '../hooks/useGeminiAI';

// Lazy-load the webcam scanner to keep the initial bundle small
const MoodScanner = lazy(() => import('../components/journal/MoodScanner'));

const MOOD_EMOJIS = { happy: '😊', neutral: '😐', sad: '😢', angry: '😠' };
const MOOD_LABELS = { happy: 'Bahagia', neutral: 'Biasa Saja', sad: 'Sedih', angry: 'Frustrasi' };

// Steps: 'scan' | 'manual' | 'confirm' | 'journal' | 'reflection'
export default function DailyStory() {
  const navigate = useNavigate();
  const { dispatch } = useContext(AppContext);
  const [step, setStep] = useState('scan');
  const [detectedMood, setDetectedMood] = useState(null);
  const [confirmedMood, setConfirmedMood] = useState(null);

  const { data, loading, error, fetchJournalReflection } = useGeminiAI();

  const handleMoodDetected = (mood) => {
    setDetectedMood(mood);
    setStep('confirm');
  };

  const handleManualFallback = () => {
    setStep('manual');
  };

  const handleManualSelect = (mood) => {
    setDetectedMood(mood);
    setStep('confirm');
  };

  const handleConfirm = () => {
    setConfirmedMood(detectedMood);
    setStep('journal');
  };

  const handleJournalSubmit = ({ mood, entries }) => {
    setConfirmedMood(mood);
    setStep('reflection');
    fetchJournalReflection(mood, entries);

    // Save to app context
    dispatch({
      type: 'ADD_TO_HISTORY',
      payload: {
        id: Date.now(),
        date: new Date().toISOString().split('T')[0],
        type: 'journal',
        mood,
        journalEntries: entries,
        completedAt: new Date().toISOString()
      }
    });
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      <AnimatePresence mode="wait">

        {/* STEP: WEBCAM SCAN */}
        {step === 'scan' && (
          <motion.div key="scan" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Suspense fallback={
              <div className="flex flex-col items-center justify-center min-h-[65vh]">
                <div className="text-mindcare-textSecondary animate-pulse text-lg font-medium">Menyiapkan jurnalmu... 🌿</div>
              </div>
            }>
              <MoodScanner
                onMoodDetected={handleMoodDetected}
                onManualFallback={handleManualFallback}
              />
            </Suspense>
          </motion.div>
        )}

        {/* STEP: MANUAL MOOD SELECTION (fallback) */}
        {step === 'manual' && (
          <motion.div key="manual" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="max-w-2xl mx-auto w-full">
            <ManualMoodSelector
              selected={detectedMood}
              onSelect={handleManualSelect}
              title="Bagaimana perasaanmu saat ini?"
              subtitle="Pilih emosi yang paling menggambarkan kondisimu hari ini."
            />
            {detectedMood && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8">
                <Button onClick={handleConfirm} variant="primary" className="w-full py-4 text-lg">
                  Lanjutkan dengan {MOOD_LABELS[detectedMood]} {MOOD_EMOJIS[detectedMood]}
                </Button>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* STEP: MOOD CONFIRMATION */}
        {step === 'confirm' && (
          <motion.div
            key="confirm"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center min-h-[65vh] text-center px-4 max-w-lg mx-auto"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="text-9xl mb-8"
            >
              {MOOD_EMOJIS[detectedMood] || '😐'}
            </motion.div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-mindcare-textPrimary mb-4">
              Kamu merasa {MOOD_LABELS[detectedMood] || 'Biasa Saja'}
            </h2>
            <p className="text-mindcare-textSecondary text-lg mb-10 max-w-[320px] leading-relaxed">
              Itu sangat wajar. Mari kita luangkan waktu sejenak untuk merenungkannya.
            </p>
            <div className="w-full flex flex-col gap-4">
              <Button onClick={handleConfirm} variant="primary" className="w-full py-4 text-lg">
                Mulai Menulis 🖋️
              </Button>
              <Button onClick={handleManualFallback} variant="ghost" className="w-full py-4 text-lg">
                Ubah Suasana Hati
              </Button>
            </div>
          </motion.div>
        )}

        {/* STEP: JOURNAL */}
        {step === 'journal' && confirmedMood && (
          <motion.div key="journal" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="max-w-4xl mx-auto w-full">
            <div className="mb-10 text-center md:text-left">
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-mindcare-textPrimary">Cerita Harian 📖</h1>
              <p className="text-mindcare-textSecondary text-lg mt-2 font-medium">Tulis sebanyak atau sesedikit yang kamu inginkan.</p>
            </div>
            <JournalEditor mood={confirmedMood} onSubmit={handleJournalSubmit} />
          </motion.div>
        )}

        {/* STEP: AI REFLECTION */}
        {step === 'reflection' && (
          <motion.div
            key="reflection"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-8 pb-12"
          >
            <div className="text-center md:text-left">
              <div className="text-6xl mb-4">{MOOD_EMOJIS[confirmedMood] || '🌿'}</div>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-mindcare-textPrimary mb-2">
                Refleksi Kamu
              </h1>
              <p className="text-mindcare-textSecondary text-lg font-medium">
                Terima kasih telah berbagi ceritamu hari ini.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               <div className="lg:col-span-2">
                  <AIReflectionCard
                    data={data}
                    loading={loading}
                    error={error}
                    type="journal"
                  />
               </div>
               
               <div className="lg:col-span-1 flex flex-col gap-4 self-start">
                  <h3 className="font-bold text-mindcare-textPrimary text-xl mb-2">Langkah Selanjutnya</h3>
                  <Button onClick={() => navigate('/')} variant="primary" className="w-full py-4 text-lg shadow-sm">
                    Kembali ke Beranda
                  </Button>
                  <Button onClick={() => navigate('/insights')} variant="secondary" className="w-full py-4 text-lg">
                    Lihat Insight Saya
                  </Button>
               </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>

  );
}
