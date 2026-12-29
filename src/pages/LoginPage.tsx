import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { useApp } from '../context/AppContext';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginAs } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isAdminEmail = email.toLowerCase().includes('admin') || email.toLowerCase().includes('zihan');
    loginAs(isAdminEmail ? 'admin' : 'talent', email || undefined);
    navigate(isAdminEmail ? '/admin' : '/dashboard');
  };

  const handleGoogleLogin = () => {
    loginAs('talent');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white flex flex-col">
      <header className="max-w-[1260px] w-full mx-auto px-5 sm:px-8 pt-7">
        <Logo to="/" size="md" />
      </header>

      <main className="flex-1 max-w-[1260px] w-full mx-auto px-5 sm:px-8 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center animate-page-fade">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <h1 className="text-[40px] sm:text-[54px] font-extrabold tracking-tight leading-[1.08]">
            <span className="text-white">Welcome </span>
            <span className="text-[#3A5DFF] lg:text-white">back.</span>
          </h1>
          <p className="mt-4 text-base sm:text-xl text-[#A7A7B8] max-w-md leading-relaxed">
            Login to see your jobs, applications and ZDOTS work updates.
          </p>

          <div className="mt-8 hidden lg:flex items-center gap-3 text-sm text-[#A7A7B8]">
            <span>Quick demo access:</span>
            <button
              type="button"
              onClick={() => {
                loginAs('talent');
                navigate('/dashboard');
              }}
              className="px-3.5 py-1.5 rounded-full bg-[#15151D] border border-[#262633] hover:border-[#3A5DFF] text-white transition-colors cursor-pointer"
            >
              Talent Demo
            </button>
            <button
              type="button"
              onClick={() => {
                loginAs('admin');
                navigate('/admin');
              }}
              className="px-3.5 py-1.5 rounded-full bg-[#15151D] border border-[#262633] hover:border-[#3A5DFF] text-[#9DB1FF] transition-colors cursor-pointer"
            >
              Admin Demo
            </button>
          </div>
        </div>

        {/* Right Login Card */}
        <div className="lg:col-span-6 flex lg:justify-end">
          <div className="w-full max-w-[460px] zdots-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">Login</h2>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-3.5 px-5 rounded-[14px] bg-white text-[#111111] font-semibold text-[15px] flex items-center justify-center gap-3 hover:bg-[#F3F4F6] transition-all active:scale-[0.98] cursor-pointer"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google
            </button>

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#262633]" />
              <span className="text-xs text-[#A7A7B8]">or use email</span>
              <div className="h-px flex-1 bg-[#262633]" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="login-email" className="block text-sm text-[#A7A7B8] mb-1.5">
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="zdots-input"
                />
              </div>

              <div>
                <label htmlFor="login-password" className="block text-sm text-[#A7A7B8] mb-1.5">
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••"
                  required
                  className="zdots-input"
                />
              </div>

              <button type="submit" className="zdots-btn-primary w-full py-3.5 text-base mt-2 cursor-pointer">
                Login
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-[#9DB1FF]">
              New here?{' '}
              <Link to="/apply" className="font-semibold underline underline-offset-4 hover:text-white">
                Apply as Talent
              </Link>
            </p>

            {/* Mobile quick role buttons */}
            <div className="mt-5 pt-5 border-t border-[#262633] flex lg:hidden items-center justify-center gap-2.5 text-xs">
              <button
                type="button"
                onClick={() => {
                  loginAs('talent');
                  navigate('/dashboard');
                }}
                className="px-3 py-1.5 rounded-full bg-[#101018] border border-[#262633] text-white"
              >
                Talent Demo
              </button>
              <button
                type="button"
                onClick={() => {
                  loginAs('admin');
                  navigate('/admin');
                }}
                className="px-3 py-1.5 rounded-full bg-[#101018] border border-[#262633] text-[#9DB1FF]"
              >
                Admin Demo
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
