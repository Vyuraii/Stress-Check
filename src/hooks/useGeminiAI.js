import { useState, useRef, useCallback } from 'react';
import { getStressReflection, getJournalReflection } from '../services/geminiService';
import { STRESS_FALLBACKS, JOURNAL_FALLBACKS } from '../data/fallbackResponses';

// Module-level cache to persist across component unmounts during the session
const reflectionCache = new Map();

export default function useGeminiAI() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const abortControllerRef = useRef(null);

  const fetchStressReflection = useCallback(async (answers, score, level) => {
    // Deduplication & Caching key
    const cacheKey = `stress_${score}_${level}`;
    if (reflectionCache.has(cacheKey)) {
      setData(reflectionCache.get(cacheKey));
      setLoading(false);
      setError(null);
      return;
    }

    // Cancel any ongoing request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const result = await getStressReflection(answers, score, level, controller.signal);
      reflectionCache.set(cacheKey, result);
      setData(result);
      setLoading(false);
    } catch (err) {
      if (err.name === 'AbortError') return; // Ignore aborted requests
      
      console.warn("Gemini API Error, using fallback:", err.message);
      setError(err.message);
      const fallback = STRESS_FALLBACKS[level] || STRESS_FALLBACKS.moderate;
      setData(fallback);
      setLoading(false);
    }
  }, []);

  const fetchJournalReflection = useCallback(async (mood, journalEntries) => {
    // Generate a simple cache key based on mood and length of text
    const entriesText = Object.values(journalEntries).filter(Boolean).join('');
    const cacheKey = `journal_${mood}_${entriesText.length}`;
    
    if (reflectionCache.has(cacheKey)) {
      setData(reflectionCache.get(cacheKey));
      setLoading(false);
      setError(null);
      return;
    }

    // Cancel any ongoing request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const result = await getJournalReflection(mood, journalEntries, controller.signal);
      reflectionCache.set(cacheKey, result);
      setData(result);
      setLoading(false);
    } catch (err) {
      if (err.name === 'AbortError') return; // Ignore aborted requests
      
      console.warn("Gemini API Error, using fallback:", err.message);
      setError(err.message);
      const fallback = JOURNAL_FALLBACKS[mood] || JOURNAL_FALLBACKS.neutral;
      setData(fallback);
      setLoading(false);
    }
  }, []);

  return {
    data,
    loading,
    error,
    fetchStressReflection,
    fetchJournalReflection
  };
}
