import Link from 'next/link';
import { Globe2, Languages, Share2 } from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';

const footerLinks = {
  Platform: [
    { label: 'Home', href: '/' },
    { label: 'How It Works', href: '/how-it-works' },
    { label: 'Services', href: '/services' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Partners', href: '/partners' },
    { label: 'Impact', href: '/impact' },
    { label: 'Contact', href: '/contact' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
};

export function PublicFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="flex w-full flex-col items-center gap-8 border-t border-gray-strong bg-white/86 px-6 py-16 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-10 md:flex-row md:items-start">
        <div className="space-y-4 text-center md:text-left">
          <Link href="/" className="inline-flex items-center gap-2" aria-label="NeutroLoop Energy home">
            <BrandLogo imageClassName="h-14 w-auto max-w-[104px] object-contain" />
          </Link>
          <p className="max-w-xs text-sm text-charcoal/60">
            Engineered for a cleaner tomorrow through local waste collection, gas refining, and
            circular delivery.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="flex flex-col gap-3">
              <p className="text-sm font-bold text-forest">{category}</p>
              <nav className="flex flex-col gap-2">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm text-charcoal/60 transition-colors hover:text-eco"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 h-px w-full bg-gray-strong/30" />

      <div className="flex w-full flex-col items-center justify-between gap-4 text-sm text-charcoal/60 sm:flex-row">
        <span>&copy; {currentYear} NeutroLoop Energy. All rights reserved.</span>
        <div className="flex gap-4">
          <button className="transition-colors hover:text-eco" aria-label="Public site" type="button">
            <Globe2 className="h-5 w-5" aria-hidden="true" />
          </button>
          <button className="transition-colors hover:text-eco" aria-label="Share" type="button">
            <Share2 className="h-5 w-5" aria-hidden="true" />
          </button>
          <button className="transition-colors hover:text-eco" aria-label="Language" type="button">
            <Languages className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
