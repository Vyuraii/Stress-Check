import React from 'react';
import { motion } from 'framer-motion';
import useInsightsData from '../hooks/useInsightsData';
import SummaryCard from '../components/insights/SummaryCard';
import StressTrendChart from '../components/insights/StressTrendChart';
import MoodDistribution from '../components/insights/MoodDistribution';

const MOOD_EMOJIS = { happy: '😊', neutral: '😐', sad: '😢', angry: '😠' };
const MOOD_LABELS = { happy: 'Bahagia', neutral: 'Biasa Saja', sad: 'Sedih', angry: 'Frustrasi' };

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 }
};

export default function LaporanMingguan() {
  const {
    stressTrend,
    moodDistribution,
    avgStress,
    topMood,
    streak,
    daysLogged,
    isEmpty
  } = useInsightsData();

  return (
    <motion.div
      initial="hidden"
      animate="show"
      transition={{ staggerChildren: 0.08 }}
      className="flex flex-col gap-8 pb-12"
    >
      <motion.div variants={itemVariants}>
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-[#2D5016] mb-2">
          Laporan Mingguan
        </h1>
        <p className="text-[#3D5A2A] text-lg font-medium opacity-80">
          Rangkuman perjalanan wellness 7 hari terakhir
        </p>
      </motion.div>

      {isEmpty ? (
        <motion.div variants={itemVariants} className="flex flex-col items-center justify-center py-20 text-center">
          <div className="text-7xl mb-6">🌱</div>
          <h2 className="font-heading text-2xl font-bold text-[#2D5016] mb-3">Belum ada data minggu ini</h2>
          <p className="text-[#3D5A2A] font-medium opacity-70 max-w-sm">
            Mulai cek stres atau tulis jurnal untuk melihat laporan mingguanmu.
          </p>
        </motion.div>
      ) : (
        <>
          {/* Summary Cards */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <SummaryCard
              icon="📉"
              label="Rata-rata Stres"
              value={avgStress !== null ? `${avgStress}/40` : '-'}
              sub="Minggu ini"
              color="bg-[#F0F5EC]"
            />
            <SummaryCard
              icon={topMood ? MOOD_EMOJIS[topMood] : '🌿'}
              label="Mood Utama"
              value={topMood ? MOOD_LABELS[topMood] : '-'}
              sub="Minggu ini"
              color="bg-[#E8F2E3]"
            />
            <SummaryCard
              icon="📅"
              label="Hari Tercatat"
              value={daysLogged}
              sub="dari 7 hari"
              color="bg-[#DFF0D8]"
            />
            <SummaryCard
              icon="🔥"
              label="Streak"
              value={streak}
              sub="hari berturut"
              color="bg-[#D4EAC8]"
            />
          </motion.div>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div variants={itemVariants}>
              <StressTrendChart data={stressTrend} />
            </motion.div>
            <motion.div variants={itemVariants}>
              <MoodDistribution distribution={moodDistribution} />
            </motion.div>
          </div>
        </>
      )}
    </motion.div>
  );
}
