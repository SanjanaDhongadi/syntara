'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useToast } from '@/components/Toast';
import { loginUser, registerUser } from '@/lib/api';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = isRegister
        ? await registerUser(name, email, password)
        : await loginUser(email, password);
      localStorage.setItem('syntara-token', data.token);
      localStorage.setItem('syntara-user', JSON.stringify(data.user));
      showToast(`Welcome${isRegister ? '' : ' back'}, ${data.user.name}!`, 'success');
    } catch (err) {
      const msg = err?.response?.data?.error || 'Unable to connect to server. Running in demo mode.';
      showToast(msg, err?.response ? 'error' : 'info');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-7rem)] w-full flex-1">
      <aside className="relative hidden w-[45%] items-center justify-center overflow-hidden bg-[var(--color-primary)] px-10 text-white lg:flex">
        <div className="relative z-10 max-w-md text-center">
          <Link href="/" className="inline-block">
            <span className="text-[32px] font-playfair font-bold">Syntara</span>
          </Link>
          <p className="mt-4 font-playfair text-2xl italic text-white/80">Where every piece tells a story.</p>
        </div>
        <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
        <div className="absolute bottom-10 left-20 h-32 w-32 rounded-full bg-white/10" />
        <div className="absolute right-8 top-20 h-56 w-56 rounded-full bg-white/10" />
        <div className="absolute -bottom-20 right-20 h-72 w-72 rounded-full bg-white/10" />
      </aside>
      <section className="flex w-full items-center justify-center bg-[var(--color-bg)] px-5 py-10 lg:w-[55%]">
        <div className="mx-auto w-full max-w-[420px] p-0 sm:p-2">
          <h1 className="text-[30px] font-playfair font-bold text-[var(--color-text)]">
            {isRegister ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            {isRegister ? 'Join our community of artisan lovers' : 'Sign in to your Syntara account'}
          </p>

          <div className="mt-8 w-full">
          <button
            type="button"
              className="btn-oauth"
            id="google-login-btn"
            onClick={() => showToast('Google OAuth coming soon!', 'info')}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
            </button>

            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-[var(--color-border)]" />
              <span className="shrink-0 text-xs uppercase tracking-wider text-[var(--color-text-muted)]">OR</span>
              <div className="h-px flex-1 bg-[var(--color-border)]" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              {isRegister && (
                <div className="space-y-1.5">
                  <label className="mb-1.5 block text-sm font-medium text-[var(--color-text)]">Full Name</label>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" className="input-field bg-white" required={isRegister} id="register-name" />
                </div>
              )}
              <div className="space-y-1.5">
                <label className="mb-1.5 block text-sm font-medium text-[var(--color-text)]">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="input-field bg-white" required id="login-email" />
              </div>
              <div className="space-y-1.5">
                <label className="mb-1.5 block text-sm font-medium text-[var(--color-text)]">Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="input-field bg-white" required minLength={6} id="login-password" />
              </div>
              <button type="submit" disabled={loading} className="btn-primary mt-1 w-full rounded-[var(--radius-md)] py-[14px] text-base font-semibold" id="login-submit-btn">
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                    Processing...
                  </span>
                ) : isRegister ? 'Create Account' : 'Sign In'}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-[var(--color-text-muted)]">
              {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button onClick={() => { setIsRegister(!isRegister); setName(''); setEmail(''); setPassword(''); }} className="font-semibold text-[var(--color-primary)] hover:underline" id="toggle-auth-mode">
                {isRegister ? 'Sign In' : 'Register'}
              </button>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
