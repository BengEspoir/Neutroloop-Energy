import Link from 'next/link';
import Image from 'next/image';
import { BadgeDollarSign, CalendarCheck, Globe2, Recycle, Smartphone, Truck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';

type Feature = {
  title: string;
  description: string;
  Icon: LucideIcon;
};

const steps = [
  {
    title: 'Schedule Online',
    description: 'Use the future app flow to select pickup windows that match your household routine.',
  },
  {
    title: 'We Collect',
    description: 'A clean-energy fleet collects sorted organic waste and routes it to processing.',
  },
  {
    title: 'We Convert',
    description: 'Waste is transformed into renewable gas at a controlled processing facility.',
  },
  {
    title: 'You Benefit',
    description: 'Future reward paths can convert participation into energy credits or impact records.',
  },
];

const features: Feature[] = [
  {
    Icon: Smartphone,
    title: 'Easy scheduling',
    description: 'Plan pickups with a mobile-first workflow once product functionality begins.',
  },
  {
    Icon: Recycle,
    title: 'Zero-waste mindset',
    description: 'Organic material is routed toward reuse instead of landfill disposal.',
  },
  {
    Icon: BadgeDollarSign,
    title: 'Reward-ready',
    description: 'Prepared for future credits, billing offsets, and circular participation rewards.',
  },
  {
    Icon: Globe2,
    title: 'Track impact',
    description: 'Designed for real-time reporting on waste diverted and energy generated.',
  },
];

const faqItems = [
  {
    question: 'What can I put in my NeutroLoop bin?',
    answer:
      'Food scraps, garden waste, compostable packaging, and other organic materials are planned as supported categories.',
  },
  {
    question: 'How often will you collect?',
    answer:
      'Pickup cadence will depend on household size, bin capacity, and neighborhood route availability.',
  },
  {
    question: 'How do I track rewards?',
    answer:
      'A future dashboard will show collection history, energy credits, and environmental impact metrics.',
  },
  {
    question: 'Is there a membership fee?',
    answer:
      'Pricing is not implemented yet. Membership details will be finalized with the production billing flow.',
  },
];

const pickupImage = '/images/phase2/household-pickup.svg';

export default function HouseholdPickupPage() {
  return (
    <main className="public-shell subtle-grid-bg">
      <section className="public-section overflow-hidden">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal className="space-y-6">
            <span className="public-eyebrow">Residential services</span>
            <h1 className="text-5xl font-black leading-tight text-forest md:text-6xl">
              Schedule Waste Pickup from Your Home
            </h1>
            <p className="text-lg text-charcoal/70">
              Residents can request waste pickup, track collection history, and contribute to a
              cleaner energy future through our advanced circular economy network.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/register" className="btn-primary">
                Book a Pickup
              </Link>
              <Link href="/how-it-works" className="btn-outline">
                View Schedule
              </Link>
            </div>
          </Reveal>
          <Reveal delay={140} variant="scale" className="media-card relative h-[500px]">
            <Image
              src={pickupImage}
              alt="Modern sustainable waste bins outside a residential home"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 pb-12 md:grid-cols-12">
        <Reveal className="public-card md:col-span-8 p-8">
          <h2 className="mb-3 text-2xl font-black text-forest">Track Collection History</h2>
          <p className="mb-8 max-w-md text-sm leading-6 text-charcoal/64">
            Monitor your household&apos;s contribution to renewable energy generation with real-time
            analytics.
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-charcoal/50">Total pickups</p>
              <p className="mt-2 text-4xl font-black text-forest">24</p>
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-charcoal/50">Energy created</p>
              <p className="mt-2 text-4xl font-black text-forest">142 kWh</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={100} className="public-card border-l-4 border-forest md:col-span-4 p-8">
          <div className="mb-20 flex h-12 w-12 items-center justify-center rounded-xl bg-gray text-forest">
            <Recycle className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mb-3 text-2xl font-black text-forest">Verified Impact</h2>
          <p className="text-sm leading-6 text-charcoal/64">
            Every kilogram of waste is tracked from pickup to energy conversion.
          </p>
        </Reveal>
        <Reveal delay={180} className="public-card bg-forest p-8 text-white md:col-span-4">
          <CalendarCheck className="mb-6 h-8 w-8 text-lime" aria-hidden="true" />
          <h2 className="text-2xl font-black">Next Pickup</h2>
          <p className="mt-2 text-white/70">Thursday, Oct 12th</p>
          <p className="text-sm text-white/50">Confirmed - 08:00 AM</p>
        </Reveal>
        <Reveal delay={240} className="public-card flex items-center gap-6 p-8 md:col-span-8">
          <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl bg-gray text-forest">
            <BadgeDollarSign className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <h2 className="mb-2 text-2xl font-black text-forest">Join the Loop Rewards</h2>
            <p className="text-sm leading-6 text-charcoal/64">
              Earn credits toward your utility bill for every successful waste diversion.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="public-section bg-mint">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-16 text-center text-4xl font-black text-forest">How pickup works</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal as="article" key={step.title} delay={index * 80} className="public-card space-y-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-eco text-lg font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="text-lg font-bold text-forest">{step.title}</h3>
                <p className="text-sm text-charcoal/70">{step.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="public-section">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-16 text-center text-4xl font-black text-forest">
            Why households choose NeutroLoop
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

      <section className="public-section bg-gray">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-16 text-center text-4xl font-black text-forest">
            Frequently asked questions
          </h2>
          <div className="space-y-6">
            {faqItems.map((item) => (
              <article key={item.question} className="public-card p-6">
                <h3 className="mb-3 text-lg font-bold text-forest">{item.question}</h3>
                <p className="text-charcoal/70">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <Reveal className="public-card mx-auto max-w-3xl bg-forest p-12 text-center" variant="scale">
          <CalendarCheck className="mx-auto mb-6 h-12 w-12 text-lime" aria-hidden="true" />
          <h2 className="mb-6 text-4xl font-black text-white">Ready to start?</h2>
          <p className="mb-8 text-white/80">
            Join households preparing to earn rewards while reducing local waste.
          </p>
          <Link href="/register" className="btn-primary">
            Request Your Pickup
            <Truck className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
