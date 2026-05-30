const QUOTES = [
  "Ingatlah untuk bernapas perlahan, kamu sudah melakukan yang terbaik hari ini. 🌿",
  "Setiap langkah kecilmu menuju ketenangan sangatlah berharga. ✨",
  "Jangan lupa untuk berterima kasih pada dirimu sendiri hari ini. 💖",
  "Ketenangan batin dimulai ketika kamu memilih untuk tidak membiarkan orang lain mengontrol emosimu. 🌊",
  "Istirahat bukanlah tanda kelemahan, melainkan cara untuk mengisi tenaga kembali. 🔋",
  "Kamu berhak mendapatkan kedamaian dan kebahagiaan di setiap detiknya. 🌈",
  "Tersenyumlah pada cermin, ada jiwa hebat yang sedang berjuang di sana. 😊",
  "Biarkan hari ini mengalir apa adanya, kamu tidak perlu mengontrol segalanya. 🍃",
  "Satu pikiran positif di pagi hari bisa mengubah seluruh harimu menjadi indah. ☀️",
  "Jangan terlalu keras pada dirimu, kamu sedang tumbuh dengan kecepatanmu sendiri. 🌱",
  "Keberanian bukan berarti tidak takut, tapi tetap melangkah meski hati gemetar. 🧸",
  "Hari ini adalah kanvas baru, lukislah dengan warna-warna yang membuatmu tenang. 🎨",
  "Suara hatimu adalah kompas terbaik, dengarkanlah dengan penuh cinta. 🐚",
  "Lepaskan apa yang tidak bisa kamu ubah, dan fokuslah pada apa yang bisa kamu peluk. ☁️",
  "Kebahagiaan bukan tujuan, tapi cara kita menikmati perjalanan ini. 🚗",
  "Kamu adalah rumah bagi ketenanganmu sendiri, kembalilah padanya kapan saja. 🏠",
  "Terkadang, hal paling produktif yang bisa kamu lakukan adalah beristirahat. 🛋️",
  "Dunia ini luas, tapi ruang ternyaman ada di dalam hatimu yang damai. 🌌",
  "Jadilah lembut pada dirimu sendiri, seperti cara alam menyambut musim semi. 🌸",
  "Setiap emosi yang kamu rasakan adalah valid, berikan ruang untuk mereka. 🕯️",
  "Fokuslah pada saat ini, karena di sinilah hidup benar-benar terjadi. 🕰️",
  "Kamu lebih kuat dari yang kamu kira, dan lebih dicintai dari yang kamu bayangkan. ☁️",
  "Malam ini, biarkan bebanmu luruh dan tidurlah dengan hati yang ringan. 🌙",
  "Besok adalah kesempatan baru untuk memulai kembali dengan lebih bijaksana. 🕊️"
];

export const getDailyQuote = () => {
  const hour = new Date().getHours();
  return QUOTES[hour] || QUOTES[0];
};

export const getAllQuotes = () => QUOTES;
