import type { ReactNode } from 'react';
import { PublicHeader } from '@/components/public/PublicHeader';
import { PublicFooter } from '@/components/public/PublicFooter';

export default function PublicLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <PublicHeader />
      <div className="flex-1 pt-20">{children}</div>
      <PublicFooter />
    </div>
  );
}
