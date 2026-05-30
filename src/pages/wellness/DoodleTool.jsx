import React, { useRef, useEffect, useState, memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PenLine, Eraser, Trash2, Download, ArrowLeft, Clock, Palette } from 'lucide-react';
import Button from '../../components/ui/Button';

const COLORS = [
  '#2D5016', '#4A7C2F', '#8FAF6A', '#D4A843', '#8B5E3C', 
  '#A8C5B5', '#D4A5A0', '#F5F0E8', '#3D5A2A', '#EDF2E6',
  '#000000', '#FFFFFF'
];

const BRUSH_SIZES = [
  { id: 'small', label: 'Kecil', value: 3 },
  { id: 'medium', label: 'Sedang', value: 8 },
  { id: 'large', label: 'Besar', value: 16 }
];

export default function DoodleTool() {
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });
  const currentColor = useRef('#2D5016');
  const currentSize = useRef(8);
  const isEraser = useRef(false);
  
  const [selectedColor, setSelectedColor] = useState('#2D5016');
  const [selectedSize, setSelectedSize] = useState('medium');
  const [eraserActive, setEraserActive] = useState(false);
  const [showToolbar, setShowToolbar] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [isFinished, setIsFinished] = useState(false);
  const navigate = useNavigate();

  // Initialize canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const setSize = () => {
      // Save current drawing
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = canvas.width;
      tempCanvas.height = canvas.height;
      tempCanvas.getContext('2d').drawImage(canvas, 0, 0);

      const parent = canvas.parentElement;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Restore drawings
      ctx.drawImage(tempCanvas, 0, 0);
    };
    
    setSize();
    
    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (e.touches && e.touches[0]) {
        return {
          x: e.touches[0].clientX - rect.left,
          y: e.touches[0].clientY - rect.top
        };
      }
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    };
    
    const startDraw = (e) => {
      if (e.type === 'touchstart') e.preventDefault();
      
      // Close toolbar if open
      setShowToolbar(false);
      
      isDrawing.current = true;
      lastPos.current = getPos(e);
    };
    
    const draw = (e) => {
      if (e.type === 'touchmove') e.preventDefault();
      if (!isDrawing.current) return;
      
      const pos = getPos(e);
      ctx.beginPath();
      ctx.moveTo(lastPos.current.x, lastPos.current.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.strokeStyle = isEraser.current ? '#FFFFFF' : currentColor.current;
      ctx.lineWidth = isEraser.current ? 48 : currentSize.current;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
      lastPos.current = pos;
    };
    
    const stopDraw = () => {
      isDrawing.current = false;
    };
    
    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDraw);
    canvas.addEventListener('mouseleave', stopDraw);
    canvas.addEventListener('touchstart', startDraw, { passive: false });
    canvas.addEventListener('touchmove', draw, { passive: false });
    canvas.addEventListener('touchend', stopDraw, { passive: false });
    
    window.addEventListener('resize', setSize);
    
    return () => {
      canvas.removeEventListener('mousedown', startDraw);
      canvas.removeEventListener('mousemove', draw);
      canvas.removeEventListener('mouseup', stopDraw);
      canvas.removeEventListener('mouseleave', stopDraw);
      canvas.removeEventListener('touchstart', startDraw);
      canvas.removeEventListener('touchmove', draw);
      canvas.removeEventListener('touchend', stopDraw);
      window.removeEventListener('resize', setSize);
    };
  }, []);

  // Sync state to refs for event listener access
  useEffect(() => {
    currentColor.current = selectedColor;
  }, [selectedColor]);
  
  useEffect(() => {
    const sizes = { small: 3, medium: 8, large: 16 };
    currentSize.current = sizes[selectedSize];
  }, [selectedSize]);
  
  useEffect(() => {
    isEraser.current = eraserActive;
  }, [eraserActive]);

  // Timer
  useEffect(() => {
    if (timeLeft <= 0) {
      setIsFinished(true);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const clearCanvas = () => {
    if (window.confirm('Hapus semua coretan dan mulai dari awal?')) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      setShowToolbar(false);
    }
  };

  const saveCanvas = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    const today = new Date().toISOString().split('T')[0];
    link.download = `mindcare-doodle-${today}.png`;
    link.href = canvas.toDataURL();
    link.click();
    setShowToolbar(false);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const toggleToolbar = () => setShowToolbar(!showToolbar);

  return (
    <div className="fixed inset-0 flex flex-col bg-white overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
      {/* HEADER BAR (Fixed 56px) */}
      <header className="h-[56px] min-h-[56px] bg-[#EBF3E6] border-b border-[rgba(45,80,22,0.12)] px-4 flex items-center justify-between z-50">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)} 
            className="p-2 hover:bg-mindcare-forestDeep/5 rounded-full transition-colors text-[#2D5016]"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-bold text-[#2D5016]">Ruang Coret-Coretmu 🎨</h1>
        </div>

        <div className="flex items-center gap-3">
          <div className={`px-4 py-1.5 rounded-full font-mono font-bold text-sm ${timeLeft < 60 ? 'bg-mindcare-rose/10 text-mindcare-rose' : 'bg-white/60 text-[#2D5016] border border-[rgba(45,80,22,0.1)]'}`}>
            {formatTime(timeLeft)}
          </div>
          <button 
            onClick={toggleToolbar}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full font-bold text-sm transition-all ${showToolbar ? 'bg-mindcare-forestDeep text-white' : 'bg-white/60 text-[#2D5016] border border-[rgba(45,80,22,0.1)]'}`}
          >
            <Palette size={16} />
            Alat 🎨
          </button>
        </div>
      </header>

      {/* CANVAS AREA (Full remaining space) */}
      <main className="flex-1 relative bg-white overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full block touch-none"
          onMouseDown={() => setShowToolbar(false)}
        />
        
        {/* TOOLBAR — HIDE/SHOW TOGGLE */}
        <AnimatePresence>
          {showToolbar && (
            <>
              {/* Overlay for tapping outside to close */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40"
                onClick={() => setShowToolbar(false)}
              />
              
              <motion.div 
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: '100%', opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-[24px] shadow-[0_-4px_20px_rgba(0,0,0,0.08)] p-5 pb-8 space-y-6"
              >
                {/* Row 1 — Color palette */}
                <div className="flex items-center justify-between gap-3 overflow-x-auto scrollbar-hide py-1">
                  {COLORS.map(c => (
                    <button
                      key={c}
                      onClick={() => { 
                        setSelectedColor(c); 
                        setEraserActive(false); 
                        setShowToolbar(false); // Auto-close after color selection
                      }}
                      style={{ backgroundColor: c }}
                      className={`w-9 h-9 rounded-full border-2 shrink-0 transition-transform ${
                        selectedColor === c && !eraserActive 
                          ? 'scale-125 border-white shadow-md ring-2 ring-mindcare-forestDeep/20' 
                          : 'border-black/5'
                      } ${c === '#FFFFFF' ? 'border-gray-200' : ''}`}
                    />
                  ))}
                </div>

                {/* Row 2 — Tools and actions */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => { setEraserActive(false); setShowToolbar(false); }}
                      className={`p-3 rounded-xl transition-colors ${!eraserActive ? 'bg-mindcare-forestDeep text-white shadow-md' : 'bg-white/60 text-[#3D5A2A]'}`}
                    >
                      <PenLine size={20} />
                    </button>
                    <button 
                      onClick={() => { setEraserActive(true); setShowToolbar(false); }}
                      className={`p-3 rounded-xl transition-colors ${eraserActive ? 'bg-mindcare-forestDeep text-white shadow-md' : 'bg-white/60 text-[#3D5A2A]'}`}
                    >
                      <Eraser size={20} />
                    </button>
                    <button 
                      onClick={clearCanvas}
                      className="p-3 rounded-xl bg-white/60 text-mindcare-rose hover:bg-mindcare-rose/10 transition-colors"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  <div className="h-8 w-px bg-[rgba(45,80,22,0.1)]" />

                  <div className="flex bg-white/60 p-1 rounded-xl flex-1 border border-[rgba(45,80,22,0.05)]">
                    {BRUSH_SIZES.map(s => (
                      <button
                        key={s.id}
                        onClick={() => setSelectedSize(s.id)}
                        className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${selectedSize === s.id ? 'bg-white text-[#2D5016] shadow-sm' : 'text-[#3D5A2A] opacity-60'}`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  <div className="h-8 w-px bg-[rgba(45,80,22,0.1)]" />

                  <button 
                    onClick={saveCanvas}
                    className="flex items-center gap-2 bg-mindcare-forestDeep text-white px-5 py-3 rounded-xl font-bold text-sm shadow-md hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    <Download size={18} /> Simpan
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </main>

      {/* Completion Modal */}
      <AnimatePresence>
        {isFinished && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white p-10 rounded-[48px] shadow-premium max-w-md w-full text-center space-y-6"
            >
              <div className="text-6xl">🎨</div>
              <h2 className="text-3xl font-bold text-mindcare-textPrimary leading-tight">Waktu coret-coret selesai!</h2>
              <p className="text-mindcare-textSecondary font-medium leading-relaxed">
                Bagaimana perasaanmu setelah berekspresi? Simpan karyamu untuk mengenang momen ini.
              </p>
              <div className="flex flex-col gap-3 pt-4">
                <Button onClick={saveCanvas} className="w-full py-4 rounded-full">Simpan Gambar</Button>
                <button onClick={() => navigate('/')} className="text-mindcare-forestDeep font-bold text-sm py-2">Kembali ke Beranda</button>
                <button onClick={() => { setIsFinished(false); setTimeLeft(300); }} className="text-mindcare-textSecondary font-bold text-[10px] uppercase tracking-widest pt-2 opacity-60 hover:opacity-100 transition-opacity">Lanjut Menggambar</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
