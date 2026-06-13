'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { FormEvent, InputHTMLAttributes, ReactNode } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  Home,
  Loader2,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import type { AuthResponse } from '@neutroloop/shared';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { apiRequest } from '@/lib/api/http';

type AccountType = 'household' | 'business';

const backgroundImage = '/images/phase2/auth-panel.svg';

const roles = [
  {
    id: 'household' as const,
    title: 'Household User',
    description: 'Personal waste management and energy conversion for residents.',
    Icon: Home,
  },
  {
    id: 'business' as const,
    title: 'Business Partner',
    description: 'Enterprise solutions, bulk waste logistics, and ESG reporting.',
    Icon: Building2,
  },
];

export function RegisterForm() {
  const [selectedRole, setSelectedRole] = useState<AccountType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!selectedRole) {
      setError('Select an account type before creating your preview account.');
      return;
    }

    const formData = new FormData(event.currentTarget);
    const password = String(formData.get('password') ?? '');
    const confirmPassword = String(formData.get('confirm-password') ?? '');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await apiRequest<AuthResponse>('/auth/register', {
        body: {
          address: {
            city: String(formData.get('city') ?? ''),
            street: String(formData.get('street-address') ?? ''),
            zipCode: String(formData.get('zip-code') ?? ''),
          },
          email: String(formData.get('email-address') ?? ''),
          fullName: String(formData.get('full-name') ?? ''),
          password,
          phone: String(formData.get('phone-number') ?? ''),
          role: selectedRole === 'business' ? 'partner' : 'household',
        },
        method: 'POST',
      });

      window.localStorage.setItem('neutroloop.auth', JSON.stringify(response));
      setSuccess('Account created. Check Supabase Auth for confirmation status, then continue to login.');
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'Unable to create account.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="subtle-grid-bg relative min-h-screen overflow-hidden bg-surface px-6 py-8">
      <div className="absolute right-0 top-0 hidden h-[62%] w-[28%] overflow-hidden bg-mint/50 lg:block">
        <Image src={backgroundImage} alt="" fill sizes="28vw" className="object-cover opacity-30" />
      </div>

      <section className="relative z-10 mx-auto max-w-6xl">
        <header className="mb-14 flex items-center justify-between gap-6">
          <Link href="/" aria-label="NeutroLoop Energy home">
            <BrandLogo priority imageClassName="h-12 w-auto max-w-[92px] object-contain" />
          </Link>
          <p className="text-sm font-semibold text-charcoal">
            Already have an account?{' '}
            <Link href="/login" className="font-black text-eco hover:underline">
              Log In
            </Link>
          </p>
        </header>

        <div className="mx-auto mb-14 max-w-3xl text-center">
          <h1 className="text-5xl font-black text-forest md:text-6xl">Join the Loop</h1>
          <p className="mt-4 text-lg leading-8 text-charcoal/70">
            Start your journey toward a circular energy future. Select your role and set up your
            account in minutes.
          </p>
        </div>

        {error ? (
          <div className="mx-auto mb-6 flex max-w-4xl items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
            <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0" aria-hidden="true" />
            <p className="text-sm font-semibold">{error}</p>
          </div>
        ) : null}
        {success ? (
          <div className="mx-auto mb-6 max-w-4xl rounded-2xl border border-eco/20 bg-eco/10 p-4 text-sm font-semibold text-forest">
            {success}
          </div>
        ) : null}

        <form className="mx-auto max-w-5xl space-y-12" onSubmit={handleSubmit}>
          <section>
            <div className="mb-6 flex items-center gap-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-sm font-black text-white">
                1
              </span>
              <h2 className="text-2xl font-black text-forest">Select Your Account Type</h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {roles.map((role) => {
                const Icon = role.Icon;
                const isSelected = selectedRole === role.id;

                return (
                  <button
                    key={role.id}
                    type="button"
                    className={`public-card min-h-[260px] p-8 text-left transition-all ${
                      isSelected ? 'border-eco ring-4 ring-eco/15' : 'hover:-translate-y-1'
                    }`}
                    onClick={() => setSelectedRole(role.id)}
                    aria-pressed={isSelected}
                  >
                    <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-xl bg-gray text-eco">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <h3 className="text-2xl font-black text-forest">{role.title}</h3>
                    <p className="mt-3 max-w-sm text-charcoal/68">{role.description}</p>
                    <span className="mt-8 inline-flex items-center gap-2 text-sm font-black text-forest">
                      Choose Selection
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className={`transition-opacity ${selectedRole ? 'opacity-100' : 'opacity-55'}`}>
            <div className="mb-6 flex items-center gap-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray text-sm font-black text-charcoal/52">
                2
              </span>
              <h2 className="text-2xl font-black text-charcoal/68">Complete Your Profile</h2>
            </div>

            <div className="public-card p-8 md:p-12">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Field label="Full Name" icon={<User className="h-4 w-4" />} placeholder="John Doe" required />
                <Field label="Email Address" type="email" placeholder="john@example.com" required />
                <Field label="Phone Number" type="tel" icon={<Phone className="h-4 w-4" />} placeholder="+1 (555) 000-0000" />
                <Field
                  label="Account Type"
                  value={selectedRole ? roles.find((role) => role.id === selectedRole)?.title : 'Select role first...'}
                  readOnly
                />
                <Field label="Street Address" icon={<MapPin className="h-4 w-4" />} placeholder="123 Eco Way" className="md:col-span-2" />
                <Field label="City" placeholder="Greenfield" />
                <Field label="Zip Code" placeholder="90210" />
                <Field label="Password" type="password" placeholder="Password" required />
                <Field label="Confirm Password" type="password" placeholder="Confirm password" required />
              </div>

              <div className="mt-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <p className="max-w-md text-sm leading-6 text-charcoal/58">
                  By clicking Create Account, you agree to our{' '}
                  <Link href="#" className="font-bold underline">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link href="#" className="font-bold underline">
                    Privacy Policy
                  </Link>
                  .
                </p>
                <button type="submit" className="btn-primary min-w-64" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Processing...
                    </>
                  ) : (
                    'Create Account'
                  )}
                </button>
              </div>
            </div>
          </section>
        </form>
      </section>
    </main>
  );
}

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  icon?: ReactNode;
};

function Field({ label, icon, className = '', ...props }: FieldProps) {
  const id = label.toLowerCase().replace(/\s+/g, '-');
  const name = props.name ?? id;

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-sm font-black tracking-wide text-charcoal/68">
        {label}
      </label>
      <div className="relative">
        {icon ? (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/35">{icon}</span>
        ) : null}
        <input
          id={id}
          name={name}
          className={`form-field h-12 px-4 ${icon ? 'pl-11' : ''} ${
            props.readOnly ? 'cursor-not-allowed bg-gray text-charcoal/60' : ''
          }`}
          {...props}
        />
      </div>
    </div>
  );
}
