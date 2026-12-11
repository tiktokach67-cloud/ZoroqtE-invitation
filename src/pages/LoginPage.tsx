import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { ZoroqtLogo } from '../components/BrandAssets';
import { useApp } from '../context/AppContext';

export const LoginPage: React.FC = () => {
  const { locale, setLocale, t, login } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('admin@zoroqt.com');
  const [password, setPassword] = useState('zoroqt2026');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError(
        locale === 'km'
          ? 'សូមបញ្ចូលអ៊ីមែល និងពាក្យសម្ងាត់របស់អ្នក។'
          : 'Please enter your email and password.'
      );
      return;
    }
    login(email.trim(), email.trim().toLowerCase() === 'admin@zoroqt.com' ? 'Zoroqt Studio' : undefined);
    navigate('/dashboard');
  };

  return (
    <div className="relative flex min-h-screen flex-col justify-between bg-[#070707] px-4 py-6 text-[#f0ebe1]">
      {/* Top-Right Language Switcher */}
      <div className="flex justify-end px-2">
        <div className="inline-flex items-center rounded-full border border-[#262219] bg-[#11100d] p-1">
          <button
            type="button"
            onClick={() => setLocale('km')}
            className={`cursor-pointer rounded-full px-4 py-1 text-xs font-semibold transition ${
              locale === 'km'
                ? 'bg-[#d4af63] text-[#171209]'
                : 'text-[#8c8476] hover:text-[#e5dec9]'
            }`}
          >
            ខ្មែរ
          </button>
          <button
            type="button"
            onClick={() => setLocale('en')}
            className={`cursor-pointer rounded-full px-4 py-1 text-xs font-semibold transition ${
              locale === 'en'
                ? 'bg-[#d4af63] text-[#171209]'
                : 'text-[#8c8476] hover:text-[#e5dec9]'
            }`}
          >
            English
          </button>
        </div>
      </div>

      {/* Centered Auth Card */}
      <div className="mx-auto my-8 w-full max-w-[420px] rounded-[24px] border border-[#231f17] bg-[#11100e] px-7 py-10 shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:px-9">
        <div className="flex justify-center">
          <Link to="/" className="transition-opacity hover:opacity-85">
            <ZoroqtLogo variant="dark" className="w-[195px]" />
          </Link>
        </div>

        <h1 className="mt-6 text-center text-[26px] font-bold tracking-tight text-white">
          {t.login.welcome}
        </h1>
        <p className="mt-1.5 text-center text-sm text-[#8a8275]">{t.login.subtitle}</p>

        {error && (
          <div className="mt-5 rounded-xl border border-red-500/35 bg-red-950/40 px-3.5 py-2.5 text-xs text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label htmlFor="email" className="block text-xs font-medium text-[#9f9687]">
              {t.login.email}
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#736b5e]" />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-11 w-full rounded-xl border border-[#2c261c] bg-[#181611] pr-3.5 pl-10 text-sm text-white placeholder:text-[#5c554a] focus:border-[#c8a960] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-medium text-[#9f9687]">
              {t.login.password}
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#736b5e]" />
              <input
                id="password"
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="h-11 w-full rounded-xl border border-[#2c261c] bg-[#181611] pr-10 pl-10 text-sm text-white placeholder:text-[#5c554a] focus:border-[#c8a960] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label={showPass ? 'Hide password' : 'Show password'}
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#7d7466] hover:text-[#d4af63]"
              >
                {showPass ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-[#8f8779]">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="size-4 rounded border-[#332c20] bg-[#181611] accent-[#d4af63]"
            />
            <span>{t.login.rememberMe}</span>
          </label>

          <button
            type="submit"
            className="h-11 w-full cursor-pointer rounded-xl bg-[#d4af63] text-sm font-bold text-[#191308] shadow-[0_6px_20px_rgba(212,175,99,0.25)] transition hover:bg-[#dfc07c]"
          >
            {t.login.signIn}
          </button>
        </form>
      </div>

      {/* Bottom Copyright */}
      <div className="text-center text-xs text-[#4f4a42]">© 2026 Zoroqt</div>
    </div>
  );
};
