import { useState, useEffect, useRef } from 'react';
import useLocalStorage from './useLocalStorage';

export default function useJournalDraft(mood) {
  const [savedDraft, setSavedDraft] = useLocalStorage('mindcare_journal_draft', null);
  const [entries, setEntries] = useState({});
  const [lastSaved, setLastSaved] = useState(null);

  // Initialize from draft if it exists and matches the current mood
  useEffect(() => {
    if (savedDraft && savedDraft.mood === mood && savedDraft.entries) {
      setEntries(savedDraft.entries);
    }
  }, [mood]); // Only run on mount or mood change

  const entriesRef = useRef(entries);
  useEffect(() => {
    entriesRef.current = entries;
  }, [entries]);

  // Auto-save every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const currentEntries = entriesRef.current;
      // Only save if there's actually some text
      const hasContent = Object.values(currentEntries).some(val => val.trim().length > 0);
      
      if (hasContent) {
        setSavedDraft({
          mood,
          entries: currentEntries,
          timestamp: new Date().toISOString()
        });
        setLastSaved(new Date());
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [mood, setSavedDraft]);

  const updateEntry = (index, text) => {
    setEntries(prev => ({ ...prev, [index]: text }));
  };

  const clearDraft = () => {
    setSavedDraft(null);
    setEntries({});
  };

  return {
    entries,
    updateEntry,
    clearDraft,
    lastSaved
  };
}
