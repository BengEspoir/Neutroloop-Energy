'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/services', label: 'Services' },
  { href: '/partners', label: 'Partners' },
  { href: '/impact', label: 'Impact' },
  { href: '/contact', label: 'Contact' },
];

export function PublicHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed left-0 top-0 z-50 flex h-20 w-full items-center border-b border-forest/10 bg-surface/86 px-5 shadow-sm shadow-forest/5 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
        <Link href="/" className="flex h-12 items-center" aria-label="NeutroLoop Energy home">
          <BrandLogo priority imageClassName="h-12 w-auto max-w-[86px] object-contain" />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border-b-2 border-transparent py-2 text-sm font-semibold text-charcoal/82 transition-colors hover:border-eco hover:text-eco"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden rounded-lg px-4 py-2 text-sm font-semibold text-charcoal transition-all hover:bg-white/70 sm:block"
          >
            Login
          </Link>
          <Link
            href="/household-pickup"
            className="rounded-xl bg-brand-gradient px-4 py-3 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-110"
          >
            Request Waste Pickup
          </Link>
          <button
            className="ml-1 rounded-lg p-2 text-forest transition-colors hover:bg-mint md:hidden"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            aria-label="Toggle menu"
            type="button"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen ? (
        <div className="absolute left-0 top-20 w-full border-b border-gray-strong bg-surface/96 shadow-sm backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-3 p-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-charcoal transition-colors hover:text-eco"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/login"
              className="w-full rounded-lg border border-gray-strong px-4 py-2 text-sm font-semibold text-charcoal transition-all hover:bg-gray"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Login
            </Link>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
