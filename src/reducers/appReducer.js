export const initialState = {
  todaySession: null,
  history: [],
};

export default function appReducer(state, action) {
  switch (action.type) {
    case 'SET_TODAY_SESSION':
      return {
        ...state,
        todaySession: action.payload,
      };
    case 'ADD_TO_HISTORY': {
      const existingIndex = state.history.findIndex(s => s.date === action.payload.date);
      let newHistory;
      let newTodaySession;

      if (existingIndex !== -1) {
        // Merge with existing session
        newHistory = [...state.history];
        newHistory[existingIndex] = { ...newHistory[existingIndex], ...action.payload };
        newTodaySession = newHistory[existingIndex];
      } else {
        // Add new session
        newHistory = [action.payload, ...state.history];
        newTodaySession = action.payload;
      }

      return {
        ...state,
        history: newHistory,
        todaySession: newTodaySession,
      };
    }
    case 'LOAD_FROM_STORAGE':
      return {
        ...state,
        ...action.payload,
      };
    case 'CLEAR_ALL_DATA':
      return initialState;
    default:
      return state;
  }
}
