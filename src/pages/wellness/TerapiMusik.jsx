import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Music2, ArrowLeft, X, Headphones, Play, ExternalLink } from 'lucide-react';
import { spotifyTracks } from '../../data/spotifyTracks';

export default function TerapiMusik() {
  const navigate = useNavigate();
  const [selectedTrack, setSelectedTrack] = useState(null);

  const handleSelectTrack = (track) => {
    setSelectedTrack(prev => prev?.id === track.id ? null : track);
  };

  return (
    <div className="flex flex-col gap-8 pb-40 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate(-1)} 
          className="p-3 hover:bg-white/20 rounded-full transition-colors text-mindcare-forestDeep"
        >
          <ArrowLeft size={24} />
        </button>
        <div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-[#2D5016]">
            Terapi Musik 🎵
          </h1>
          <p className="text-[#3D5A2A] text-lg font-medium opacity-80 mt-1">
            Pilih suasana yang kamu butuhkan sekarang
          </p>
        </div>
      </div>

      {/* Info Card */}
      <div className="bg-[#F0F5EC] rounded-2xl p-5 border border-[rgba(45,80,22,0.12)] flex items-start gap-4">
        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
          <Headphones size={20} className="text-mindcare-forestMoss" />
        </div>
        <p className="text-sm text-[#3D5A2A] font-medium leading-relaxed">
          🎧 Kamu membutuhkan aplikasi Spotify untuk memutar musik ini.
          Jika belum punya, kamu tetap bisa mendengarkan versi preview 30 detik.
        </p>
      </div>

      {/* Track Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {spotifyTracks.map((track) => {
          const isSelected = selectedTrack?.id === track.id;

          return (
            <motion.button
              key={track.id}
              onClick={() => handleSelectTrack(track)}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className={`relative text-left p-5 rounded-2xl border-2 transition-all duration-200 group ${
                isSelected
                  ? 'bg-[#D4EAC8] border-mindcare-forestDeep shadow-md'
                  : 'bg-[#E8F2E3] border-[rgba(45,80,22,0.12)] hover:border-mindcare-forestMoss/30 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center gap-4">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all shadow-sm ${
                  isSelected
                    ? 'bg-mindcare-forestDeep text-white'
                    : 'bg-white/60 text-mindcare-forestMoss group-hover:scale-105'
                }`}>
                  {isSelected ? <Play size={22} /> : <Music2 size={22} />}
                </div>

                {/* Text */}
                <div className="flex-grow min-w-0">
                  <h4 className="font-bold text-[#2D5016] text-base leading-tight truncate">
                    {track.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="px-2.5 py-0.5 bg-white/60 rounded-full text-[10px] font-bold text-mindcare-forestMoss uppercase tracking-wider">
                      {track.moodTag}
                    </span>
                    {isSelected && (
                      <motion.span 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="px-2.5 py-0.5 bg-mindcare-forestDeep text-white rounded-full text-[10px] font-bold uppercase tracking-wider"
                      >
                        Sedang Diputar
                      </motion.span>
                    )}
                  </div>
                </div>

                {/* Action hint */}
                <div className={`shrink-0 transition-colors ${
                  isSelected ? 'text-mindcare-forestDeep' : 'text-mindcare-forestMoss/30 group-hover:text-mindcare-forestMoss/60'
                }`}>
                  <ExternalLink size={18} />
                </div>
              </div>

              {/* Bottom label */}
              <p className={`text-[10px] font-bold mt-3 uppercase tracking-wider ${
                isSelected ? 'text-mindcare-forestDeep' : 'text-[#3D5A2A] opacity-40'
              }`}>
                {isSelected ? '▶ Memutar di Spotify' : 'Buka di Spotify'}
              </p>
            </motion.button>
          );
        })}
      </div>

      {/* Spotify Embed Player (Fixed at bottom) */}
      <AnimatePresence>
        {selectedTrack && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-0 left-0 right-0 z-50 md:left-[260px]"
          >
            <div className="bg-white border-t border-[rgba(45,80,22,0.12)] shadow-[0_-8px_32px_rgba(0,0,0,0.08)] rounded-t-3xl p-4 pb-6">
              {/* Player Header */}
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 bg-mindcare-forestDeep text-white rounded-lg flex items-center justify-center shrink-0">
                    <Music2 size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#2D5016] truncate">
                      {selectedTrack.title}
                    </p>
                    <p className="text-[10px] font-bold text-mindcare-forestMoss uppercase tracking-wider">
                      {selectedTrack.moodTag}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedTrack(null)}
                  className="p-2 hover:bg-[#F0F5EC] rounded-full transition-colors text-[#3D5A2A]"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Spotify Embed iframe */}
              <div className="w-full max-w-3xl mx-auto">
                <iframe
                  key={selectedTrack.trackId}
                  src={selectedTrack.embedUrl}
                  width="100%"
                  height="152"
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  title={`Spotify: ${selectedTrack.title}`}
                  style={{ borderRadius: '12px' }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
