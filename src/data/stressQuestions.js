export const STRESS_QUESTIONS = [
  { 
    id: 'q1_overwhelm', 
    category: 'beban', 
    question: "Seberapa sering kamu merasa tidak mampu mengendalikan hal-hal penting dalam hidupmu minggu ini?" 
  },
  { 
    id: 'q2_sleep', 
    category: 'tidur', 
    question: "Seberapa sering kamu kesulitan tidur karena pikiran yang tidak bisa berhenti?" 
  },
  { 
    id: 'q3_pressure', 
    category: 'tekanan', 
    question: "Seberapa sering masalah yang kamu hadapi terasa terlalu banyak sampai kamu tidak tahu harus mulai dari mana?" 
  },
  { 
    id: 'q4_emotional', 
    category: 'emosional', 
    question: "Seberapa sering kamu merasa gelisah, cemas, atau tegang tanpa alasan yang jelas?" 
  },
  { 
    id: 'q5_fatigue', 
    category: 'kelelahan', 
    question: "Seberapa sering kamu merasa sangat lelah sampai hal-hal kecil pun terasa berat untuk dilakukan?" 
  },
  { 
    id: 'q6_focus', 
    category: 'fokus', 
    question: "Seberapa sering kamu sulit berkonsentrasi pada hal yang perlu kamu selesaikan?" 
  },
  { 
    id: 'q7_loneliness', 
    category: 'kesepian', 
    question: "Seberapa sering kamu merasa sendirian atau tidak ada orang yang benar-benar mengerti perasaanmu?" 
  },
  { 
    id: 'q8_physical', 
    category: 'fisik', 
    question: "Seberapa sering kamu mengalami gejala fisik seperti sakit kepala, leher/bahu tegang, atau mudah sakit karena stres?" 
  },
  { 
    id: 'q9_control', 
    category: 'kendali', 
    question: "Seberapa sering kamu merasa percaya diri bahwa kamu bisa menghadapi masalah yang datang?", 
    reversed: true 
  },
  { 
    id: 'q10_coping', 
    category: 'koping', 
    question: "Seberapa sering kamu berhasil menjaga emosimu tetap stabil saat sesuatu yang menjengkelkan terjadi?", 
    reversed: true 
  }
];

export const ANSWER_SCALE = [
  { value: 0, label: "Tidak pernah", emoji: '😌' },
  { value: 1, label: "Hampir tidak pernah", emoji: '🙂' },
  { value: 2, label: "Kadang-kadang", emoji: '😐' },
  { value: 3, label: "Cukup sering", emoji: '😟' },
  { value: 4, label: "Sangat sering", emoji: '😔' }
];
