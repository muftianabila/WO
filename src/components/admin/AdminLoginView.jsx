import React, { useState } from 'react';
import {
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowLeft,
  ShieldCheck,
  AlertCircle,
  Sparkles
} from 'lucide-react';
import { WO_CONFIG } from '../../data/woConfigData';

const DEMO_USERNAME = 'admin';
const DEMO_PASSWORD = '1234';
const CURRENT_YEAR = new Date().getFullYear();

export function AdminLoginView({
  woConfig = WO_CONFIG,
  onLoginSuccess,
  onBackToClient
}) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const u = username.trim().toLowerCase();
    const p = password.trim();

    if (u === DEMO_USERNAME && p === DEMO_PASSWORD) {
      setError('');
      onLoginSuccess({
        username: DEMO_USERNAME,
        role: 'Owner / Wedding Planner'
      });
    } else {
      setError('Username atau password salah. Gunakan akun demo admin / 1234.');
    }
  };

  const handleQuickFill = () => {
    setUsername(DEMO_USERNAME);
    setPassword(DEMO_PASSWORD);
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md space-y-5">
        <button
          type="button"
          onClick={onBackToClient}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-[#3F5E4D] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Website Publik</span>
        </button>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6D7B9] shadow-sm space-y-6">
          <div className="text-center space-y-2.5">
            <div className="w-24 h-24 rounded-full bg-black border-2 border-[#B5945B]/75 shadow-md flex items-center justify-center mx-auto overflow-hidden">
              <img
                src={woConfig.logoFullUrl || '/images/logo-pesona-wedding.png'}
                alt={`${woConfig.name} Logo`}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-widest text-[#3F5E4D] bg-[#EEF3EF] border border-[#CBD9CF] px-3 py-0.5 rounded-full">
                <ShieldCheck className="w-3 h-3" />
                <span>WO Admin Backoffice</span>
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2421] mt-2">
                Login Admin {woConfig.name}
              </h1>
              <p className="text-xs text-stone-500 mt-1">
                Kelola paket pernikahan, jadwal acara klien, dan laporan keuangan bulanan.
              </p>
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-stone-700 block">
                Username Admin
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username (admin)"
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#FAF8F3] border border-[#E6D7B9] text-sm focus:outline-none focus:border-[#3F5E4D]"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-stone-700 block">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password (1234)"
                  className="w-full pl-10 pr-10 py-2.5 rounded-2xl bg-[#FAF8F3] border border-[#E6D7B9] text-sm focus:outline-none focus:border-[#3F5E4D]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn-glass-primary w-full py-3 rounded-2xl text-xs sm:text-sm font-bold cursor-pointer"
            >
              Masuk ke Dashboard WO
            </button>
          </form>

          <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-2 text-xs">
            <div className="text-stone-500">
              Demo: <strong className="text-stone-700 font-mono">admin</strong> /{' '}
              <strong className="text-stone-700 font-mono">1234</strong>
            </div>
            <button
              type="button"
              onClick={handleQuickFill}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#EEF3EF] hover:bg-[#CBD9CF]/60 text-[#3F5E4D] font-semibold text-[11px] transition-colors cursor-pointer"
            >
              <Sparkles className="w-3 h-3" />
              <span>Isi Otomatis</span>
            </button>
          </div>
        </div>

        <p className="text-center text-[11px] text-stone-400">
          &copy; {CURRENT_YEAR} {woConfig.name} • Prototype Dashboard
        </p>
      </div>
    </div>
  );
}
