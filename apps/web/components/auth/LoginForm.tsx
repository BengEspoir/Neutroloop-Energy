'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { AlertCircle, ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, UserCircle2 } from 'lucide-react';
import type { AuthResponse } from '@neutroloop/shared';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { apiRequest } from '@/lib/api/http';

const authBackground = '/images/phase2/auth-panel.svg';

const googleIcon = '/images/auth/google-mark.svg';

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await apiRequest<AuthResponse>('/auth/login', {
        body: {
          email: String(formData.get('email') ?? ''),
          password: String(formData.get('password') ?? ''),
        },
        method: 'POST',
      });

      window.localStorage.setItem('neutroloop.auth', JSON.stringify(response));
      setSuccess('Signed in successfully. Your Supabase session was saved for dashboard access.');
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'Unable to sign in.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="subtle-grid-bg relative min-h-screen overflow-hidden bg-surface px-6 py-10">
      <div className="absolute bottom-0 right-0 top-0 hidden w-[34%] overflow-hidden bg-mint/40 lg:block">
        <Image src={authBackground} alt="" fill sizes="34vw" className="object-cover opacity-[0.24]" />
      </div>

      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] max-w-4xl flex-col items-center justify-center">
        <Link href="/" className="mb-14 inline-flex flex-col items-center gap-3 text-center">
          <BrandLogo priority imageClassName="h-16 w-auto max-w-[120px] object-contain" />
          <p className="text-xl font-black text-forest">NeutroLoop</p>
          <p className="-mt-2 text-charcoal/66">Empowering the circular economy.</p>
        </Link>

        <div className="public-card w-full max-w-xl p-8 md:p-14">
          <div className="mb-10">
            <h1 className="text-4xl font-black text-forest">Welcome Back</h1>
            <p className="mt-3 text-lg text-charcoal/72">Enter your credentials to access your dashboard.</p>
          </div>

          {error ? (
            <div className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
              <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0" aria-hidden="true" />
              <p className="text-sm font-semibold">{error}</p>
            </div>
          ) : null}
          {success ? (
            <div className="mb-6 rounded-2xl border border-eco/20 bg-eco/10 p-4 text-sm font-semibold text-forest">
              {success}
            </div>
          ) : null}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-black tracking-wide text-charcoal">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal/42" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  className="form-field py-4 pl-14 pr-4"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-black tracking-wide text-charcoal">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal/42" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Password"
                  className="form-field py-4 pl-14 pr-14"
                />
                <button
                  type="button"
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-charcoal/52 transition-colors hover:text-forest"
                  onClick={() => setShowPassword((isVisible) => !isVisible)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <label className="flex items-center gap-3 text-sm font-semibold text-charcoal/72">
                <input
                  type="checkbox"
                  className="h-5 w-5 rounded border-gray-strong text-eco focus:ring-eco"
                />
                Remember me
              </label>
              <Link href="/forgot-password" className="text-sm font-black text-eco hover:underline">
                Forgot password?
              </Link>
            </div>

            <button type="submit" className="btn-primary w-full text-lg" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          <div className="my-10 flex items-center gap-5 text-xs font-black uppercase tracking-[0.22em] text-charcoal/44">
            <span className="h-px flex-1 bg-gray-strong" />
            Or continue with
            <span className="h-px flex-1 bg-gray-strong" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              className="flex min-h-14 items-center justify-center gap-3 rounded-xl border border-gray-strong bg-white font-semibold transition-all hover:-translate-y-0.5 hover:border-eco"
            >
              <Image src={googleIcon} alt="" width={20} height={20} />
              Google
            </button>
            <button
              type="button"
              className="flex min-h-14 items-center justify-center gap-3 rounded-xl border border-gray-strong bg-white font-semibold transition-all hover:-translate-y-0.5 hover:border-eco"
            >
              <UserCircle2 className="h-6 w-6" aria-hidden="true" />
              SSO
            </button>
          </div>

          <p className="mt-10 text-center text-base text-charcoal/70">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="font-black text-eco hover:underline">
              Request Access
            </Link>
          </p>
        </div>

        <nav className="mt-14 flex flex-wrap justify-center gap-8 text-sm font-semibold text-charcoal/52">
          <Link href="#">Privacy Policy</Link>
          <Link href="#">Terms of Service</Link>
          <Link href="/contact">Contact Support</Link>
        </nav>
      </section>
    </main>
  );
}
