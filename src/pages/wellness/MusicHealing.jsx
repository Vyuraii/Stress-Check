import React, { useState, useContext, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Sparkles, Wind, Moon, Sun, Clock,
  ChevronRight, RefreshCw, Home as HomeIcon, AlertCircle,
  CloudRain, Flame, Waves, Coffee, Book, Volume2, VolumeX,
  Plane, Train, Snowflake, Mountain, Zap, Play, Pause
} from 'lucide-react';
import { AppContext } from '../../context/AppContext';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import WellnessCharacter from '../../components/wellness/illustrations/WellnessCharacter';

const ATMOSPHERES = [
  { 
    id: 'rain-forest', 
    title: 'Hujan & Forest', 
    icon: <CloudRain />, 
    color: '#D4EAC8', 
    textColor: '#2D5016', 
    desc: 'Suara hujan di tengah hutan yang rimbun.',
    soundUrl: '/audio/rain-forest.mp3',
    visual: 'rain'
  },
  { 
    id: 'campfire', 
    title: 'Api Unggun Malam', 
    icon: <Flame />, 
    color: '#FFE8D6', 
    textColor: '#8A4A1C', 
    desc: 'Retakan kayu terbakar di bawah bintang.',
    soundUrl: '/audio/campfire.mp3',
    visual: 'fire'
  },
  { 
    id: 'beach', 
    title: 'Pantai Senja', 
    icon: <Waves />, 
    color: '#D0E6F2', 
    textColor: '#1A4D66', 
    desc: 'Deburan ombak lembut di kala matahari terbenam.',
    soundUrl: '/audio/ocean-waves.mp3',
    visual: 'ocean'
  },
  { 
    id: 'cafe', 
    title: 'Cafe Cozy', 
    icon: <Coffee />, 
    color: '#F5E6D3', 
    textColor: '#5D4037', 
    desc: 'Suasana kafe yang tenang dengan hujan di luar.',
    soundUrl: '/audio/cozy-cafe.mp3',
    visual: 'warm'
  },
  { 
    id: 'library', 
    title: 'Perpustakaan Hening', 
    icon: <Book />, 
    color: '#E8E4D9', 
    textColor: '#46423C', 
    desc: 'Keheningan yang damai di antara rak buku.',
    soundUrl: '/audio/library.mp3',
    visual: 'warm'
  },
  { 
    id: 'night', 
    title: 'Malam Tenang', 
    icon: <Moon />, 
    color: '#E0E7FF', 
    textColor: '#3730A3', 
    desc: 'Suara jangkrik dan angin malam yang lembut.',
    soundUrl: '/audio/night.mp3',
    visual: 'night'
  },
  { 
    id: 'meditation', 
    title: 'Meditasi Lembut', 
    icon: <Sparkles />, 
    color: '#F5F3FF', 
    textColor: '#5B21B6', 
    desc: 'Pad meditasi yang menenangkan jiwa.',
    soundUrl: '/audio/meditation.mp3',
    visual: 'magic'
  },
  { 
    id: 'sakura', 
    title: 'Taman Sakura', 
    icon: <Sun />, 
    color: '#FFE4E6', 
    textColor: '#9F1239', 
    desc: 'Angin musim semi di taman bunga sakura.',
    soundUrl: '/audio/sakura.mp3',
    visual: 'sakura'
  },
  { 
    id: 'train', 
    title: 'Perjalanan Kereta', 
    icon: <Train />, 
    color: '#F1F5F9', 
    textColor: '#334155', 
    desc: 'Irama roda kereta di atas rel yang menenangkan.',
    soundUrl: '/audio/train.mp3',
    visual: 'train'
  },
  { 
    id: 'winter', 
    title: 'Salju & Fireplace', 
    icon: <Snowflake />, 
    color: '#F0F9FF', 
    textColor: '#0369A1', 
    desc: 'Kehangatan perapian di tengah badai salju.',
    soundUrl: '/audio/winter.mp3',
    visual: 'snow'
  },
  { 
    id: 'mountain', 
    title: 'Alam Pegunungan', 
    icon: <Mountain />, 
    color: '#ECFDF5', 
    textColor: '#065F46', 
    desc: 'Angin pegunungan dan aliran sungai kecil.',
    soundUrl: '/audio/mountain.mp3',
    visual: 'mist'
  },
  { 
    id: 'sleep', 
    title: 'Deep Sleep', 
    icon: <Zap />, 
    color: '#F8FAFC', 
    textColor: '#475569', 
    desc: 'Frekuensi delta untuk tidur yang sangat nyenyak.',
    soundUrl: '/audio/sleep.mp3',
    visual: 'sleep'
  }
];

const SESSION_DURATION = 300; // 5 minutes

export default function MusicHealing() {
  const navigate = useNavigate();
  const { todaySession } = useContext(AppContext);
  
  // Audio State
  const [activeAtmosphere, setActiveAtmosphere] = useState(ATMOSPHERES[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef(null);
  const playPromiseRef = useRef(null);
  const fadeIntervalRef = useRef(null);
  
  // Session State
  const [timeLeft, setTimeLeft] = useState(SESSION_DURATION);
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [continuations, setContinuations] = useState(0);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  
  const timerRef = useRef(null);

  // Initialize and Maintain Audio Instance
  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    audio.onerror = () => {
      console.warn("Local audio load failed, might be missing file:", audio.src);
      setAudioError(true);
    };

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
    };
  }, []);

  // Sync Volume
  useEffect(() => {
    if (audioRef.current && !fadeIntervalRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const stopAudioSafely = async () => {
    if (!audioRef.current) return;
    if (playPromiseRef.current) {
      try { await playPromiseRef.current; } catch (e) {}
    }
    audioRef.current.pause();
  };

  const startAudioSafely = (url) => {
    if (!audioRef.current) return;
    
    // Clear any existing fades
    if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
    
    const audio = audioRef.current;
    
    // If source changed, stop and load new
    if (audio.src !== window.location.origin + url && !audio.src.endsWith(url)) {
      audio.pause();
      audio.src = url;
      audio.load();
    }

    // Fade in logic
    audio.volume = 0;
    playPromiseRef.current = audio.play();
    playPromiseRef.current.then(() => {
      setAudioError(false);
      let v = 0;
      fadeIntervalRef.current = setInterval(() => {
        if (v < volume) {
          v = Math.min(volume, v + 0.05);
          audio.volume = v;
        } else {
          clearInterval(fadeIntervalRef.current);
          fadeIntervalRef.current = null;
        }
      }, 50);
    }).catch(e => {
      console.warn("Playback blocked or interrupted:", e);
      setIsPlaying(false);
      setIsSessionActive(false);
    });
  };

  // Handle Play/Pause and Atmosphere Switching
  useEffect(() => {
    const shouldBePlaying = isPlaying || isSessionActive;

    if (shouldBePlaying) {
      startAudioSafely(activeAtmosphere.soundUrl);
    } else {
      // Fade out and pause
      if (audioRef.current) {
        const audio = audioRef.current;
        if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
        
        let v = audio.volume;
        fadeIntervalRef.current = setInterval(() => {
          if (v > 0.05) {
            v -= 0.05;
            audio.volume = v;
          } else {
            clearInterval(fadeIntervalRef.current);
            fadeIntervalRef.current = null;
            stopAudioSafely();
          }
        }, 30);
      }
    }
  }, [isPlaying, isSessionActive, activeAtmosphere]);

  // Timer Logic
  useEffect(() => {
    if (isSessionActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleSessionEnd();
    }
    return () => clearInterval(timerRef.current);
  }, [isSessionActive, timeLeft]);

  const handleStartSession = () => {
    setIsSessionActive(true);
    setIsPlaying(true);
    setTimeLeft(SESSION_DURATION);
    setShowCompletionModal(false);
  };

  const handleSessionEnd = () => {
    setIsSessionActive(false);
    setIsPlaying(false);
    clearInterval(timerRef.current);
    setShowCompletionModal(true);
  };

  const handleContinue = () => {
    if (continuations < 3) {
      setContinuations(prev => prev + 1);
      setIsSessionActive(true);
      setIsPlaying(true);
      setTimeLeft(SESSION_DURATION);
      setShowCompletionModal(false);
    } else {
      navigate('/');
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((SESSION_DURATION - timeLeft) / SESSION_DURATION) * 100;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 h-full flex flex-col gap-8 relative z-10">
      {/* Background Atmosphere Visualizer */}
      <AnimatePresence>
        <motion.div 
          key={activeAtmosphere.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
        >
          {activeAtmosphere.visual === 'rain' && <RainEffect />}
          {activeAtmosphere.visual === 'fire' && <FireEffect />}
          {activeAtmosphere.visual === 'snow' && <SnowEffect />}
          {activeAtmosphere.visual === 'sakura' && <SakuraEffect />}
          <div 
            className="absolute inset-0 opacity-20" 
            style={{ 
              background: `radial-gradient(circle at center, ${activeAtmosphere.color} 0%, transparent 70%)` 
            }} 
          />
        </motion.div>
      </AnimatePresence>

      <header className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)} 
            className="p-3 hover:bg-white/20 rounded-full transition-colors text-mindcare-forestDeep"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-[#2D5016]">Ambient Therapy 🌿</h1>
            <p className="text-[#3D5A2A] font-medium opacity-70">Sembuhkan dirimu dengan suara alam yang murni.</p>
          </div>
        </div>

        {isSessionActive && (
          <div className="flex items-center gap-4 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full border border-mindcare-forestMoss/10 shadow-sm">
            <div className="flex items-center gap-2 text-mindcare-forestMoss">
              <Clock size={18} className="animate-pulse" />
              <span className="font-mono font-bold text-lg">{formatTime(timeLeft)}</span>
            </div>
            <div className="h-4 w-[1px] bg-mindcare-forestMoss/20" />
            <div className="text-[10px] font-bold text-mindcare-forestMoss uppercase tracking-widest">
              Sesi {continuations + 1} / 4
            </div>
          </div>
        )}
      </header>

      {audioError && (
        <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-2xl flex items-center gap-3 relative z-20">
          <AlertCircle size={20} />
          <p className="text-sm font-medium">Gagal memuat suara lokal. Pastikan aset audio tersedia di folder public/audio/.</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-grow relative z-10 overflow-hidden">
        {/* Left: 12 Atmospheres Grid */}
        <div className="lg:col-span-7 flex flex-col gap-6 overflow-y-auto pr-2 scrollbar-hide">
          <h3 className="font-heading font-bold text-[#2D5016] text-xl">Pilih Suasana Terapi</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {ATMOSPHERES.map((atm) => (
              <motion.button
                key={atm.id}
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setActiveAtmosphere(atm);
                  if (!isPlaying && !isSessionActive) setIsPlaying(true);
                }}
                className={`p-6 rounded-[32px] border-2 transition-all flex flex-col items-center gap-4 text-center relative overflow-hidden ${
                  activeAtmosphere.id === atm.id 
                    ? 'border-mindcare-forestMoss bg-white shadow-xl scale-105' 
                    : 'border-transparent bg-white/60 hover:bg-white/80'
                }`}
              >
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner"
                  style={{ backgroundColor: atm.color, color: atm.textColor }}
                >
                  {React.cloneElement(atm.icon, { size: 28 })}
                </div>
                <div>
                  <h4 className="font-bold text-[#2D5016] text-sm tracking-tight">{atm.title}</h4>
                  <p className="text-[10px] text-[#3D5A2A] mt-1 opacity-60 leading-tight line-clamp-1">{atm.desc}</p>
                </div>
                {activeAtmosphere.id === atm.id && (
                  <motion.div 
                    layoutId="active-atm"
                    className="absolute inset-0 bg-mindcare-forestMoss/5 pointer-events-none"
                  />
                )}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Right: Focused Therapy Session UI */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <motion.div
            key={activeAtmosphere.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/80 backdrop-blur-md rounded-[48px] p-8 shadow-2xl border border-white flex flex-col items-center text-center flex-grow"
          >
            <div className="w-full flex justify-between items-center mb-8">
              <Badge label="Terapi Aktif" className="bg-[#E8F2E3] text-[#2D5016]" />
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-mindcare-forestMoss shadow-sm hover:scale-110 transition-all"
              >
                {isPlaying || isSessionActive ? <Volume2 size={20} /> : <VolumeX size={20} />}
              </button>
            </div>

            <div className="relative mb-10">
              <div 
                className="w-48 h-48 md:w-56 md:h-56 rounded-full flex items-center justify-center relative shadow-2xl overflow-hidden"
                style={{ backgroundColor: activeAtmosphere.color }}
              >
                <motion.div 
                  animate={isPlaying || isSessionActive ? { 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  } : {}}
                  transition={{ duration: 6, repeat: Infinity }}
                  className="text-mindcare-forestDeep opacity-80"
                >
                  {React.cloneElement(activeAtmosphere.icon, { size: 80 })}
                </motion.div>
                
                {/* Immersive Pulse Rings */}
                {(isPlaying || isSessionActive) && [...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 1, opacity: 0.5 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.6 }}
                    className="absolute inset-0 rounded-full border-2 border-mindcare-forestMoss/20"
                  />
                ))}
              </div>
            </div>

            <h2 className="text-3xl font-heading font-bold text-[#2D5016] mb-2">{activeAtmosphere.title}</h2>
            <p className="text-[#3D5A2A] font-medium text-lg mb-8 opacity-80 max-w-xs">{activeAtmosphere.desc}</p>

            {isSessionActive && (
              <div className="w-full mb-10">
                <div className="flex justify-between text-[10px] font-bold text-mindcare-forestMoss/40 uppercase tracking-widest mb-3">
                  <span>Progres Terapi</span>
                  <span>{formatTime(timeLeft)} tersisa</span>
                </div>
                <div className="h-3 w-full bg-mindcare-forestMoss/10 rounded-full overflow-hidden p-0.5">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className="h-full bg-mindcare-forestDeep rounded-full shadow-lg"
                  />
                </div>
              </div>
            )}

            <div className="mt-auto w-full flex flex-col gap-4">
              {!isSessionActive ? (
                <button 
                  onClick={handleStartSession}
                  className="w-full py-5 bg-mindcare-forestDeep text-white rounded-[32px] font-bold text-xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
                >
                  <Sparkles size={24} /> Mulai Terapi Suara
                </button>
              ) : (
                <button 
                  onClick={handleSessionEnd}
                  className="w-full py-5 bg-white border-2 border-mindcare-rose/20 text-mindcare-rose rounded-[32px] font-bold text-xl hover:bg-mindcare-rose hover:text-white transition-all flex items-center justify-center gap-3"
                >
                  <Pause size={24} /> Akhiri Sesi
                </button>
              )}
              
              <div className="flex items-center gap-4 px-4 mt-2">
                <VolumeX size={16} className="text-mindcare-forestMoss/40" />
                <input 
                  type="range" 
                  min="0" 
                  max="1" 
                  step="0.01" 
                  value={volume}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    setVolume(v);
                  }}
                  className="flex-grow accent-mindcare-forestMoss h-1 bg-mindcare-forestMoss/10 rounded-full cursor-pointer"
                />
                <Volume2 size={16} className="text-mindcare-forestMoss/40" />
              </div>
            </div>
          </motion.div>

          <Card className="bg-[#DFF0D8]/40 backdrop-blur-sm p-6 rounded-[32px] border border-white shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <AlertCircle className="text-mindcare-forestMoss" size={20} />
              <p className="font-bold text-[#2D5016] text-sm tracking-wide">Panduan Imersif</p>
            </div>
            <p className="text-xs text-[#3D5A2A] font-medium leading-relaxed italic opacity-80">
              "Tutup matamu, tarik napas dalam, dan biarkan frekuensi suara ini menyeimbangkan energi di dalam tubuhmu."
            </p>
          </Card>
        </div>
      </div>

      <AnimatePresence>
        {showCompletionModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-mindcare-forestDeep/40 backdrop-blur-md"
              onClick={() => setShowCompletionModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white rounded-[48px] p-10 max-w-lg w-full shadow-2xl text-center border-4 border-mindcare-forestSage/30"
            >
              <div className="flex justify-center mb-8">
                <div className="w-40 h-40 relative">
                  <WellnessCharacter type="meditation" />
                  <motion.div 
                    animate={{ y: [-5, 5, -5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -top-4 -right-4 bg-white p-3 rounded-2xl shadow-lg border border-mindcare-forestMoss/10"
                  >
                    <Volume2 className="text-mindcare-forestMoss" />
                  </motion.div>
                </div>
              </div>

              <h2 className="text-3xl font-heading font-bold text-[#2D5016] mb-4">Sesi Selesai 🌿</h2>
              <p className="text-lg text-[#3D5A2A] font-medium mb-8 leading-relaxed">
                Terapi suara "{activeAtmosphere.title}" telah berjalan selama 5 menit. Bagaimana perasaanmu sekarang?
                {continuations < 3 ? (
                  <span className="block mt-4 text-mindcare-forestMoss">Apakah kamu ingin melanjutkan keheningan ini?</span>
                ) : (
                  <span className="block mt-4 text-mindcare-rose">Tubuhmu sudah sangat rileks. Mari kembali ke dunia nyata perlahan.</span>
                )}
              </p>

              <div className="flex flex-col gap-4">
                {continuations < 3 ? (
                  <>
                    <button
                      onClick={handleContinue}
                      className="w-full py-5 bg-mindcare-forestDeep text-white rounded-[32px] font-bold text-lg shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
                    >
                      <RefreshCw size={20} /> Lanjutkan Terapi
                    </button>
                    <button
                      onClick={() => navigate('/')}
                      className="w-full py-5 bg-[#F0F5EC] text-mindcare-forestDeep rounded-[32px] font-bold text-lg hover:bg-white border-2 border-transparent hover:border-mindcare-forestDeep/10 transition-all flex items-center justify-center gap-3"
                    >
                      <HomeIcon size={20} /> Kembali ke Beranda
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => navigate('/')}
                    className="w-full py-5 bg-mindcare-forestDeep text-white rounded-[32px] font-bold text-lg shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
                  >
                    <HomeIcon size={20} /> Selesai & Kembali
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function RainEffect() {
  return (
    <div className="absolute inset-0 bg-blue-900/5">
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -20, x: Math.random() * 100 + 'vw', opacity: 0 }}
          animate={{ y: '110vh', opacity: [0, 0.5, 0] }}
          transition={{ duration: 1 + Math.random(), repeat: Infinity, delay: Math.random() * 2 }}
          className="absolute w-[1px] h-4 bg-white/40"
        />
      ))}
    </div>
  );
}

function FireEffect() {
  return (
    <div className="absolute inset-0 bg-orange-900/5">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: '110vh', x: Math.random() * 100 + 'vw', scale: 0 }}
          animate={{ y: -20, scale: [0, 1.5, 0], opacity: [0, 0.6, 0] }}
          transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 5 }}
          className="absolute w-2 h-2 bg-orange-500/30 rounded-full blur-sm"
        />
      ))}
    </div>
  );
}

function SnowEffect() {
  return (
    <div className="absolute inset-0 bg-slate-100/5">
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -20, x: Math.random() * 100 + 'vw', opacity: 0 }}
          animate={{ y: '110vh', x: `calc(${Math.random() * 100}vw + ${Math.sin(i) * 50}px)`, opacity: [0, 0.8, 0] }}
          transition={{ duration: 5 + Math.random() * 5, repeat: Infinity, delay: Math.random() * 5 }}
          className="absolute w-2 h-2 bg-white rounded-full blur-[1px]"
        />
      ))}
    </div>
  );
}

function SakuraEffect() {
  return (
    <div className="absolute inset-0 bg-pink-100/5">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -20, x: Math.random() * 100 + 'vw', rotate: 0 }}
          animate={{ 
            y: '110vh', 
            x: `calc(${Math.random() * 100}vw + ${Math.cos(i) * 100}px)`, 
            rotate: 360,
            opacity: [0, 0.6, 0] 
          }}
          transition={{ duration: 8 + Math.random() * 8, repeat: Infinity, delay: Math.random() * 10 }}
          className="absolute w-3 h-2 bg-pink-300/40 rounded-full"
          style={{ borderRadius: '40% 60% 50% 50% / 50% 50% 40% 60%' }}
        />
      ))}
    </div>
  );
}
