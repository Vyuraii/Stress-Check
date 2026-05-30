import React, { useEffect, useState, useContext, useMemo } from 'react';
import PropTypes from 'prop-types';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import useGeminiAI from '../../hooks/useGeminiAI';
import AIReflectionCard from '../ui/AIReflectionCard';
import { ChevronRight, ArrowRight, BookOpen, Wind, TrendingDown, TrendingUp, Minus, Sparkles } from 'lucide-react';

const LEVEL_CONFIG = {
  low: {
    color: 'bg-[#D4EAC8]', // Green 4
    text: "Kamu melakukannya dengan sangat baik 💚",
    textColor: 'text-[#2D5016]',
    label: 'Stres Rendah',
    meaning: "Skor 0-13 menunjukkan tingkat stres yang sehat dan terkendali. Kamu sedang dalam kondisi mental yang baik. Tetap jaga kebiasaan positifmu ya! 🌿"
  },
  moderate: {
    color: 'bg-[#E4EFE0]', // Green 6
    text: "Kamu sedang membawa banyak beban akhir-akhir ini 💜",
    textColor: 'text-[#2D5016]',
    label: 'Stres Sedang',
    meaning: "Skor 14-26 menunjukkan stres yang cukup signifikan. Ini sinyal bahwa pikiranmu sedang bekerja keras. Saatnya memberi dirimu lebih banyak perhatian dan istirahat. 💜"
  },
  high: {
    color: 'bg-[#E8C4C4]', // Muted Rose
    text: "Tidak apa-apa jika sedang merasa tidak baik-baik saja 🤍",
    textColor: 'text-[#6B3F3F]',
    label: 'Stres Tinggi',
    meaning: "Skor 27-40 menunjukkan beban stres yang berat. Kamu tidak harus menanggung ini sendirian. Langkah kecil hari ini sudah sangat berarti. 🤍"
  }
};

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function ResultCard({ result }) {
  const navigate = useNavigate();
  const { history, setOpenTool } = useContext(AppContext);

  const safeResult = result || { score: 0, level: 'low', answers: {} };
  const safeLevel = safeResult.level || 'low';
  const safeScore = (typeof safeResult.score === 'number' && !isNaN(safeResult.score)) ? safeResult.score : 0;
  
  const config = LEVEL_CONFIG[safeLevel] || LEVEL_CONFIG.moderate;
  
  const { data, loading, error, fetchStressReflection } = useGeminiAI();

  // Call Gemini AI on mount
  useEffect(() => {
    if (safeResult && safeResult.answers) {
      fetchStressReflection(safeResult.answers, safeScore, safeLevel);
    }
  }, [safeScore, safeLevel, safeResult.answers, fetchStressReflection]);

  // Comparison Logic
  const comparison = useMemo(() => {
    if (!history || history.length < 2) return { type: 'first' };
    
    // Sort by date/time descending and pick the second most recent (excluding the current result being shown)
    // Actually, usually the 'result' passed here might already be in history or not yet.
    // Let's find the one before the 'latest' entry.
    const sorted = [...history].sort((a, b) => new Date(b.completedAt || b.date) - new Date(a.completedAt || a.date));
    
    // The most recent is the current one, the second is the previous
    const prev = sorted[1];
    if (!prev) return { type: 'first' };

    const diff = safeScore - prev.score;
    if (diff < 0) return { type: 'better', diff: Math.abs(diff) };
    if (diff > 0) return { type: 'worse', diff: Math.abs(diff) };
    return { type: 'same' };
  }, [history, safeScore]);

  // Count up animation
  const count = useMotionValue(0);
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    const animation = animate(count, safeScore, {
      duration: 1,
      ease: "easeOut",
      onUpdate: (latest) => {
        setDisplayScore(Math.round(latest));
      }
    });
    return animation.stop;
  }, [safeScore, count]);

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="flex flex-col min-h-screen gap-8 pb-32"
    >
      <motion.div variants={itemVariants} className="text-center md:text-left">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-[#2D5016] mb-2">
          Hasil Kamu
        </h1>
        <p className="text-[#3D5A2A] text-lg font-medium opacity-80">
          Terima kasih telah memeriksa kondisimu hari ini.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left Column: Score + Details */}
        <div className="space-y-8 h-full">
          <motion.div variants={itemVariants}>
            <Card className={`${config.color} relative overflow-hidden flex flex-col items-center justify-center py-12 shadow-sm rounded-[48px]`}>
              <div className="flex flex-col items-center text-center relative z-10 px-6">
                <Badge label={config.label} type={safeLevel} className="mb-6 shadow-sm bg-white/90 backdrop-blur-sm px-6 py-2 text-base font-bold" />
                <div className={`text-8xl font-bold mb-2 ${config.textColor}`}>
                  {displayScore}
                </div>
                <p className={`font-bold ${config.textColor} opacity-80 text-lg mb-8 uppercase tracking-widest`}>
                  DARI 40
                </p>
                <h2 className={`font-heading text-2xl md:text-3xl font-bold ${config.textColor} leading-tight`}>
                  {config.text}
                </h2>
              </div>
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            </Card>
          </motion.div>

          {/* New Element 1: Apa artinya skormu? */}
          <motion.div variants={itemVariants}>
            <div className="bg-[#EBF3E6] p-8 rounded-[40px] border border-[rgba(45,80,22,0.12)] shadow-soft space-y-3">
              <h3 className="font-heading font-bold text-[#2D5016] text-xl flex items-center gap-2">
                Apa artinya skor ini? 📊
              </h3>
              <p className="text-[#3D5A2A] font-medium leading-relaxed">
                {config.meaning}
              </p>
            </div>
          </motion.div>

          {/* New Element 2: Perbandingan minggu ini */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ scale: 1.01 }}
            className="cursor-pointer"
            onClick={() => navigate('/insights')}
          >
            <div className="bg-[#DFF0D8] p-6 rounded-[32px] border border-[rgba(45,80,22,0.12)] flex items-center justify-between group">
              <div>
                <p className="text-[10px] font-bold text-mindcare-forestMoss uppercase tracking-[0.2em] mb-1">
                  Dibanding sesi sebelumnya
                </p>
                <h4 className="font-bold text-[#2D5016]">
                  {comparison.type === 'first' && "Ini adalah sesi pertamamu! Terus semangat 🌱"}
                  {comparison.type === 'better' && `Stresmu turun ${comparison.diff} poin dari sesi terakhir 📉💚`}
                  {comparison.type === 'same' && "Skormu stabil dari sesi terakhir ➡️"}
                  {comparison.type === 'worse' && `Stresmu naik ${comparison.diff} poin. Itu wajar, yuk rawat dirimu 💜`}
                </h4>
              </div>
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-mindcare-forestDeep group-hover:bg-[#F0F5EC] transition-colors">
                {comparison.type === 'better' && <TrendingDown size={24} className="text-mindcare-mint" />}
                {comparison.type === 'worse' && <TrendingUp size={24} className="text-mindcare-rose" />}
                {comparison.type === 'same' && <Minus size={24} />}
                {comparison.type === 'first' && <Sparkles size={24} />}
              </div>
            </div>
          </motion.div>

          {/* New Element 3: Next step buttons - Aligned Horizontally */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button 
              onClick={() => navigate('/daily-story')}
              className="group flex flex-col gap-4 p-6 bg-mindcare-forestDeep text-white rounded-[32px] shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all text-left"
            >
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
                <BookOpen size={24} />
              </div>
              <div>
                <p className="font-bold text-lg leading-tight">Tulis Jurnal 📖</p>
                <p className="text-[10px] opacity-70 mt-1 uppercase tracking-wider font-bold">Ekspresikan Perasaan</p>
              </div>
            </button>

            <button 
              onClick={() => setOpenTool('breathing')}
              className="group flex flex-col gap-4 p-6 bg-white border-2 border-mindcare-forestDeep/10 text-mindcare-textPrimary rounded-[32px] hover:border-mindcare-forestDeep/30 hover:scale-[1.02] transition-all text-left"
            >
              <div className="w-12 h-12 bg-mindcare-forestSage/20 text-mindcare-forestDeep rounded-2xl flex items-center justify-center shrink-0">
                <Wind size={24} />
              </div>
              <div>
                <p className="font-bold text-lg leading-tight text-mindcare-forestDeep">Latihan Napas 🌬️</p>
                <p className="text-[10px] text-mindcare-textSecondary mt-1 uppercase tracking-wider font-bold">2-6 Menit Saja</p>
              </div>
            </button>
          </motion.div>
        </div>

        {/* Right Column: AI Insight */}
        <motion.div variants={itemVariants} className="sticky top-10">
          <AIReflectionCard 
            data={data} 
            loading={loading} 
            error={error} 
            type="stress" 
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

ResultCard.propTypes = {
  result: PropTypes.shape({
    score: PropTypes.number.isRequired,
    level: PropTypes.string.isRequired,
    answers: PropTypes.object
  }).isRequired
};
