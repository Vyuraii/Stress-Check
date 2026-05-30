import React from 'react';
import { motion } from 'framer-motion';
import { Info, BookOpen, Wind, Heart, Zap, Moon, ShieldCheck, HeartHandshake, Sparkles, Smartphone } from 'lucide-react';
import logo from '../assets/logo.png';
import Card from '../components/ui/Card';

export default function TentangPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-20 pb-32">
      {/* SECTION 1 — App Hero Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="relative p-12 rounded-[64px] overflow-hidden bg-gradient-to-br from-mindcare-forestFloor via-white to-mindcare-forestSage/20 border border-mindcare-forestDeep/10 shadow-premium flex flex-col items-center text-center">
          {/* Subtle floating leaf decorations */}
          <motion.div 
            animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 right-20 text-3xl opacity-20 pointer-events-none"
          >
            🌿
          </motion.div>
          <motion.div 
            animate={{ y: [0, 15, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-10 left-20 text-3xl opacity-20 pointer-events-none"
          >
            🍃
          </motion.div>

          <div className="w-32 h-32 mb-8 bg-white rounded-full flex items-center justify-center p-4 shadow-soft border-2 border-mindcare-forestDeep/5">
            <img src={logo} alt="MindCare Logo" className="w-full h-full object-contain" />
          </div>
          
          <h1 className="font-heading text-6xl font-bold text-mindcare-forestDeep mb-4 tracking-tight">MindCare</h1>
          <p className="text-xl font-medium text-mindcare-textSecondary max-w-lg leading-relaxed">
            Teman digitalmu untuk menjaga kesehatan mental setiap hari 🌿
          </p>
          
          <div className="mt-10 px-6 py-2 bg-mindcare-forestDeep/5 border border-mindcare-forestDeep/10 rounded-full">
            <span className="text-xs font-bold text-mindcare-forestDeep tracking-widest uppercase">v1.0 · 2025</span>
          </div>
        </div>
      </motion.div>

      {/* SECTION 2 — Deskripsi Aplikasi */}
      <section className="space-y-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-mindcare-forestDeep text-white rounded-2xl flex items-center justify-center">
            <Info size={24} />
          </div>
          <h2 className="font-heading text-4xl font-bold text-mindcare-textPrimary">Apa itu MindCare? 🧠</h2>
        </div>
        
        <Card className="border-l-8 border-l-mindcare-forestDeep p-10 bg-white shadow-soft">
          <div className="space-y-6">
            <p className="text-xl text-mindcare-textPrimary leading-relaxed font-medium">
              MindCare adalah aplikasi kesehatan mental digital yang dirancang khusus 
              untuk menemanimu dalam perjalanan menjaga keseimbangan pikiran dan perasaan 
              sehari-hari. Dibuat dengan pendekatan yang hangat dan non-klinis, MindCare 
              hadir bukan sebagai aplikasi medis, melainkan sebagai teman digitalmu yang 
              selalu siap mendengar, memahami, dan memberi dukungan kapan pun kamu membutuhkan.
            </p>
            <div className="flex items-center gap-4 pt-6 mt-6 border-t border-mindcare-forestDeep/5">
              <div className="w-10 h-10 bg-mindcare-forestDeep/10 text-mindcare-forestDeep rounded-full flex items-center justify-center">
                <ShieldCheck size={20} />
              </div>
              <p className="text-sm font-bold text-mindcare-textSecondary italic">
                Semua data kamu disimpan sepenuhnya di perangkatmu sendiri. Tidak ada yang dikirim ke server, tidak ada yang dibagikan — hanya kamu dan ruang amanmu. 🔒
              </p>
            </div>
          </div>
        </Card>
      </section>

      {/* SECTION 3 — 6 Masalah Gen-Z */}
      <section className="space-y-12">
        <div className="text-center space-y-2">
          <h2 className="font-heading text-4xl font-bold text-mindcare-textPrimary">Kenapa MindCare ada? 💚</h2>
          <p className="text-lg text-mindcare-textSecondary font-medium">Karena kamu nggak sendirian menghadapi ini.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ProblemCard 
            icon={<BookOpen size={24} />}
            title="Stres Akademik & Pekerjaan 📚"
            problem="Tugas menumpuk, deadline tanpa henti, tekanan nilai dan performa. Stres akademik adalah silent killer produktivitas Gen-Z. 1 dari 3 mahasiswa mengalami stres berat setiap semester."
            solution="Cek Stres harian membantu kamu mengenali kapan tubuh dan pikiranmu sudah terlalu lelah, sebelum terlambat."
          />
          <ProblemCard 
            icon={<Wind size={24} />}
            title="Anxiety & Overthinking 🌀"
            problem="Pikiran yang nggak bisa berhenti, worry tentang masa depan, takut dinilai orang lain. Anxiety adalah teman tak diundang bagi 7 dari 10 Gen-Z di Indonesia."
            solution="Latihan napas dan grounding membantu menenangkan sistem sarafmu dalam hitungan menit, kapan pun anxiety datang."
          />
          <ProblemCard 
            icon={<Heart size={24} />}
            title="Kesepian di Tengah Keramaian 🫂"
            problem="Punya ratusan followers tapi merasa nggak ada yang benar-benar mengerti. Social media menciptakan koneksi semu yang justru memperparah rasa kesepian generasi ini."
            solution="Daily Story memberimu ruang untuk didengar, setidaknya oleh dirimu sendiri, tanpa judgment, tanpa filter."
          />
          <ProblemCard 
            icon={<Zap size={24} />}
            title="Burnout & Kelelahan Emosional 🔋"
            problem="Selalu 'on', selalu produktif, selalu harus terlihat baik-baik saja. Burnout emosional menyerang diam-diam dan menguras energi bahkan untuk hal-hal kecil sekalipun."
            solution="Insight mingguan membantu kamu melihat pola stres dan mengenali tanda-tanda burnout sebelum mencapai titik kritis."
          />
          <ProblemCard 
            icon={<Moon size={24} />}
            title="Susah Tidur & Pola Hidup Tidak Sehat 🌙"
            problem="Doom scrolling hingga subuh, jadwal makan berantakan, kurang gerak — gaya hidup digital yang tidak sehat secara langsung memperburuk kesehatan mental Gen-Z."
            solution="Pertanyaan jurnal harian mencakup kualitas tidur dan kondisi fisik, membantu kamu membangun self-awareness tentang hubungan gaya hidup dan kesehatan mentalmu."
          />
          <ProblemCard 
            icon={<Smartphone size={24} />}
            title="Tekanan Sosial & FOMO 📱"
            problem="Melihat highlight life orang lain di media sosial setiap hari menciptakan perasaan 'nggak cukup baik' yang konstan. FOMO (Fear of Missing Out) membuat Gen-Z sulit menikmati momen yang sedang dijalani dan selalu merasa tertinggal."
            solution="Daily Story membantumu fokus kembali pada perjalananmu sendiri, bukan membandingkan diri dengan orang lain. Karena hidupmu bukan highlight reel, dan itu justru indah."
          />
        </div>
      </section>

      {/* SECTION 4 — Cara Kerja MindCare */}
      <section className="space-y-12">
        <h2 className="font-heading text-4xl font-bold text-center text-mindcare-textPrimary">Bagaimana MindCare Bekerja? ⚙️</h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-4">
          <StepCard 
            num="1" 
            title="Rasakan 🌡️" 
            desc="Mulai dengan Cek Stres atau scan mood wajahmu untuk memahami kondisi emosionalmu hari ini." 
          />
          <div className="hidden md:block w-12 h-px bg-mindcare-forestDeep/20" />
          <StepCard 
            num="2" 
            title="Ekspresikan 📖" 
            desc="Tulis perasaanmu di Daily Story dengan panduan pertanyaan yang disesuaikan dengan moodmu." 
          />
          <div className="hidden md:block w-12 h-px bg-mindcare-forestDeep/20" />
          <StepCard 
            num="3" 
            title="Tumbuh 📈" 
            desc="Lihat pola emosionalmu di Insight mingguan dan rasakan bagaimana self-awareness membantumu berkembang." 
          />
        </div>
      </section>

      {/* SECTION 5 — Catatan Penting */}
      <section className="space-y-12 pt-12 border-t border-mindcare-forestDeep/10">
        <h2 className="font-heading text-4xl font-bold text-center text-mindcare-textPrimary">Catatan untuk Carelings 🌿</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <NoteCard 
            icon={<ShieldCheck size={32} className="text-mindcare-forestDeep" />}
            title="Privasi Total 🔒"
            desc="Semua data tersimpan di perangkatmu. Tidak ada akun, tidak ada server, tidak ada yang tahu kecuali kamu."
            color="bg-[#DFF0D8]" // Green 3
          />
          <NoteCard 
            icon={<HeartHandshake size={32} className="text-mindcare-forestDeep" />}
            title="Bukan Pengganti Profesional ⚕️"
            desc="MindCare adalah alat self-awareness, bukan diagnosis medis. Jika kamu membutuhkan bantuan lebih, hubungi profesional."
            color="bg-[#EBF3E6]" // Green 7
          />
          <NoteCard 
            icon={<Sparkles size={32} className="text-mindcare-forestDeep" />}
            title="Gratis Selamanya 💚"
            desc="MindCare dibuat dengan cinta untuk komunitas. Tidak ada biaya tersembunyi atau premium paywall."
            color="bg-[#F0F5EC]" // Green 1
          />
        </div>
      </section>

      {/* SECTION 6 — Footer */}
      <footer className="text-center pt-20 space-y-6">
        <p className="font-playful text-2xl text-mindcare-textPrimary font-bold italic">"Dibuat dengan 💚 untuk Carelings"</p>
        <p className="text-sm text-mindcare-textSecondary font-bold">MindCare · 2025 · Semua data tersimpan lokal di perangkatmu</p>
        <div className="flex flex-wrap justify-center gap-3">
          {['React 18', 'Gemini AI', 'face-api.js', 'Recharts'].map(tech => (
            <span key={tech} className="px-3 py-1 bg-white border border-mindcare-forestDeep/10 rounded-full text-[10px] font-bold text-mindcare-forestDeep uppercase tracking-wider">
              {tech}
            </span>
          ))}
        </div>
      </footer>
    </div>
  );
}

function ProblemCard({ icon, title, problem, solution, className = "" }) {
  return (
    <Card hoverLift className={`flex flex-col bg-[#C8E3BC] overflow-hidden p-0 rounded-[40px] border border-[rgba(45,80,22,0.12)] shadow-soft ${className}`}>
      <div className="p-8 space-y-4 flex-grow">
        <div className="w-12 h-12 bg-white/40 text-mindcare-forestDeep rounded-2xl flex items-center justify-center">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-[#2D5016]">{title}</h3>
        <p className="text-sm text-[#3D5A2A] font-medium leading-relaxed opacity-80">{problem}</p>
      </div>
      <div className="bg-[#DFF0D8] p-6 border-t border-[rgba(45,80,22,0.12)]">
        <p className="text-sm font-bold text-[#2D5016]">
          <span className="opacity-60">MindCare membantu:</span> {solution}
        </p>
      </div>
    </Card>
  );
}

function StepCard({ num, title, desc }) {
  return (
    <div className="flex flex-col items-center text-center max-w-[240px] space-y-4">
      <div className="w-14 h-14 bg-mindcare-forestDeep text-white rounded-full flex items-center justify-center font-heading text-2xl font-bold shadow-lg">
        {num}
      </div>
      <h4 className="text-xl font-bold text-[#2D5016]">{title}</h4>
      <p className="text-xs text-[#3D5A2A] font-medium leading-relaxed opacity-70">{desc}</p>
    </div>
  );
}

function NoteCard({ icon, title, desc, color }) {
  return (
    <div className={`p-8 rounded-[40px] ${color} border border-[rgba(45,80,22,0.12)] space-y-4 shadow-soft`}>
      <div className="mb-4">{icon}</div>
      <h4 className="text-lg font-bold text-[#2D5016]">{title}</h4>
      <p className="text-sm text-[#3D5A2A] font-medium leading-relaxed opacity-80">{desc}</p>
    </div>
  );
}
