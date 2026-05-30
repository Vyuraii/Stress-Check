import { useMemo, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import {
  getLastNDates,
  shortDayLabel,
  getAverageStress,
  getMostFrequentMood,
  getStreak,
  getMoodDistribution,
  generateMotivationalInsight
} from '../utils/helpers';

export default function useInsightsData() {
  const { history } = useContext(AppContext);
  const sessions = Array.isArray(history) ? history : [];

  // Last 7 days date range
  const last7Dates = useMemo(() => getLastNDates(7), []);

  // Only sessions from the last 7 days
  const recentSessions = useMemo(() => {
    const dateSet = new Set(last7Dates);
    return sessions.filter(s => dateSet.has(s.date));
  }, [sessions, last7Dates]);

  // Stress trend data: one point per day, null if no session
  const stressTrend = useMemo(() =>
    last7Dates.map(date => {
      const session = recentSessions.find(s => s.date === date && typeof s.stressScore === 'number');
      return {
        date,
        label: shortDayLabel(date),
        score: session ? session.stressScore : null
      };
    }),
    [recentSessions, last7Dates]
  );

  // Mood distribution over the last 7 days
  const moodDistribution = useMemo(() => getMoodDistribution(recentSessions), [recentSessions]);

  // Summary stats
  const avgStress = useMemo(() => getAverageStress(recentSessions), [recentSessions]);
  const topMood = useMemo(() => getMostFrequentMood(recentSessions), [recentSessions]);
  const streak = useMemo(() => getStreak(sessions), [sessions]);
  const daysLogged = useMemo(() => new Set(recentSessions.map(s => s.date)).size, [recentSessions]);

  // Motivational insight
  const motivationalInsight = useMemo(
    () => generateMotivationalInsight(sessions, streak, avgStress),
    [sessions, streak, avgStress]
  );

  // History sorted newest first (all time)
  const sortedHistory = useMemo(() =>
    [...sessions].sort((a, b) => new Date(b.completedAt || b.date) - new Date(a.completedAt || a.date)),
    [sessions]
  );

  const isEmpty = sessions.length === 0;

  return {
    stressTrend,
    moodDistribution,
    avgStress,
    topMood,
    streak,
    daysLogged,
    motivationalInsight,
    sortedHistory,
    isEmpty
  };
}
