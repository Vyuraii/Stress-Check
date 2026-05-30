export function getGreeting() {
  const hour = new Date().getHours();
  
  if (hour >= 5 && hour < 12) {
    return "Selamat pagi, Jiwa Baik ☀️";
  } else if (hour >= 12 && hour < 17) {
    return "Selamat siang, Manis 🌤️";
  } else if (hour >= 17 && hour < 21) {
    return "Selamat sore, Cahaya 🌅";
  } else {
    return "Selamat malam, Tenang 🌙";
  }
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  }).format(date);
}

import { STRESS_QUESTIONS } from '../data/stressQuestions';

export function calculateStressScore(answers) {
  let score = 0;
  const safeAnswers = answers || {};
  
  STRESS_QUESTIONS.forEach(q => {
    const val = safeAnswers[q.id];
    if (typeof val === 'number' && !isNaN(val)) {
      score += q.reversed ? (4 - val) : val;
    }
  });

  // Ensure score is a valid number, fallback to 0
  score = isNaN(score) ? 0 : score;

  let level = 'low';
  if (score >= 14 && score <= 26) {
    level = 'moderate';
  } else if (score >= 27) {
    level = 'high';
  }

  return { score, level };
}

// ─── Insights Utilities ────────────────────────────────────────────────────

/** Returns an array of date strings for the last N days (oldest → newest) */
export function getLastNDates(n = 7) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (n - 1 - i));
    return d.toISOString().split('T')[0];
  });
}

/** Short day label e.g. "Sen", "Sel" */
export function shortDayLabel(dateStr) {
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('id-ID', { weekday: 'short' });
}

/** Average stress score from sessions that have stressScore */
export function getAverageStress(sessions) {
  const valid = sessions.filter(s => typeof s.stressScore === 'number' && !isNaN(s.stressScore));
  if (valid.length === 0) return null;
  return Math.round(valid.reduce((sum, s) => sum + s.stressScore, 0) / valid.length);
}

/** Most frequent mood from sessions that have a mood property */
export function getMostFrequentMood(sessions) {
  const counts = {};
  sessions.forEach(s => {
    if (s.mood) counts[s.mood] = (counts[s.mood] || 0) + 1;
  });
  if (Object.keys(counts).length === 0) return null;
  return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
}

/** Current consecutive day streak where a session exists */
export function getStreak(sessions) {
  if (!sessions || sessions.length === 0) return 0;
  const dates = new Set(sessions.map(s => s.date));
  let streak = 0;
  const today = new Date();
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    if (dates.has(dateStr)) streak++;
    else break;
  }
  return streak;
}

/** Calculates mood frequency counts from session list */
export function getMoodDistribution(sessions) {
  const moods = { happy: 0, sad: 0, angry: 0, neutral: 0 };
  sessions.forEach(s => {
    if (s.mood && moods[s.mood] !== undefined) moods[s.mood]++;
  });
  return moods;
}

/** Generates a contextual motivational insight string */
export function generateMotivationalInsight(sessions, streak, avgStress) {
  if (!sessions || sessions.length === 0) return null;
  if (streak >= 7) return "Kamu telah mencatat setiap hari minggu ini — konsistensi yang luar biasa! 🌟";
  if (streak >= 3) return `Kamu telah konsisten selama ${streak} hari berturut-turut — pertahankan! 💚`;

  const recentScores = sessions
    .filter(s => typeof s.stressScore === 'number')
    .slice(0, 7)
    .map(s => s.stressScore);

  if (recentScores.length >= 2) {
    const half = Math.floor(recentScores.length / 2);
    const recent = recentScores.slice(0, half).reduce((a, b) => a + b, 0) / half;
    const earlier = recentScores.slice(half).reduce((a, b) => a + b, 0) / (recentScores.length - half);
    if (recent < earlier - 2) return "Tingkat stresmu membaik akhir-akhir ini 💚";
    if (recent > earlier + 2) return "Ini masa yang sulit — berikan perhatian ekstra pada dirimu sendiri 🤍";
  }

  if (avgStress !== null && avgStress <= 13) return "Kamu mengelola stres dengan sangat baik minggu ini 🌸";
  if (avgStress !== null && avgStress >= 27) return "Kamu sedang melewati banyak hal. Ingatlah untuk beristirahat dan bernapas 💜";
  return "Setiap kali kamu masuk, kamu memilih untuk peduli pada dirimu sendiri 💙";
}

