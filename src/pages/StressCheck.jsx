import React from 'react';
import useStressCheck from '../hooks/useStressCheck';
import StressIntro from '../components/stress/StressIntro';
import AlreadyDoneToday from '../components/stress/AlreadyDoneToday';
import QuestionCard from '../components/stress/QuestionCard';
import ResultCard from '../components/stress/ResultCard';
import { STRESS_QUESTIONS } from '../data/stressQuestions';

export default function StressCheck() {
  const {
    currentStep,
    currentIndex,
    answers,
    direction,
    result,
    savedProgress,
    startCheck,
    overrideAndRestart,
    showResult,
    selectAnswer,
    goNext,
    goPrevious,
    isSubmitting
  } = useStressCheck();

  return (
    <div className="w-full relative overflow-x-hidden pt-2">
      {currentStep === 'intro' && (
        <StressIntro 
          onStart={startCheck} 
          hasProgress={Boolean(savedProgress && Object.keys(savedProgress.answers || {}).length > 0)} 
        />
      )}
      
      {currentStep === 'done' && (
        <AlreadyDoneToday 
          result={result} 
          onViewResult={showResult} 
          onRestart={overrideAndRestart} 
        />
      )}
      
      {currentStep === 'question' && (
        <QuestionCard 
          question={STRESS_QUESTIONS[currentIndex]}
          currentIndex={currentIndex}
          total={STRESS_QUESTIONS.length}
          selectedValue={answers[STRESS_QUESTIONS[currentIndex].id]}
          onSelect={(val) => selectAnswer(STRESS_QUESTIONS[currentIndex].id, val)}
          onNext={goNext}
          onPrevious={goPrevious}
          direction={direction}
          isSubmitting={isSubmitting}
        />
      )}
      
      {currentStep === 'result' && result && (
        <ResultCard result={result} />
      )}
    </div>
  );
}
