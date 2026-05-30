import React, { createContext, useReducer, useEffect, useRef, useCallback } from 'react';
import PropTypes from 'prop-types';
import appReducer, { initialState } from '../reducers/appReducer';
import useLocalStorage from '../hooks/useLocalStorage';

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const [storedSessions, setStoredSessions] = useLocalStorage('mindcare_sessions', []);
  const [openTool, setOpenTool] = React.useState(null);
  const isInitialized = useRef(false);

  // Memoized dispatch to prevent unnecessary re-renders in children
  const stableDispatch = useCallback((action) => {
    dispatch(action);
  }, []);

  // On mount, load history from local storage once
  useEffect(() => {
    if (isInitialized.current) return;

    try {
      const rawSessions = Array.isArray(storedSessions) ? storedSessions : [];
      const validSessions = rawSessions.filter(s =>
        s && typeof s === 'object' && typeof s.date === 'string'
      );

      const today = new Date().toISOString().split('T')[0];
      const todaySession = validSessions.find(s => s.date === today) || null;

      dispatch({
        type: 'LOAD_FROM_STORAGE',
        payload: {
          history: validSessions,
          todaySession
        }
      });
      
      isInitialized.current = true;
    } catch (err) {
      console.warn('MindCare: Error loading sessions from storage:', err);
    }
  }, [storedSessions]);

  // Sync history changes to local storage atomically
  useEffect(() => {
    if (!isInitialized.current) return;
    
    // Only sync if there's a real change to avoid flickering
    if (JSON.stringify(state.history) !== JSON.stringify(storedSessions)) {
      setStoredSessions(state.history);
    }
  }, [state.history, storedSessions, setStoredSessions]);

  return (
    <AppContext.Provider value={{ 
      ...state, 
      dispatch: stableDispatch, 
      openTool, 
      setOpenTool 
    }}>
      {children}
    </AppContext.Provider>
  );
}

AppProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
