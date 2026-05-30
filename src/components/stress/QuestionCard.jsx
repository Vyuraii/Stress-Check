import React from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import ProgressBar from '../ui/ProgressBar';
import Badge from '../ui/Badge';
import AnswerOption from './AnswerOption';
import Button from '../ui/Button';
import { ChevronLeft } from 'lucide-react';
import { ANSWER_SCALE } from '../../data/stressQuestions';

const variants = {
  enter: (direction) => ({
    x: direction === 'forward' ? 50 : -50,
    opacity: 0,
    scale: 0.95
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1
  },
  exit: (direction) => ({
    zIndex: 0,
    x: direction === 'forward' ? -50 : 50,
    opacity: 0,
    scale: 0.95
  })
};

export default function QuestionCard({ 
  question, 
  currentIndex, 
  total, 
  selectedValue, 
  onSelect, 
  onNext, 
  onPrevious, 
  direction,
  isSubmitting = false
}) {
  const [isTransitioning, setIsTransitioning] = React.useState(false);
  const isDisabled = isSubmitting || isTransitioning;

  return (
    <div className="flex flex-col max-w-lg mx-auto w-full px-4 pt-0 h-full">
      {/* Ultra Compact Header */}
      <div className="flex items-center gap-4 py-4">
        {currentIndex > 0 ? (
          <button 
            onClick={onPrevious}
            disabled={isDisabled}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-white shadow-sm hover:bg-[#F0F5EC] border border-[rgba(45,80,22,0.1)] text-[#3D5A2A] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={18} />
          </button>
        ) : (
          <div className="w-8 h-8" />
        )}
        
        <div className="flex-1 flex flex-col gap-1">
          <div className="flex justify-between items-end px-1">
             <span className="text-[10px] font-bold text-[#3D5A2A] opacity-50 uppercase tracking-widest">Progres</span>
             <span className="text-sm font-bold text-[#2D5016]">{currentIndex + 1} <span className="opacity-30 text-[10px]">/ {total}</span></span>
          </div>
          <ProgressBar current={currentIndex + 1} total={total} />
        </div>
      </div>

      <div className="relative flex-grow mt-2">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className="w-full"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-3.5 bg-mindcare-forestMoss rounded-full" />
              <Badge label={question.category} className="bg-[#E8F2E3] text-[#2D5016] capitalize text-[8px] px-2 py-0.5 font-bold border border-[rgba(45,80,22,0.05)]" />
            </div>

            <h2 className="font-heading text-lg md:text-xl font-bold text-[#2D5016] leading-tight mb-4 text-gradient">
              {question.question}
            </h2>

            <div className="flex flex-col gap-1.5">
              {ANSWER_SCALE.map((opt) => (
                <AnswerOption
                  key={opt.value}
                  option={opt}
                  isSelected={selectedValue === opt.value}
                  disabled={isDisabled}
                  onClick={(val) => {
                    if (isDisabled) return;
                    setIsTransitioning(true);
                    if (selectedValue !== val) {
                       onSelect(val);
                    }
                    // Auto-advance smoothly after selection
                    setTimeout(() => {
                      onNext();
                      setIsTransitioning(false);
                    }, 350);
                  }}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

QuestionCard.propTypes = {
  question: PropTypes.shape({
    id: PropTypes.string.isRequired,
    question: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired
  }).isRequired,
  currentIndex: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  selectedValue: PropTypes.number,
  onSelect: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
  onPrevious: PropTypes.func.isRequired,
  direction: PropTypes.oneOf(['forward', 'backward']).isRequired,
  isSubmitting: PropTypes.bool
};
