import { useState, useEffect, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { calculateStressScore } from '../utils/helpers';
import useLocalStorage from './useLocalStorage';

export default function useStressCheck() {
  const { dispatch } = useContext(AppContext);
  const [savedProgress, setSavedProgress] = useLocalStorage('mindcare_stress_progress', null);
  const [savedResult, setSavedResult] = useLocalStorage('mindcare_stress_result', null);

  const [currentStep, setCurrentStep] = useState('intro'); // 'intro', 'done', 'question', 'result'
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [direction, setDirection] = useState('forward');
  const [result, setResult] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Only check for previous completions if we are starting up (at the intro screen).
    // This prevents kicking the user out mid-questionnaire if they chose to restart.
    if (currentStep !== 'intro') return;

    // Check if completed today
    if (savedResult && savedResult.completedAt) {
      const today = new Date().toISOString().split('T')[0];
      const completedDate = new Date(savedResult.completedAt).toISOString().split('T')[0];
      
      if (today === completedDate) {
        setCurrentStep('done');
        setResult({ 
          score: typeof savedResult.score === 'number' && !isNaN(savedResult.score) ? savedResult.score : 0, 
          level: savedResult.level || 'low', 
          answers: savedResult.stressAnswers || {} 
        });
        return;
      }
    }

    // Check if there's progress to resume
    if (savedProgress && Object.keys(savedProgress.answers || {}).length > 0) {
      // We start at intro, but they can resume
    }
  }, [savedResult, savedProgress, currentStep]);

  const startCheck = (resume = false) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    if (resume && savedProgress) {
      setAnswers(savedProgress.answers || {});
      setCurrentIndex(savedProgress.currentIndex || 0);
    } else {
      setAnswers({});
      setCurrentIndex(0);
    }
    setDirection('forward');
    setCurrentStep('question');
    setTimeout(() => setIsSubmitting(false), 350);
  };

  const overrideAndRestart = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setAnswers({});
    setCurrentIndex(0);
    setDirection('forward');
    setCurrentStep('question');
    setTimeout(() => setIsSubmitting(false), 350);
  };

  const showResult = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setCurrentStep('result');
    setTimeout(() => setIsSubmitting(false), 350);
  };

  const selectAnswer = (questionId, value) => {
    if (isSubmitting) return;
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);
    
    // Save progress
    setSavedProgress({
      answers: newAnswers,
      currentIndex,
      savedAt: new Date().toISOString()
    });
  };

  const goNext = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    if (currentIndex < 9) {
      setDirection('forward');
      setCurrentIndex(prev => prev + 1);
      
      // Update progress with new index
      setSavedProgress(prev => prev ? { ...prev, currentIndex: currentIndex + 1 } : null);
      setTimeout(() => {
        setIsSubmitting(false);
      }, 350);
    } else {
      submitCheck();
    }
  };

  const goPrevious = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    if (currentIndex > 0) {
      setDirection('backward');
      setCurrentIndex(prev => prev - 1);
      
      // Update progress with new index
      setSavedProgress(prev => prev ? { ...prev, currentIndex: currentIndex - 1 } : null);
      setTimeout(() => {
        setIsSubmitting(false);
      }, 350);
    } else {
      setIsSubmitting(false);
    }
  };

  const submitCheck = () => {
    // Defensive check: ensure they actually answered something
    if (Object.keys(answers).length === 0) {
      setIsSubmitting(false);
      return;
    }

    const calculated = calculateStressScore(answers);
    setResult({ ...calculated, answers });
    setDirection('forward');
    setCurrentStep('result');

    const completedSession = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      stressScore: calculated.score,
      stressLevel: calculated.level,
      stressAnswers: answers,
      completedAt: new Date().toISOString()
    };

    setSavedResult(completedSession);
    setSavedProgress(null); // Clear progress

    dispatch({
      type: 'ADD_TO_HISTORY',
      payload: completedSession
    });
    
    setTimeout(() => {
      setIsSubmitting(false);
    }, 500);
  };

  return {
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
    submitCheck,
    isSubmitting
  };
}
