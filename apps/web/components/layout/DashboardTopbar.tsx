'use client';

import Image from 'next/image';
import { Bell, Menu, Search } from 'lucide-react';
import { useState } from 'react';

type DashboardTopbarProps = {
  role: string;
  title: string;
};

export function DashboardTopbar({ role, title }: DashboardTopbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const avatar = '/images/phase2/team-operations.svg';

  return (
    <header className="dashboard-topbar flex items-center justify-between border-b border-forest/10 bg-white px-6 h-20">
      <div className="flex items-center gap-4">
        <button
          className="p-2 text-forest lg:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <Menu className="h-6 w-6" />
        </button>
        <div className="flex flex-col">
          <p className="text-[10px] font-black uppercase tracking-widest text-eco">{role}</p>
          <h1 className="text-xl font-black text-forest">{title}</h1>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
          <input
            type="text"
            placeholder="Search operations..."
            className="h-10 w-64 rounded-xl border border-gray-strong bg-gray/30 pl-10 pr-4 text-sm outline-none transition-all focus:border-eco focus:ring-2 focus:ring-eco/10"
          />
        </div>

        <button className="relative rounded-xl border border-gray-strong p-2 text-charcoal/60 transition-colors hover:bg-gray/50">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-eco" />
        </button>

        <div className="h-10 w-px bg-gray-strong/50" />

        <button className="flex items-center gap-3 rounded-xl border border-gray-strong p-1.5 pr-3 transition-colors hover:bg-gray/50">
          <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-lime bg-forest text-white">
            <Image src={avatar} alt="Admin user" fill sizes="40px" className="object-cover" />
          </div>
          <div className="text-left hidden sm:block">
            <p className="text-xs font-bold text-forest line-clamp-1">Admin User</p>
            <p className="text-[10px] text-charcoal/50 uppercase font-bold">Standard</p>
          </div>
        </button>

        <div className="flex items-center gap-2">
          <span className="dashboard-status-pill">Phase 1 Preview</span>
        </div>
      </div>
    </header>
  );
}
