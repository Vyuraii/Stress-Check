export const QUOTES = [
  "Kamu tidak harus selalu positif. Tidak apa-apa untuk merasa sedih, marah, kesal, frustrasi, takut, atau cemas.",
  "Hampir semuanya akan bekerja kembali jika kamu mencabut kabelnya selama beberapa menit, termasuk dirimu sendiri.",
  "Pikiranmu akan menjawab sebagian besar pertanyaan jika kamu belajar untuk rileks dan menunggu jawabannya.",
  "Perawatan diri adalah bagaimana kamu mengambil kembali kekuatanmu.",
  "Terkadang hal paling produktif yang bisa kamu lakukan adalah beristirahat.",
  "Kamu boleh menjadi sebuah mahakarya sekaligus karya yang masih dalam proses pengerjaan.",
  "Perasaan datang dan pergi seperti awan di langit yang berangin. Napas sadar adalah jangkarku.",
  "Istirahat dan perawatan diri itu sangat penting. Saat kamu meluangkan waktu untuk memulihkan semangat, itu memungkinkanmu untuk memberi dari kelimpahan.",
  "Bukan gunung yang kita taklukkan, melainkan diri kita sendiri.",
  "Penyembuhan butuh waktu, dan meminta bantuan adalah langkah yang berani."
];

export function getDailyQuote() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = (now - start) + ((start.getTimezoneOffset() - now.getTimezoneOffset()) * 60 * 1000);
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  
  const index = dayOfYear % QUOTES.length;
  return QUOTES[index];
}
