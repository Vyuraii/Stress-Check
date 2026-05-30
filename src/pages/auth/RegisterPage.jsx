import React, { useState, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import logo from '../../assets/logo.png';

const InputField = React.memo(({ label, type, value, onChange, placeholder, error, toggle, showToggle, onToggle }) => (
  <div>
    <label className="text-xs font-bold text-[#2D5016] uppercase tracking-wider mb-2 block">{label}</label>
    <div className="relative">
      <input
        type={toggle ? (showToggle ? 'text' : 'password') : type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-4 py-3.5 ${toggle ? 'pr-12' : ''} rounded-xl border ${error ? 'border-red-300 bg-red-50/30' : 'border-[rgba(45,80,22,0.2)] bg-[#F9F7F3]'} text-[#2D5016] font-medium placeholder:text-[#3D5A2A]/30 focus:outline-none focus:border-[#4A7C2F] focus:ring-2 focus:ring-[#4A7C2F]/10 transition-all`}
      />
      {toggle && (
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[#3D5A2A]/40 hover:text-[#2D5016] transition-colors"
        >
          {showToggle ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      )}
    </div>
    {error && <p className="text-xs text-red-400 font-medium mt-1.5 ml-1">{error}</p>}
  </div>
));

InputField.displayName = 'InputField';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = 'Nama wajib diisi';
    if (!email.trim()) e.email = 'Email wajib diisi';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Format email tidak valid';
    if (!password) e.password = 'Password wajib diisi';
    else if (password.length < 6) e.password = 'Minimal 6 karakter';
    if (!confirmPassword) e.confirmPassword = 'Konfirmasi password wajib diisi';
    else if (password !== confirmPassword) e.confirmPassword = 'Password tidak cocok';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    try {
      await register(name.trim(), email.trim(), password);
      navigate('/', { replace: true });
    } catch (err) {
      setErrors({ general: err.message || 'Gagal mendaftar' });
    } finally {
      setLoading(false);
    }
  };

  const handleNameChange = useCallback((e) => {
    setName(e.target.value);
    if (errors.name) {
      setErrors(prev => {
        const next = { ...prev };
        delete next.name;
        return next;
      });
    }
  }, [errors.name]);

  const handleEmailChange = useCallback((e) => {
    setEmail(e.target.value);
    if (errors.email) {
      setErrors(prev => {
        const next = { ...prev };
        delete next.email;
        return next;
      });
    }
  }, [errors.email]);

  const handlePasswordChange = useCallback((e) => {
    setPassword(e.target.value);
    if (errors.password) {
      setErrors(prev => {
        const next = { ...prev };
        delete next.password;
        return next;
      });
    }
  }, [errors.password]);

  const handleConfirmPasswordChange = useCallback((e) => {
    setConfirmPassword(e.target.value);
    if (errors.confirmPassword) {
      setErrors(prev => {
        const next = { ...prev };
        delete next.confirmPassword;
        return next;
      });
    }
  }, [errors.confirmPassword]);

  const handleTogglePassword = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);

  const handleToggleConfirm = useCallback(() => {
    setShowConfirm(prev => !prev);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-[#F5F0E8] relative overflow-y-auto">
      <div className="absolute top-16 right-16 text-6xl opacity-10 pointer-events-none select-none">🌿</div>
      <div className="absolute bottom-16 left-16 text-6xl opacity-10 pointer-events-none select-none">🍃</div>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-[440px] bg-white rounded-3xl shadow-[0_8px_40px_rgba(45,80,22,0.1)] p-10 pb-16"
      >
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center p-2 shadow-sm border-2 border-[rgba(45,80,22,0.1)]">
            <img src={logo} alt="MindCare" className="w-full h-full object-contain" />
          </div>
        </div>

        <div className="text-center mb-6">
          <h1 className="font-heading text-3xl font-bold text-[#2D5016] mb-2">Bergabung dengan MindCare</h1>
          <p className="text-[#3D5A2A] font-medium opacity-70">Mulai perjalanan wellnessmu hari ini</p>
        </div>

        {errors.general && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-medium text-center"
          >
            {errors.general}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <InputField
            label="Nama Lengkap"
            type="text"
            value={name}
            onChange={handleNameChange}
            placeholder="Masukkan nama lengkapmu"
            error={errors.name}
          />
          <InputField
            label="Email"
            type="email"
            value={email}
            onChange={handleEmailChange}
            placeholder="email@contoh.com"
            error={errors.email}
          />
          <InputField
            label="Password"
            type="password"
            value={password}
            onChange={handlePasswordChange}
            placeholder="Minimal 6 karakter"
            error={errors.password}
            toggle
            showToggle={showPassword}
            onToggle={handleTogglePassword}
          />
          <InputField
            label="Konfirmasi Password"
            type="password"
            value={confirmPassword}
            onChange={handleConfirmPasswordChange}
            placeholder="Ulangi password"
            error={errors.confirmPassword}
            toggle
            showToggle={showConfirm}
            onToggle={handleToggleConfirm}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-[#2D5016] text-white rounded-full font-bold text-lg shadow-lg hover:bg-[#3D5A2A] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <span>Mendaftarkan...</span>
            ) : (
              <>
                <UserPlus size={20} />
                <span>Daftar Sekarang</span>
              </>
            )}
          </button>
        </form>

        <p className="text-center mt-6 text-sm text-[#3D5A2A] font-medium">
          Sudah punya akun?{' '}
          <Link to="/login" className="text-[#4A7C2F] font-bold hover:underline">
            Masuk di sini
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
