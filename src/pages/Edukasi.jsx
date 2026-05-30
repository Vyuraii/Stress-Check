import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Clock, ChevronRight, X } from 'lucide-react';
import { articles } from '../data/articles';

export default function Edukasi() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <div className="flex flex-col gap-8 pb-12">
      <AnimatePresence mode="wait">
        {selectedArticle ? (
          <motion.div
            key="article"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col gap-6"
          >
            <button
              onClick={() => setSelectedArticle(null)}
              className="flex items-center gap-2 text-[#3D5A2A] font-bold text-sm hover:text-[#2D5016] transition-colors self-start"
            >
              <ArrowLeft size={18} /> Kembali ke Daftar
            </button>

            <div className="bg-white rounded-3xl p-8 md:p-10 border border-[rgba(45,80,22,0.12)] shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${selectedArticle.categoryColor}`}>
                  {selectedArticle.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-[#3D5A2A] opacity-60 font-medium">
                  <Clock size={12} /> {selectedArticle.readTime}
                </span>
              </div>

              <h1 className="font-heading text-3xl md:text-4xl font-bold text-[#2D5016] mb-8 leading-tight">
                {selectedArticle.title}
              </h1>

              <div className="prose prose-green max-w-none">
                {selectedArticle.content.split('\n\n').map((paragraph, i) => (
                  <p key={i} className="text-[#3D5A2A] text-base leading-relaxed mb-5 font-medium">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-8"
          >
            <div>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-[#2D5016] mb-2">
                Edukasi
              </h1>
              <p className="text-[#3D5A2A] text-lg font-medium opacity-80">
                Pelajari lebih tentang kesehatan mental
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {articles.map((article) => (
                <motion.button
                  key={article.id}
                  onClick={() => setSelectedArticle(article)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="text-left bg-[#E8F2E3] rounded-2xl p-6 border border-[rgba(45,80,22,0.12)] hover:border-[rgba(45,80,22,0.25)] hover:shadow-sm transition-all group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${article.categoryColor}`}>
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-[#3D5A2A] opacity-50 font-bold">
                      <Clock size={10} /> {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-bold text-[#2D5016] text-lg leading-tight mb-2 group-hover:text-mindcare-forestDeep transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-sm text-[#3D5A2A] font-medium opacity-70 leading-relaxed line-clamp-3 mb-4">
                    {article.preview}
                  </p>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-mindcare-forestMoss group-hover:gap-2 transition-all">
                    Baca Selengkapnya <ChevronRight size={14} />
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
