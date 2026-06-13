import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BatteryCharging,
  Building2,
  Factory,
  Grid2X2,
  Home,
  Leaf,
  Recycle,
  ShieldCheck,
  Truck,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';

type IconItem = {
  title: string;
  description: string;
  Icon: LucideIcon;
};

const exportImages = {
  refinery: '/images/phase2/refinery-facility.svg',
  residential: '/images/phase2/neighborhood-loop.svg',
  impact: '/images/phase2/impact-landscape.svg',
};

const circularSteps: IconItem[] = [
  {
    title: 'Collect',
    description: 'Smart scheduling for waste pickup from your doorstep.',
    Icon: Truck,
  },
  {
    title: 'Refine',
    description: 'Advanced bio-digestion turns organics into raw biogas.',
    Icon: Factory,
  },
  {
    title: 'Purify',
    description: 'Scrubbing process ensures 99% pure biomethane energy.',
    Icon: ShieldCheck,
  },
  {
    title: 'Deliver',
    description: 'Refined gas cylinders delivered back to the community.',
    Icon: BatteryCharging,
  },
  {
    title: 'Power',
    description: 'Clean fuel for cooking, heating, and sustainable living.',
    Icon: Zap,
  },
];

const services = [
  {
    title: 'Residential Loop',
    description:
      'Doorstep waste collection and cylinder exchange for modern households aiming for zero-carbon footprints.',
    Icon: Home,
    href: '/household-pickup',
    image: exportImages.residential,
    span: 'md:col-span-7',
    dark: false,
  },
  {
    title: 'Commercial Partners',
    description: 'Bulk refining and waste management solutions for restaurants, hotels, and campuses.',
    Icon: Building2,
    href: '/partners',
    image: null,
    span: 'md:col-span-5',
    dark: true,
  },
  {
    title: 'Industrial Feed',
    description: 'Large-scale waste-to-energy conversion systems for industrial manufacturing hubs.',
    Icon: Factory,
    href: '/services',
    image: null,
    span: 'md:col-span-4',
    dark: false,
  },
  {
    title: 'Community Microgrids',
    description: 'Decentralized energy networks that power entire neighborhoods using locally generated waste.',
    Icon: Grid2X2,
    href: '/partners',
    image: null,
    span: 'md:col-span-8',
    dark: true,
  },
];

const features: IconItem[] = [
  {
    title: 'Energy Independence',
    description: 'Reduce reliance on fossil fuel markets by leveraging local resources for heating and cooking.',
    Icon: ShieldCheck,
  },
  {
    title: 'Circular Stewardship',
    description: 'Minimize landfill overflow and greenhouse gas emissions through managed bio-conversion.',
    Icon: Recycle,
  },
  {
    title: 'Economic Resilience',
    description: 'Create local jobs and provide affordable energy to underserved communities through our network.',
    Icon: Leaf,
  },
];

const stats = [
  { number: '12M+', label: 'Tons waste processed' },
  { number: '850k', label: 'Homes powered' },
  { number: '42%', label: 'CO2 reduction' },
  { number: '14', label: 'Active countries' },
];

export default function HomePage() {
  return (
    <main className="public-shell subtle-grid-bg">
      <section className="relative overflow-hidden px-6 py-16 md:py-24">
        <span className="brand-orb left-[8%] top-[12%] h-28 w-28" />
        <div className="relative z-10 mx-auto grid min-h-[620px] w-full max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-[0.92fr_1.08fr]">
          <Reveal className="max-w-2xl space-y-6">
            <span className="public-eyebrow">Energy revolution</span>
            <h1 className="text-5xl font-black leading-[0.98] text-forest md:text-7xl">
              From Local Waste to <span className="text-eco">Refined Gas</span>
            </h1>
            <p className="max-w-xl text-lg leading-8 text-charcoal/72">
              NeutroLoop Energy helps households, businesses, and communities transform waste into
              clean, usable energy through smart collection, refining, and delivery.
            </p>
            <div className="flex w-full flex-col gap-4 pt-2 sm:w-auto sm:flex-row">
              <Link href="/household-pickup" className="btn-primary">
                Request Waste Pickup
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/gas-delivery" className="btn-outline">
                Order Refined Gas
              </Link>
            </div>
          </Reveal>

          <Reveal delay={160} variant="scale" className="relative">
            <div className="media-card relative aspect-[0.92] max-h-[560px] min-h-[380px] w-full overflow-hidden md:aspect-square">
              <Image
                src={exportImages.refinery}
                alt="Modern bio-refinery facility with green-lit clean energy technology"
                fill
                priority
                sizes="(min-width: 768px) 52vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/60 via-transparent to-transparent" />
              <span className="absolute bottom-8 right-8 text-xs font-black uppercase tracking-widest text-white/85">
                Biomethane energy
              </span>
            </div>
            <div className="glass-panel float-soft absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl p-4 md:-left-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-gradient text-white">
                <Leaf className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <div className="font-black text-forest">94%</div>
                <div className="text-xs font-medium text-charcoal/60">Efficiency rate</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="public-section bg-surface-strong/45">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-16 text-center">
            <h2 className="mb-3 text-4xl font-black text-forest md:text-5xl">
              How The Circular Loop Works
            </h2>
            <p className="mx-auto max-w-2xl text-charcoal/64">
              Five simple steps to a zero-waste energy future.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
            {circularSteps.map((step, index) => {
              const Icon = step.Icon;
              return (
                <Reveal key={step.title} delay={index * 80} className="space-y-4 text-center">
                  <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-white text-eco shadow-md">
                    <Icon className="h-8 w-8" aria-hidden="true" />
                    <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-forest text-xs font-black text-white">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-forest">{step.title}</h3>
                  <p className="px-1 text-sm leading-6 text-charcoal/60">{step.description}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="public-section">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="mb-3 text-4xl font-black leading-none text-forest md:text-5xl">
                Integrated Energy Services
              </h2>
              <p className="text-charcoal/64">
                Tailored solutions for every scale of the sustainability journey.
              </p>
            </div>
            <Link href="/services" className="btn-outline">
              View All Services
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {services.map((service, index) => {
              const Icon = service.Icon;
              return (
                <Reveal
                  key={service.title}
                  delay={index * 80}
                  className={`${service.span} service-tile group relative overflow-hidden p-8 ${
                    service.dark ? 'bg-forest text-white' : 'text-charcoal'
                  }`}
                  variant="scale"
                >
                  {service.image ? (
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(min-width: 768px) 58vw, 100vw"
                      className="absolute inset-0 object-cover opacity-[0.24] transition-opacity duration-500 group-hover:opacity-[0.38]"
                    />
                  ) : null}
                  <div className="relative z-10 flex h-full min-h-[210px] flex-col items-start">
                    <Icon
                      className={`mb-5 h-10 w-10 ${service.dark ? 'text-lime' : 'text-eco'}`}
                      aria-hidden="true"
                    />
                    <h3 className={`mb-3 max-w-sm text-2xl font-black ${service.dark ? 'text-white' : 'text-forest'}`}>
                      {service.title}
                    </h3>
                    <p className={`mb-8 max-w-md text-sm leading-6 ${service.dark ? 'text-white/75' : 'text-charcoal/64'}`}>
                      {service.description}
                    </p>
                    <Link
                      href={service.href}
                      className={`mt-auto inline-flex items-center gap-2 text-sm font-black transition-all group-hover:gap-3 ${
                        service.dark ? 'text-lime' : 'text-eco'
                      }`}
                    >
                      Learn More
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <Reveal
          className="public-card mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 p-8 md:grid-cols-2 md:p-12"
          variant="scale"
        >
          <div className="space-y-6">
            <h2 className="text-4xl font-black leading-none text-forest md:text-5xl">
              Why NeutroLoop Matters
            </h2>
            <div className="space-y-6">
              {features.map((feature) => {
                const Icon = feature.Icon;
                return (
                  <div key={feature.title} className="flex gap-4">
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-mint text-eco">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-black text-forest">{feature.title}</h3>
                      <p className="max-w-md text-sm leading-6 text-charcoal/64">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="media-card relative h-[440px]">
            <Image
              src={exportImages.impact}
              alt="Sustainability impact landscape with renewable energy tanks"
              fill
              sizes="(min-width: 768px) 42vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/70 to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 text-sm font-semibold italic text-white">
              NeutroLoop is more than just energy; it is a fundamental shift in how we value our
              environment&apos;s resources.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-forest py-16 text-white">
        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border-[42px] border-lime/10" />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 80} className="space-y-2 text-center">
              <div className="pulse-soft text-5xl font-black text-lime md:text-6xl">{stat.number}</div>
              <p className="text-xs font-black uppercase tracking-widest text-white/50">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="public-section">
        <Reveal
          className="public-card mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 p-8 md:grid-cols-2 md:p-12"
          variant="scale"
        >
          <div>
            <h2 className="mb-5 text-4xl font-black leading-none text-forest md:text-5xl">
              Partner with NeutroLoop
            </h2>
            <p className="mb-8 max-w-xl text-lg leading-8 text-charcoal/64">
              Are you a municipality or a large enterprise looking to optimize your waste ecosystem?
              Join our network and become a leader in the circular economy.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/partners" className="btn-primary">
                Become a Partner
              </Link>
              <Link href="/impact" className="btn-outline">
                Case Studies
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {['ECO-CORP', 'CITY-SYNC', 'PURE-FLOW', 'GREEN-GRID'].map((partner, index) => (
              <Reveal
                key={partner}
                delay={index * 70}
                className="flex min-h-16 items-center justify-center rounded-xl bg-white px-4 text-center text-xs font-black text-charcoal/48 shadow-sm"
                variant="scale"
              >
                {partner}
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="px-6 pb-24 pt-6">
        <Reveal className="mx-auto max-w-5xl rounded-[40px] border border-eco/15 bg-mint p-10 text-center shadow-soft md:p-14">
          <h2 className="mb-4 text-4xl font-black text-forest">Start the Circular Loop</h2>
          <p className="mx-auto mb-8 max-w-2xl text-sm leading-6 text-charcoal/62">
            Take the first step towards a sustainable energy future today. Join thousands of
            households already converting waste into warmth.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/household-pickup" className="btn-primary">
              Request Pickup Now
            </Link>
            <Link href="/contact" className="btn-primary">
              Speak to an Expert
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
