'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { AlertCircle, ArrowLeft, Loader2, Mail, Send } from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { apiRequest } from '@/lib/api/http';

export function ForgotPasswordForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);
    const formData = new FormData(event.currentTarget);

    try {
      const response = await apiRequest<{ message: string }>('/auth/forgot-password', {
        body: {
          email: String(formData.get('email') ?? ''),
        },
        method: 'POST',
      });

      setSuccess(response.message);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'Unable to send reset email.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="subtle-grid-bg min-h-screen bg-surface px-6 py-12">
      <section className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-3xl flex-col items-center justify-center">
        <Link href="/" className="mb-16 inline-flex items-center gap-3">
          <BrandLogo priority imageClassName="h-12 w-auto max-w-[84px] object-contain" />
          <span className="text-3xl font-black text-forest">NeutroLoop</span>
        </Link>

        <div className="public-card w-full max-w-lg p-8 text-center md:p-14">
          <BrandLogo imageClassName="mx-auto mb-10 h-20 w-auto max-w-[128px] object-contain" />

          <div className="mb-10">
            <h1 className="text-4xl font-black text-forest">Forgot Password?</h1>
            <p className="mx-auto mt-4 max-w-sm text-lg leading-8 text-charcoal/72">
              No worries, it happens. Please enter the email address associated with your account
              and we&apos;ll send a reset link.
            </p>
          </div>

          {error ? (
            <div className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-left text-red-700">
              <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0" aria-hidden="true" />
              <p className="text-sm font-semibold">{error}</p>
            </div>
          ) : null}
          {success ? (
            <div className="mb-6 rounded-2xl border border-eco/20 bg-eco/10 p-4 text-left text-sm font-semibold text-forest">
              {success}
            </div>
          ) : null}

          <form className="space-y-6 text-left" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-black tracking-wide text-charcoal">
                Email Address
              </label>
              <div className="relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  className="form-field py-4 pl-5 pr-14"
                />
                <Mail className="absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal/35" />
              </div>
            </div>

            <button type="submit" className="btn-primary w-full text-lg" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                <>
                  Send Reset Link
                  <Send className="h-5 w-5" aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          <Link
            href="/login"
            className="mt-10 inline-flex items-center gap-2 text-lg font-medium text-charcoal transition-colors hover:text-eco"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            Back to Login
          </Link>
        </div>

        <p className="mt-20 text-center text-lg text-charcoal/42">
          &copy; 2024 NeutroLoop Energy. All rights reserved.
        </p>
      </section>
    </main>
  );
}
