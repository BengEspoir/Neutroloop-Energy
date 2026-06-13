'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  Factory,
  Gauge,
  LayoutDashboard,
  PackageCheck,
  Recycle,
  ShieldCheck,
  Truck,
  Users,
  Wallet,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { DashboardSidebar } from '../layout/DashboardSidebar';
import { DashboardTopbar } from '../layout/DashboardTopbar';

type DashboardCardProps = {
  title: string;
};

type Metric = {
  label: string;
  value: string;
  trend: string;
  Icon: LucideIcon;
};

type DashboardProfile = {
  role: string;
  headline: string;
  description: string;
  metrics: Metric[];
  actions: string[];
  activities: Array<{ id: string; type: string; status: string; time: string }>;
};

const dashboardProfiles: Record<string, DashboardProfile> = {
  'Household Dashboard': {
    role: 'Household',
    headline: 'Your circular energy home base.',
    description: 'Preview pickups, gas deliveries, household rewards, and local impact metrics.',
    metrics: [
      { label: 'Upcoming Pickups', value: '2', trend: 'This week', Icon: CalendarCheck },
      { label: 'Gas Orders', value: '1', trend: 'In delivery', Icon: PackageCheck },
      { label: 'Waste Diverted', value: '84 kg', trend: '+12 kg month', Icon: Recycle },
      { label: 'Credits Earned', value: '240', trend: 'Mock points', Icon: Wallet },
    ],
    actions: ['Schedule pickup', 'Order gas', 'View rewards'],
    activities: [
      { id: 'HH-1024', type: 'Pickup scheduled', status: 'Confirmed', time: 'Today' },
      { id: 'HH-1018', type: 'Gas order', status: 'In transit', time: 'Yesterday' },
      { id: 'HH-1009', type: 'Reward update', status: 'Posted', time: 'Mon' },
    ],
  },
  'Partner Dashboard': {
    role: 'Partner',
    headline: 'Waste program and ESG command center.',
    description: 'Preview bulk deliveries, partner reporting, invoices, and conversion impact.',
    metrics: [
      { label: 'Bulk Deliveries', value: '18', trend: '+4 this month', Icon: Truck },
      { label: 'Waste Supplied', value: '42.6 T', trend: '+8% cycle', Icon: Recycle },
      { label: 'Energy Credit', value: '96 MWh', trend: 'Estimated', Icon: Gauge },
      { label: 'Reports Ready', value: '5', trend: 'Mock exports', Icon: BarChart3 },
    ],
    actions: ['Book delivery', 'Export ESG report', 'Review invoices'],
    activities: [
      { id: 'PR-2041', type: 'Bulk drop-off', status: 'Queued', time: 'Today' },
      { id: 'PR-2037', type: 'ESG report', status: 'Ready', time: 'Tue' },
      { id: 'PR-2029', type: 'Partner invoice', status: 'Draft', time: 'Mon' },
    ],
  },
  'Driver Dashboard': {
    role: 'Driver',
    headline: 'Route execution and delivery overview.',
    description: 'Preview assigned pickups, delivery stops, route status, and safety reminders.',
    metrics: [
      { label: 'Assigned Stops', value: '12', trend: 'Today', Icon: Truck },
      { label: 'Completed', value: '7', trend: '58% route', Icon: CalendarCheck },
      { label: 'Cylinder Drops', value: '4', trend: 'Remaining', Icon: PackageCheck },
      { label: 'Safety Score', value: '98%', trend: 'Mock score', Icon: ShieldCheck },
    ],
    actions: ['View route', 'Confirm pickup', 'Report issue'],
    activities: [
      { id: 'DR-1192', type: 'Pickup stop', status: 'Completed', time: '09:20' },
      { id: 'DR-1193', type: 'Cylinder delivery', status: 'Next', time: '10:10' },
      { id: 'DR-1194', type: 'Station handoff', status: 'Pending', time: '11:30' },
    ],
  },
  'Station Manager Dashboard': {
    role: 'Station Manager',
    headline: 'Station inventory and local supply view.',
    description: 'Preview cylinder stock, station orders, driver handoffs, and safety status.',
    metrics: [
      { label: 'Full Cylinders', value: '420', trend: 'Station stock', Icon: PackageCheck },
      { label: 'Orders Today', value: '36', trend: '+9 pending', Icon: BarChart3 },
      { label: 'Driver Handoffs', value: '8', trend: 'Scheduled', Icon: Truck },
      { label: 'Safety Checks', value: '100%', trend: 'Mock complete', Icon: ShieldCheck },
    ],
    actions: ['Review inventory', 'Approve handoff', 'Create station order'],
    activities: [
      { id: 'ST-4310', type: 'Inventory sync', status: 'Complete', time: 'Today' },
      { id: 'ST-4307', type: 'Driver handoff', status: 'Scheduled', time: '10:45' },
      { id: 'ST-4302', type: 'Safety review', status: 'Passed', time: 'Yesterday' },
    ],
  },
  'Admin Dashboard': {
    role: 'Admin',
    headline: 'NeutroLoop operations command center.',
    description:
      'Manage pickups, drivers, processing, inventory, gas orders, stations, users, and circular energy performance.',
    metrics: [
      { label: 'Total Users', value: '1,240', trend: '+8% cycle', Icon: Users },
      { label: 'Active Gas Orders', value: '96', trend: '24 urgent', Icon: PackageCheck },
      { label: 'Waste Processed', value: '842 T', trend: '+12% trend', Icon: Recycle },
      { label: 'Revenue', value: '$142k', trend: 'Mock month', Icon: Wallet },
    ],
    actions: ['Review orders', 'Assign drivers', 'Check processing'],
    activities: [
      { id: 'OP-9044', type: 'Waste pickup', status: 'Assigned', time: '08:45' },
      { id: 'OP-9041', type: 'Gas order', status: 'Paid', time: '08:20' },
      { id: 'OP-9038', type: 'Inventory sync', status: 'Complete', time: '07:55' },
    ],
  },
  'Super Admin Dashboard': {
    role: 'Super Admin',
    headline: 'Network governance and platform health.',
    description: 'Preview regional operations, role controls, compliance signals, and growth metrics.',
    metrics: [
      { label: 'Regions', value: '14', trend: 'Mock active', Icon: LayoutDashboard },
      { label: 'Platform Users', value: '8,420', trend: '+11% cycle', Icon: Users },
      { label: 'Processing Plants', value: '22', trend: '4 pending', Icon: Factory },
      { label: 'Risk Alerts', value: '3', trend: 'Review today', Icon: ShieldCheck },
    ],
    actions: ['Review regions', 'Audit access', 'Open compliance queue'],
    activities: [
      { id: 'SA-8011', type: 'Role audit', status: 'Needs review', time: 'Today' },
      { id: 'SA-8007', type: 'Region report', status: 'Ready', time: 'Yesterday' },
      { id: 'SA-8002', type: 'Plant approval', status: 'Pending', time: 'Mon' },
    ],
  },
};

const fleetMapImage = '/images/phase2/fleet-map.svg';

export function DashboardCard({ title }: DashboardCardProps) {
  const profile = dashboardProfiles[title] ?? dashboardProfiles['Admin Dashboard'];
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="dashboard-shell relative">
      <div
        className={`dashboard-sidebar-container ${isSidebarOpen ? 'is-open' : ''}`}
        onClick={() => setIsSidebarOpen(false)}
      >
        <DashboardSidebar />
      </div>

      <main className="min-w-0 flex-1 flex flex-col h-screen overflow-hidden">
        <div className="lg:hidden flex items-center justify-between border-b border-forest/10 bg-white px-6 h-16 shrink-0 z-20">
           <div className="flex items-center gap-3">
              <button
                className="p-2 -ml-2 text-forest"
                onClick={() => setIsSidebarOpen(true)}
              >
                <LayoutDashboard className="h-6 w-6" />
              </button>
              <h1 className="font-black text-forest text-sm uppercase tracking-widest">{profile.role}</h1>
           </div>
           <span className="dashboard-status-pill text-[10px]">Mock</span>
        </div>

        <div className="hidden lg:block">
          <DashboardTopbar role={profile.role} title={title} />
        </div>

        <div className="dashboard-main flex-1 overflow-y-auto custom-scrollbar space-y-8">
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="max-w-4xl text-4xl font-black text-forest md:text-5xl leading-tight">
              {profile.headline}
            </h2>
            <p className="mt-4 max-w-3xl text-lg text-charcoal/65 font-medium leading-relaxed">
              {profile.description}
            </p>
          </section>

          <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {profile.metrics.map((metric, index) => {
              const Icon = metric.Icon;
              return (
                <article
                  key={metric.label}
                  className="dashboard-kpi-card min-h-44 p-6 transition-all hover:-translate-y-1 hover:shadow-lg animate-in fade-in slide-in-from-bottom-4"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-eco/10 text-eco">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-lime/20 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-forest">
                      {metric.trend}
                    </span>
                  </div>
                  <p className="text-xs font-black uppercase tracking-widest text-charcoal/40">{metric.label}</p>
                  <h3 className="mt-2 text-3xl font-black text-forest">{metric.value}</h3>
                </article>
              );
            })}
          </section>

          <section className="grid grid-cols-1 gap-6 xl:grid-cols-[0.72fr_1.28fr]">
            <div className="dashboard-kpi-card p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black text-forest">Quick Actions</h3>
                <span className="text-[10px] font-black uppercase tracking-widest text-eco">Operational shortcuts</span>
              </div>
              <div className="space-y-4">
                {profile.actions.map((action) => (
                  <button
                    key={action}
                    type="button"
                    className="group flex w-full items-center gap-4 rounded-2xl border border-forest/10 bg-white/50 p-4 text-left font-bold text-charcoal transition-all hover:border-eco/30 hover:bg-mint hover:shadow-md active:scale-[0.98]"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-eco text-white shadow-sm transition-transform group-hover:rotate-12">
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="flex-1">{action}</span>
                  </button>
                ))}
              </div>

              <div className="pt-4">
                <div className="rounded-2xl bg-forest p-6 text-white overflow-hidden relative group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Recycle className="h-24 w-24" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest text-lime mb-2">Platform status</p>
                  <p className="text-sm font-medium text-white/80 leading-relaxed relative z-10">
                    All processing plants are operating within normal conversion parameters. Next sync in 42m.
                  </p>
                </div>
              </div>
            </div>

            <div className="dashboard-kpi-card relative min-h-[430px] overflow-hidden">
              <Image
                src={fleetMapImage}
                alt="Fleet tracking map"
                fill
                sizes="(min-width: 1280px) 55vw, 100vw"
                className="object-cover"
              />
              <div className="absolute left-8 top-8 rounded-full bg-white/90 px-5 py-3 text-sm font-black text-forest shadow-soft backdrop-blur">
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-eco" />
                14 Drivers Active
              </div>
              <div className="absolute right-8 top-8 flex gap-3">
                <button type="button" className="rounded-xl bg-white/90 p-3 text-forest shadow-soft backdrop-blur">
                  <Gauge className="h-5 w-5" aria-hidden="true" />
                </button>
                <button type="button" className="rounded-xl bg-white/90 p-3 text-forest shadow-soft backdrop-blur">
                  <LayoutDashboard className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <div className="absolute bottom-8 right-8 flex max-w-sm items-center gap-4 rounded-3xl bg-white/86 p-5 text-forest shadow-card backdrop-blur">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-lime text-forest">
                  <Truck className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-charcoal/50">
                    Next Scheduled Delivery
                  </p>
                  <p className="mt-1 font-black">Station #082 - North District</p>
                  <p className="text-sm text-charcoal/60">Arriving in 14 mins</p>
                </div>
              </div>
            </div>

            <div className="dashboard-kpi-card flex flex-col overflow-hidden xl:col-span-2">
              <div className="flex items-center justify-between border-b border-forest/10 p-8">
                <div>
                  <h3 className="text-xl font-black text-forest">Recent Operations Activity</h3>
                  <p className="text-xs text-charcoal/50 mt-1 font-medium">Real-time signal feed sample</p>
                </div>
                <div className="flex gap-2">
                   <span className="dashboard-status-pill">Live Feed</span>
                </div>
              </div>
              <div className="overflow-x-auto flex-1">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="bg-gray/20 text-charcoal/40 border-b border-forest/5">
                    <tr>
                      <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest">Activity ID</th>
                      <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest">Type</th>
                      <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest">Status</th>
                      <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-forest/5">
                    {profile.activities.map((activity) => (
                      <tr key={activity.id} className="group transition-colors hover:bg-mint/30">
                        <td className="px-8 py-5 font-bold text-forest">{activity.id}</td>
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-3">
                            <div className="h-2 w-2 rounded-full bg-eco" />
                            <span className="font-semibold text-charcoal/80">{activity.type}</span>
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <span className={`dashboard-status-pill ${
                            activity.status === 'Confirmed' || activity.status === 'Complete' || activity.status === 'Ready' || activity.status === 'Passed'
                            ? 'bg-eco/10 text-forest'
                            : 'bg-lime/20 text-forest'
                          }`}>
                            {activity.status}
                          </span>
                        </td>
                        <td className="px-8 py-5 text-charcoal/50 font-medium">{activity.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-4 border-t border-forest/5 bg-gray/5 text-center">
                <button className="text-xs font-black uppercase tracking-widest text-eco hover:underline transition-all">
                  View all activity history
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
