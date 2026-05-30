import React from 'react';
import { motion } from 'framer-motion';
import useInsightsData from '../hooks/useInsightsData';
import EmptyInsights from '../components/insights/EmptyInsights';
import SummaryCard from '../components/insights/SummaryCard';
import StressTrendChart from '../components/insights/StressTrendChart';
import MoodDistribution from '../components/insights/MoodDistribution';
import MotivationalInsight from '../components/insights/MotivationalInsight';

const MOOD_EMOJIS = { happy: '😊', neutral: '😐', sad: '😢', angry: '😠' };
const MOOD_LABELS = { happy: 'Bahagia', neutral: 'Biasa Saja', sad: 'Sedih', angry: 'Frustrasi' };

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 }
};

export default function Insights() {
  const {
    stressTrend,
    moodDistribution,
    avgStress,
    topMood,
    streak,
    daysLogged,
    motivationalInsight,
    isEmpty
  } = useInsightsData();

  if (isEmpty) return <EmptyInsights />;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-8 md:gap-10 pb-12"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-[#2D5016] mb-2">
          Insight Kamu
        </h1>
        <p className="text-[#3D5A2A] text-lg font-medium opacity-80">Melihat kembali perjalanan kesehatan mentalmu.</p>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 flex flex-col gap-8">
          {/* Motivational Insight */}
          {motivationalInsight && (
            <motion.div variants={itemVariants}>
              <MotivationalInsight text={motivationalInsight} />
            </motion.div>
          )}

          {/* Charts Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div variants={itemVariants} className="h-full">
              <StressTrendChart data={stressTrend} />
            </motion.div>
            <motion.div variants={itemVariants} className="h-full">
              <MoodDistribution distribution={moodDistribution} />
            </motion.div>
          </div>
        </div>

        {/* Sidebar Stats */}
        <div className="xl:col-span-1 flex flex-col gap-6">
          <h3 className="font-bold text-[#2D5016] text-xl px-1">Ringkasan Minggu Ini</h3>
          <motion.div variants={itemVariants} className="grid grid-cols-2 xl:grid-cols-1 gap-4">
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
              sub="Minggu ini"
              color="bg-[#DFF0D8]"
            />
            <SummaryCard
              icon="🔥"
              label="Streak"
              value={streak}
              sub={streak === 1 ? 'hari' : 'hari'}
              color="bg-[#D4EAC8]"
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
