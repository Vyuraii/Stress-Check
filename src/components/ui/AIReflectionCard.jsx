import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import SkeletonLoader from './SkeletonLoader';
import Card from './Card';

export default function AIReflectionCard({ data, loading, error, type = 'stress' }) {
  if (loading) {
    return (
      <Card className="bg-white border border-mindcare-card p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-3xl">✨</span>
          <h3 className="font-bold text-mindcare-textPrimary text-xl">Insight MindCare</h3>
        </div>
        <SkeletonLoader lines={5} message="Menyusun insight khusus untukmu... 💜" />
      </Card>
    );
  }

  // Handle case where we're neither loading nor have data yet
  if (!data) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card 
        style={{ backgroundColor: type === 'stress' ? '#DFF0D8' : '#D4EAC8' }}
        className="border border-[rgba(45,80,22,0.12)] relative overflow-hidden p-8 shadow-sm rounded-[32px]"
      >
        {/* Decorative subtle background circle */}
        <div className="absolute -top-10 -right-10 w-60 h-60 bg-white/20 rounded-full blur-3xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-3xl">✨</span>
            <h3 className="font-bold text-[#2D5016] text-2xl">
              Insight MindCare
            </h3>
          </div>

          {error && (
            <div className="mb-6 bg-white/40 p-4 rounded-2xl border border-mindcare-rose/20">
              <p className="text-sm text-[#3D5A2A] font-bold flex items-center gap-3">
                <span>🌸</span> Kami belum bisa menghubungi AI, tapi ini sesuatu untukmu:
              </p>
            </div>
          )}

          {type === 'stress' && data.insight && (
            <div className="space-y-8">
              <p className="text-[#3D5A2A] leading-relaxed text-lg font-medium">
                {data.insight}
              </p>
              
              {data.suggestions && data.suggestions.length > 0 && (
                <div>
                  <h4 className="font-bold text-sm text-[#2D5016] opacity-60 mb-4 uppercase tracking-[0.2em]">
                    Saran Lembut Untukmu
                  </h4>
                  <ul className="space-y-3">
                    {data.suggestions.map((suggestion, idx) => (
                      <li 
                        key={idx} 
                        className="flex items-start gap-4 bg-white/40 backdrop-blur-sm p-5 rounded-[24px] shadow-sm border border-[rgba(45,80,22,0.12)] hover:shadow-md transition-shadow"
                      >
                        <span className="text-mindcare-forestMoss text-xl">•</span>
                        <span className="text-lg text-[#2D5016] font-semibold leading-snug">
                          {suggestion}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {type === 'journal' && data.reflection && (
            <div className="space-y-6">
              <p className="text-[#3D5A2A] leading-relaxed text-lg font-medium">
                {data.reflection}
              </p>
              
              {data.affirmation && (
                <div className="mt-8 p-6 bg-white/40 rounded-3xl border border-[rgba(45,80,22,0.12)] shadow-inner">
                  <p className="text-[#2D5016] font-heading italic text-center text-xl md:text-2xl leading-relaxed">
                    "{data.affirmation}"
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}


AIReflectionCard.propTypes = {
  data: PropTypes.object,
  loading: PropTypes.bool.isRequired,
  error: PropTypes.string,
  type: PropTypes.oneOf(['stress', 'journal'])
};
