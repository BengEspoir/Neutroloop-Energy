'use client';

import Link from 'next/link';
import {
  BarChart3,
  Building2,
  CalendarCheck,
  Factory,
  Gauge,
  HardHat,
  HelpCircle,
  LayoutDashboard,
  PackageCheck,
  Receipt,
  Settings,
  ShieldCheck,
  Truck,
  Users,
  Wallet,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import { BrandLogo } from '@/components/brand/BrandLogo';

const adminLinks = [
  { label: 'Dashboard', href: '/admin', Icon: LayoutDashboard },
  { label: 'User Accounts', href: '/admin/users', Icon: Users },
  { label: 'Business Partners', href: '/admin/partners', Icon: Building2 },
  { label: 'Waste Pickups', href: '/admin/pickups', Icon: Truck },
  { label: 'Operations', href: '/admin/operations', Icon: HardHat },
  { label: 'Processing Plants', href: '/admin/plants', Icon: Factory },
  { label: 'Gas Inventory', href: '/admin/inventory', Icon: PackageCheck },
  { label: 'Gas Orders', href: '/admin/orders', Icon: Receipt },
  { label: 'Manage Stations', href: '/admin/stations', Icon: Factory },
  { label: 'System Settings', href: '/admin/settings', Icon: Settings },
];

const householdLinks = [
  { label: 'Dashboard', href: '/household', Icon: LayoutDashboard },
  { label: 'Pickups', href: '/household/pickups', Icon: CalendarCheck },
  { label: 'Gas Orders', href: '/household/orders', Icon: PackageCheck },
  { label: 'Rewards', href: '/household/rewards', Icon: Wallet },
  { label: 'Impact', href: '/household/impact', Icon: Gauge },
];

const partnerLinks = [
  { label: 'Dashboard', href: '/partner', Icon: LayoutDashboard },
  { label: 'Bulk Deliveries', href: '/partner/deliveries', Icon: Truck },
  { label: 'Waste Supply', href: '/partner/waste', Icon: Receipt },
  { label: 'ESG Reports', href: '/partner/reports', Icon: BarChart3 },
  { label: 'Invoices', href: '/partner/invoices', Icon: Wallet },
];

const driverLinks = [
  { label: 'Dashboard', href: '/driver', Icon: LayoutDashboard },
  { label: 'My Route', href: '/driver/route', Icon: Truck },
  { label: 'Completed', href: '/driver/completed', Icon: CalendarCheck },
  { label: 'Safety', href: '/driver/safety', Icon: ShieldCheck },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  let links = adminLinks;
  if (pathname.startsWith('/household')) links = householdLinks;
  if (pathname.startsWith('/partner')) links = partnerLinks;
  if (pathname.startsWith('/driver')) links = driverLinks;
  if (pathname.startsWith('/station-manager')) links = adminLinks;
  if (pathname.startsWith('/super-admin')) links = adminLinks;

  return (
    <aside className="dashboard-sidebar flex h-full flex-col overflow-hidden">
      <div className="mb-10 flex items-center gap-3">
        <BrandLogo imageClassName="h-12 w-auto max-w-[58px] object-contain" />
        <div>
          <p className="font-black text-forest">NeutroLoop</p>
          <p className="text-[10px] font-black uppercase tracking-widest text-charcoal/60">Operational Center</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar pr-2">
        {links.map((link) => {
          const Icon = link.Icon;
          const isActive = pathname === link.href || (link.href.length > 2 && pathname.startsWith(link.href));

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-bold transition-all active:scale-95 ${
                isActive
                  ? 'bg-lime text-forest shadow-sm'
                  : 'text-charcoal/78 hover:bg-mint hover:text-forest'
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 space-y-2 border-t border-forest/10 pt-6">
        <button className="w-full rounded-xl bg-gradient-eco px-4 py-3 text-sm font-bold text-forest shadow-md transition-all hover:brightness-110 active:scale-[0.98]">
          Upgrade Plan
        </button>
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-charcoal/70 transition-colors hover:text-forest"
        >
          <HelpCircle className="h-5 w-5" />
          <span>Support</span>
        </Link>
      </div>
    </aside>
  );
}
