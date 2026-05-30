import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ArrowLeft, Clock, ChevronRight } from 'lucide-react';
import { STORIES } from '../../data/stories';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

export default function ReadingTool() {
  const navigate = useNavigate();
  const [selectedStory, setSelectedStory] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const contentRef = useRef(null);

  const handleScroll = (e) => {
    const element = e.target;
    const totalHeight = element.scrollHeight - element.clientHeight;
    const progress = (element.scrollTop / totalHeight) * 100;
    setScrollProgress(progress);
  };

  return (
    <div className="h-full flex flex-col">
      <AnimatePresence mode="wait">
        {!selectedStory ? (
          <motion.div 
            key="list"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-4xl mx-auto px-4 py-8 space-y-8 w-full"
          >
            <div className="flex items-center gap-4">
              <button onClick={() => navigate(-1)} className="p-2 hover:bg-mindcare-forestSage/20 rounded-full transition-colors">
                <ArrowLeft />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-mindcare-textPrimary">Bacaan Penenang 📚</h1>
                <p className="text-mindcare-textSecondary">Pilih cerita yang ingin kamu baca hari ini</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {STORIES.map((story, index) => (
                <div 
                  key={story.id}
                  onClick={() => setSelectedStory(story)}
                  className={`group p-6 rounded-[32px] border border-[rgba(45,80,22,0.12)] hover:border-mindcare-forestMoss/40 hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between ${index % 2 === 0 ? 'bg-[#F0F5EC]' : 'bg-[#E8F2E3]'}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-[#2D5016] group-hover:text-mindcare-forestMoss transition-colors">
                        {story.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-mindcare-forestMoss bg-white/40 px-3 py-1 rounded-full uppercase tracking-wider">
                        <Clock size={12} /> {story.duration}
                      </div>
                    </div>
                    <p className="text-sm text-[#3D5A2A] leading-relaxed line-clamp-2 opacity-80">
                      {story.preview}
                    </p>
                  </div>
                  <div className="flex justify-end mt-6">
                    <div className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center group-hover:bg-mindcare-forestMoss group-hover:text-white transition-all text-[#2D5016]">
                      <ChevronRight size={20} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="reader"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex-1 flex flex-col h-full bg-[#FCFAF7]"
          >
            {/* Reader Header */}
            <header className="bg-white border-b border-mindcare-forestMoss/10 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
              <button 
                onClick={() => setSelectedStory(null)} 
                className="flex items-center gap-2 text-mindcare-textSecondary hover:text-mindcare-forestDeep transition-colors font-bold text-sm"
              >
                <ArrowLeft size={18} /> Kembali ke Daftar
              </button>
              <div className="flex flex-col items-center">
                <h2 className="font-bold text-mindcare-textPrimary">{selectedStory.title}</h2>
                <span className="text-[10px] font-bold text-mindcare-forestMoss uppercase tracking-widest">Sekitar {selectedStory.duration} baca</span>
              </div>
              <div className="w-20" /> {/* Spacer */}
            </header>

            {/* Reading Progress Bar */}
            <div className="fixed top-[72px] left-0 right-0 h-1 bg-mindcare-forestMoss/5 z-20">
              <motion.div 
                className="h-full bg-mindcare-forestDeep"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>

            {/* Reader Content */}
            <div 
              className="flex-1 overflow-y-auto pt-20 pb-32 px-6 scroll-smooth scrollbar-hide"
              onScroll={handleScroll}
            >
              <article className="max-w-2xl mx-auto space-y-12">
                <div className="space-y-6 text-center">
                  <BookOpen className="mx-auto text-mindcare-forestDeep opacity-20" size={64} />
                  <h1 className="text-4xl md:text-5xl font-heading font-bold text-mindcare-textPrimary leading-tight">
                    {selectedStory.title}
                  </h1>
                  <div className="w-24 h-1 bg-mindcare-forestDeep/10 mx-auto rounded-full" />
                </div>

                <div className="prose prose-lg max-w-none">
                  <p className="text-lg md:text-xl text-mindcare-textPrimary leading-[1.8] font-medium whitespace-pre-wrap font-['Plus_Jakarta_Sans',sans-serif]">
                    {selectedStory.content}
                  </p>
                </div>

                <div className="pt-20 pb-10 flex flex-col items-center gap-8">
                  <div className="w-full h-px bg-mindcare-forestMoss/10" />
                  <p className="text-mindcare-forestMoss font-bold italic text-center">
                    "Semoga cerita ini memberikan ketenangan yang kamu butuhkan hari ini." 🌿
                  </p>
                  <Button 
                    onClick={() => {
                      setSelectedStory(null);
                      window.scrollTo(0, 0);
                    }} 
                    className="px-12 py-4 rounded-full"
                  >
                    Selesai Membaca
                  </Button>
                </div>
              </article>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
