import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import Button from '../ui/Button';
import { JOURNAL_PROMPTS } from '../../data/journalPrompts';
import useJournalDraft from '../../hooks/useJournalDraft';

const MOOD_CONFIG = {
  happy:   { emoji: '😊', label: 'Bahagia',      bg: 'bg-[#DFF0D8]',    text: 'text-[#2D5016]' },
  neutral: { emoji: '😐', label: 'Biasa Saja',   bg: 'bg-[#F0F5EC]', text: 'text-[#2D5016]' },
  sad:     { emoji: '😢', label: 'Sedih',         bg: 'bg-[#E4EFE0]',       text: 'text-[#2D5016]' },
  angry:   { emoji: '😠', label: 'Frustrasi',     bg: 'bg-[#E1EDD8]',    text: 'text-[#2D5016]' }
};

export default function JournalEditor({ mood, onSubmit }) {
  const { entries, updateEntry, lastSaved } = useJournalDraft(mood);
  const prompts = JOURNAL_PROMPTS[mood] || JOURNAL_PROMPTS.neutral;
  const config = MOOD_CONFIG[mood] || MOOD_CONFIG.neutral;

  const hasAtLeastOneEntry = Object.values(entries).some(val => (val || '').trim().length > 0);

  const handleSubmit = () => {
    if (!hasAtLeastOneEntry) return;
    onSubmit({ mood, entries });
  };

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-8 pb-12"
    >
      {/* Mood header */}
      <motion.div variants={itemVariants} className={`${config.bg} rounded-[32px] p-8 flex items-center gap-6 shadow-sm border border-[rgba(45,80,22,0.12)]`}>
        <span className="text-6xl">{config.emoji}</span>
        <div>
          <p className={`font-heading font-bold text-2xl ${config.text}`}>
            Merasa {config.label}
          </p>
          <p className={`text-lg ${config.text} opacity-80 mt-1 font-medium`}>
            Mari kita jelajahi perasaan ini bersama-sama.
          </p>
        </div>
      </motion.div>

      {/* Journal prompt textareas */}
      <div className="flex flex-col gap-10">
        {prompts.map((prompt, index) => {
          const value = entries[index] || '';
          return (
            <motion.div key={index} variants={itemVariants} className="flex flex-col gap-4 p-8 bg-[#E8F2E3] rounded-[40px] border border-[rgba(45,80,22,0.12)]">
              <label className="text-xl font-bold text-[#2D5016] leading-tight px-1">
                {prompt}
              </label>
              <div className="relative">
                <textarea
                  value={value}
                  onChange={(e) => updateEntry(index, e.target.value)}
                  placeholder="Tulis apa saja yang terlintas di pikiranmu..."
                  rows={6}
                  className="w-full bg-white/60 backdrop-blur-sm border border-[rgba(45,80,22,0.08)] rounded-[28px] p-6 text-lg text-[#3D5A2A] placeholder-mindcare-forestMoss/30 resize-none focus:outline-none focus:ring-4 focus:ring-mindcare-forestMoss/5 transition-all shadow-sm"
                />
                {value.length > 0 && (
                  <span className="absolute bottom-5 right-6 text-xs font-bold text-mindcare-forestMoss/40 bg-white/50 px-3 py-1 rounded-full backdrop-blur-sm">
                    {value.length} karakter
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Auto-save indicator */}
      <motion.div variants={itemVariants} className="flex items-center gap-2 justify-center h-6">
        {lastSaved && (
          <span className="text-sm font-bold text-mindcare-textSecondary flex items-center gap-2 bg-white px-4 py-1.5 rounded-full shadow-sm border border-mindcare-card">
            <CheckCircle size={14} className="text-mindcare-sage" />
            Draf disimpan otomatis
          </span>
        )}
      </motion.div>

      {/* Submit */}
      <motion.div variants={itemVariants} className="max-w-2xl mx-auto w-full mt-4">
        <Button
          onClick={handleSubmit}
          variant="primary"
          disabled={!hasAtLeastOneEntry}
          className="w-full py-5 text-xl shadow-md"
        >
          Dapatkan Refleksi Saya ✨
        </Button>
        {!hasAtLeastOneEntry && (
          <p className="text-center text-sm font-medium text-mindcare-textSecondary mt-4">
            Jawab setidaknya satu pertanyaan untuk melanjutkan.
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}


JournalEditor.propTypes = {
  mood: PropTypes.string.isRequired,
  onSubmit: PropTypes.func.isRequired
};
