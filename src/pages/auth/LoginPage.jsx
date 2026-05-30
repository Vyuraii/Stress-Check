import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import logo from '../../assets/logo.png';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Semua field harus diisi');
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message || 'Email atau password salah');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-[#F5F0E8] relative overflow-y-auto">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 text-6xl opacity-10 pointer-events-none select-none">🌿</div>
      <div className="absolute bottom-20 right-10 text-6xl opacity-10 pointer-events-none select-none">🍃</div>
      <div className="absolute top-1/3 right-1/4 text-4xl opacity-5 pointer-events-none select-none">🌱</div>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-[440px] bg-white rounded-3xl shadow-[0_8px_40px_rgba(45,80,22,0.1)] p-10 pb-16"
      >
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center p-2 shadow-sm border-2 border-[rgba(45,80,22,0.1)]">
            <img src={logo} alt="MindCare" className="w-full h-full object-contain" />
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="font-heading text-3xl font-bold text-[#2D5016] mb-2">Selamat Datang Kembali</h1>
          <p className="text-[#3D5A2A] font-medium opacity-70">Masuk untuk melanjutkan perjalananmu</p>
        </div>

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-medium text-center"
          >
            {error}
          </motion.div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="text-xs font-bold text-[#2D5016] uppercase tracking-wider mb-2 block">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@contoh.com"
              className="w-full px-4 py-3.5 rounded-xl border border-[rgba(45,80,22,0.2)] bg-[#F9F7F3] text-[#2D5016] font-medium placeholder:text-[#3D5A2A]/30 focus:outline-none focus:border-[#4A7C2F] focus:ring-2 focus:ring-[#4A7C2F]/10 transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-[#2D5016] uppercase tracking-wider mb-2 block">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password kamu"
                className="w-full px-4 py-3.5 pr-12 rounded-xl border border-[rgba(45,80,22,0.2)] bg-[#F9F7F3] text-[#2D5016] font-medium placeholder:text-[#3D5A2A]/30 focus:outline-none focus:border-[#4A7C2F] focus:ring-2 focus:ring-[#4A7C2F]/10 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[#3D5A2A]/40 hover:text-[#2D5016] transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-[#2D5016] text-white rounded-full font-bold text-lg shadow-lg hover:bg-[#3D5A2A] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <span>Memverifikasi...</span>
            ) : (
              <>
                <LogIn size={20} />
                <span>Masuk</span>
              </>
            )}
          </button>
        </form>

        {/* Register link */}
        <p className="text-center mt-8 text-sm text-[#3D5A2A] font-medium">
          Belum punya akun?{' '}
          <Link to="/register" className="text-[#4A7C2F] font-bold hover:underline">
            Daftar sekarang
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
