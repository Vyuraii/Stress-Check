const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

function getApiKey() {
  const key = import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.VITE_GEMINI_KEY;
  if (!key) {
    throw new Error('API_KEY_MISSING');
  }
  return key;
}

async function callGemini(prompt, signal) {
  const key = getApiKey();
  const url = `${API_URL}?key=${key}`;

  const body = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 500,
      responseMimeType: "application/json"
    }
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body),
      signal
    });

    if (!response.ok) {
      throw new Error('API_ERROR');
    }

    const data = await response.json();
    
    if (!data.candidates || data.candidates.length === 0) {
      throw new Error('PARSE_ERROR');
    }

    const textOutput = data.candidates[0].content.parts[0].text;
    
    try {
      // The API may wrap JSON in Markdown blocks, so we strip them if present
      const cleanJsonStr = textOutput.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleanJsonStr);
    } catch (e) {
      throw new Error('PARSE_ERROR');
    }
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error;
    }
    if (error.message === 'API_ERROR' || error.message === 'PARSE_ERROR' || error.message === 'API_KEY_MISSING') {
      throw error;
    }
    throw new Error('NETWORK_ERROR');
  }
}

export async function getStressReflection(answers, score, level, signal) {
  // Extract key patterns from answers by filtering scores >= 3
  const highStressAnswers = Object.entries(answers)
    .filter(([_, val]) => val >= 3)
    .map(([key, _]) => key.split('_')[1] || key)
    .join(', ');
  
  const patternText = highStressAnswers ? `Area dengan tingkat stres tinggi: ${highStressAnswers}.` : "Tingkat stres umum sedang hingga rendah.";

  const prompt = `Kamu adalah MindCare, pendamping kesehatan mental digital yang hangat dan penuh empati. 
Pengguna baru saja menyelesaikan cek stres dan mendapat skor ${score}/40 yang menunjukkan tingkat stres ${level}.
Jawaban mereka menunjukkan: ${patternText}
Tulis wawasan (insight) pribadi sebanyak 3 kalimat dalam sudut pandang orang kedua (kamu), dengan nada yang hangat dan tidak klinis dalam BAHASA INDONESIA yang natural.
Kemudian berikan tepat 3 tindakan lembut spesifik yang dapat mereka lakukan HARI INI.
Format responmu hanya sebagai JSON yang valid:
{
  "insight": "...",
  "suggestions": ["...", "...", "..."]
}
Hanya berikan JSON, tanpa markdown, tanpa teks tambahan.`;

  return await callGemini(prompt, signal);
}

export async function getJournalReflection(mood, journalEntries, signal) {
  const entriesText = Object.values(journalEntries).filter(Boolean).join('. ');

  const prompt = `Kamu adalah MindCare, pendamping kesehatan mental digital yang hangat dan penuh empati.
Pengguna sedang merasa ${mood} hari ini.
Mereka menulis di jurnal mereka: ${entriesText}
Tulis refleksi yang penuh empati sebanyak 2-3 kalimat yang mengakui apa yang telah mereka bagikan dalam BAHASA INDONESIA yang natural.
Kemudian berikan satu saran lembut atau afirmasi.
Format sebagai JSON yang valid:
{
  "reflection": "...",
  "affirmation": "..."
}
Hanya berikan JSON, tanpa markdown, tanpa teks tambahan.`;

  return await callGemini(prompt, signal);
}

