import Link from 'next/link';
import Image from 'next/image';
import { BarChart3, CheckCircle2, DollarSign, Flame, Fuel, LockKeyhole, Thermometer, Truck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';

type IconCard = {
  title: string;
  description: string;
  Icon: LucideIcon;
};

const gasTypes = [
  {
    Icon: Flame,
    name: 'Cooking Gas',
    description: 'Pure, clean biogas cylinders for household cooking.',
    benefits: ['99.2% pure', 'Affordable rates', 'Regular delivery'],
  },
  {
    Icon: Thermometer,
    name: 'Heating Gas',
    description: 'Industrial-grade fuel for residential and commercial heating systems.',
    benefits: ['High heat output', 'Efficient', 'Eco-friendly'],
  },
  {
    Icon: Fuel,
    name: 'Vehicle Fuel',
    description: 'Renewable natural gas for sustainable transportation partners.',
    benefits: ['Lower emissions', 'Fuel efficient', 'Cost effective'],
  },
];

const process = [
  {
    title: 'Place Your Order',
    description: 'Order through the future web or app workflow for delivery to your location.',
  },
  {
    title: 'We Prepare',
    description: 'Refined biogas is processed and certified for purity and safety.',
  },
  {
    title: 'Fast Delivery',
    description: 'Delivery teams bring gas cylinders directly to homes, stations, or facilities.',
  },
  {
    title: 'Easy Exchange',
    description: 'Swap empty cylinders for full ones as route availability expands.',
  },
];

const features: IconCard[] = [
  {
    Icon: BarChart3,
    title: 'Real-time tracking',
    description: 'Prepared for future gas usage and delivery schedule visibility.',
  },
  {
    Icon: LockKeyhole,
    title: 'Safety certified',
    description: 'Delivery flows are designed around certified handling and quality controls.',
  },
  {
    Icon: Flame,
    title: 'Carbon-conscious',
    description: 'Use cleaner renewable fuel made from the same communities it serves.',
  },
  {
    Icon: DollarSign,
    title: 'Competitive pricing',
    description: 'Designed for affordability once real pricing and logistics are implemented.',
  },
];

const gasImages = {
  vehicle: '/images/phase2/gas-cylinders.svg',
  map: '/images/phase2/station-network.svg',
};

export default function GasDeliveryPage() {
  return (
    <main className="public-shell subtle-grid-bg">
      <section className="public-section overflow-hidden">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal className="space-y-6">
            <span className="public-eyebrow">Premium energy solutions</span>
            <h1 className="text-5xl font-black leading-tight text-forest md:text-6xl">
              Order Refined Gas Directly to Your Door
            </h1>
            <p className="text-lg text-charcoal/70">
              NeutroLoop makes clean energy access easier by allowing households to request
              refined gas delivery when needed. Sustainable power, delivered with precision.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/register" className="btn-primary">
                Order Gas
              </Link>
              <Link href="/contact" className="btn-outline">
                Learn More
              </Link>
            </div>
          </Reveal>
          <Reveal delay={140} variant="scale" className="media-card relative h-[500px]">
            <Image
              src={gasImages.vehicle}
              alt="NeutroLoop green delivery vehicle in a sustainable neighborhood"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 pb-16 md:grid-cols-12">
        <Reveal className="public-card relative min-h-[230px] overflow-hidden p-8 md:col-span-8">
          <Image
            src={gasImages.map}
            alt="Digital delivery tracking map"
            fill
            sizes="(min-width: 768px) 66vw, 100vw"
            className="object-cover opacity-28"
          />
          <div className="relative z-10 max-w-md">
            <p className="mb-4 text-xs font-black uppercase tracking-widest text-eco">
              Real-time logistics
            </p>
            <h2 className="mb-3 text-2xl font-black text-forest">Precision Delivery Tracking</h2>
            <p className="mb-6 text-sm leading-6 text-charcoal/64">
              Monitor your delivery in real-time from our refinery to your doorstep with GPS accuracy.
            </p>
            <Link href="/login" className="inline-flex items-center gap-2 text-sm font-black text-forest">
              View Live Tracker
            </Link>
          </div>
        </Reveal>
        <Reveal delay={100} className="public-card bg-forest p-8 text-white md:col-span-4">
          <BarChart3 className="mb-10 h-8 w-8 text-lime" aria-hidden="true" />
          <h2 className="mb-2 text-2xl font-black">NeutroFlow Subscriptions</h2>
          <p className="mb-6 text-sm leading-6 text-white/70">
            Never run out. Schedule recurring deliveries at a discounted rate.
          </p>
          <button type="button" className="w-full rounded-lg bg-white py-3 text-sm font-black text-forest">
            Start Subscription
          </button>
        </Reveal>
      </section>

      <section className="public-section bg-mint">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-16 text-center text-4xl font-black text-forest">Our gas solutions</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {gasTypes.map((gas) => {
              const Icon = gas.Icon;
              return (
                <Reveal as="article" key={gas.name} className="public-card space-y-4 p-8" delay={gasTypes.indexOf(gas) * 80}>
                  <Icon className="h-12 w-12 text-eco" aria-hidden="true" />
                  <h3 className="text-2xl font-bold text-forest">{gas.name}</h3>
                  <p className="text-charcoal/70">{gas.description}</p>
                  <ul className="space-y-2 border-t border-gray-strong pt-4">
                    {gas.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-eco" aria-hidden="true" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="public-section">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-16 text-center text-4xl font-black text-forest">
            Delivery process
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {process.map((item, index) => (
              <Reveal as="article" key={item.title} delay={index * 80} className="public-card space-y-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-eco text-lg font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="text-lg font-bold text-forest">{item.title}</h3>
                <p className="text-sm text-charcoal/70">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="public-section bg-gray">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-16 text-center text-4xl font-black text-forest">
            Why choose NeutroLoop gas
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.Icon;
              return (
                <Reveal as="article" key={feature.title} className="public-card flex gap-6 p-8">
                  <Icon className="h-12 w-12 flex-shrink-0 text-eco" aria-hidden="true" />
                  <div>
                    <h3 className="mb-2 text-lg font-bold text-forest">{feature.title}</h3>
                    <p className="text-charcoal/70">{feature.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <Reveal className="public-card mx-auto max-w-3xl bg-forest p-12 text-center" variant="scale">
          <Truck className="mx-auto mb-6 h-12 w-12 text-lime" aria-hidden="true" />
          <h2 className="mb-6 text-4xl font-black text-white">Switch to clean energy</h2>
          <p className="mb-8 text-white/80">
            Prepare your household or business for sustainable gas delivery.
          </p>
          <Link href="/register" className="btn-primary">
            Order Your First Delivery
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
