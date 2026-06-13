import Link from 'next/link';
import Image from 'next/image';
import { BarChart3, Bot, CheckCircle2, Cloud, Factory, Handshake, Play, Radio, Recycle, Users, Wind } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';

type ImpactCard = {
  title: string;
  value: string;
  unit?: string;
  description: string;
  span: string;
  Icon: LucideIcon;
};

const impactCards: ImpactCard[] = [
  {
    Icon: Recycle,
    title: 'Waste diverted',
    value: '842,000',
    unit: 'Metric tons',
    description:
      'Smart collection centers can route organic waste away from landfills and toward usable energy.',
    span: 'md:col-span-8',
  },
  {
    Icon: Wind,
    title: 'Gas produced',
    value: '2.4',
    unit: 'M m3',
    description: 'Production efficiency shown with sample operating data.',
    span: 'md:col-span-4',
  },
  {
    Icon: Cloud,
    title: 'CO2 reduced',
    value: '156',
    unit: 'Million tons',
    description: 'Equivalent impact metrics will be calculated from real operations later.',
    span: 'md:col-span-4',
  },
  {
    Icon: Users,
    title: 'Households served',
    value: '12,450',
    description: 'Reliable clean energy delivered to participating communities.',
    span: 'md:col-span-4',
  },
  {
    Icon: Handshake,
    title: 'Partners onboarded',
    value: '85',
    unit: 'Municipalities',
    description: 'Partner participation count uses sample data until live reporting is connected.',
    span: 'md:col-span-4',
  },
];

const technologies = [
  {
    Icon: Bot,
    title: 'AI-driven optimization',
    description:
      'Future forecasting will help predict waste generation and collection capacity.',
  },
  {
    Icon: Radio,
    title: 'Real-time tracking',
    description:
      'Sensor and status data will support visibility across collection, processing, and delivery.',
  },
  {
    Icon: Factory,
    title: 'Advanced refining',
    description:
      'Processing systems focus on gas purity, safety, and measurable conversion performance.',
  },
];

const conversionImage = '/images/phase2/reactor-plant.svg';

export default function ImpactPage() {
  return (
    <main className="public-shell subtle-grid-bg">
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <Reveal>
        <div className="public-eyebrow">
          <BarChart3 className="h-4 w-4" aria-hidden="true" />
          Global impact report 2024
        </div>
        <h1 className="mb-6 mt-6 max-w-3xl text-4xl font-black text-charcoal md:text-6xl">
          Measuring cleaner communities and smarter energy
        </h1>
        <p className="max-w-2xl text-lg text-charcoal/60">
          NeutroLoop is designed to transform municipal and household waste into renewable energy
          assets. Current public metrics use sample data while preserving the final reporting structure.
        </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {impactCards.map((card, index) => {
            const Icon = card.Icon;
            const isPrimary = index === 0;
            const isDark = index === 2;

            return (
              <Reveal
                as="article"
                key={card.title}
                delay={index * 80}
                className={`${card.span} ${
                  isDark ? 'bg-forest text-white' : 'public-card'
                } relative overflow-hidden rounded-2xl p-8 transition-all hover:shadow-md`}
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <Icon
                      className={`h-10 w-10 ${isDark ? 'text-lime' : 'text-eco'}`}
                      aria-hidden="true"
                    />
                    <h2 className={`mt-4 text-2xl font-black ${isDark ? 'text-white' : 'text-charcoal'}`}>
                      {card.title}
                    </h2>
                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className={`text-5xl font-black ${isDark ? 'text-white' : 'text-charcoal'}`}>
                        {card.value}
                      </span>
                      {card.unit ? (
                        <span className={isDark ? 'text-white/70' : 'text-charcoal/60'}>{card.unit}</span>
                      ) : null}
                    </div>
                  </div>
                  {isPrimary ? (
                    <span className="rounded-full bg-eco/10 px-3 py-1 text-sm font-bold text-eco">
                      +12% sample trend
                    </span>
                  ) : null}
                </div>
                <p className={isDark ? 'text-white/70' : 'text-charcoal/60'}>{card.description}</p>
                {isPrimary ? (
                  <div className="mt-6 flex h-24 gap-1">
                    {[40, 60, 55, 80, 95].map((height) => (
                      <div
                        key={height}
                        className="flex-1 self-end rounded-t-sm bg-gradient-to-t from-eco to-eco/30"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                ) : null}
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="public-section bg-gray/10">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <Reveal>
            <h2 className="mb-6 text-3xl font-black text-charcoal md:text-5xl">
              The energy conversion loop
            </h2>
            <p className="mb-8 text-lg text-charcoal/60">
              The planned thermal processing unit workflow converts sorted organic material into
              usable gas while keeping impact metrics attached to each operating stage.
            </p>
            <ul className="space-y-4">
              {[
                {
                  title: 'Smart sorting',
                  description: 'High-yield organic material is identified and routed for processing.',
                },
                {
                  title: 'Controlled digestion',
                  description: 'Anaerobic processes create biogas and nutrient-rich byproducts.',
                },
              ].map((item, index) => (
                <li key={item.title} className="flex gap-4">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-eco/20 font-bold text-eco">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-charcoal">{item.title}</h3>
                    <p className="text-sm text-charcoal/60">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/how-it-works" className="btn-primary mt-8">
              Learn More About the Loop
            </Link>
          </Reveal>
          <Reveal delay={120} variant="scale" className="relative aspect-square overflow-hidden rounded-2xl bg-forest shadow-lg">
            <Image
              alt="Energy conversion pipework"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-full w-full object-cover opacity-80"
              src={conversionImage}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                className="flex h-20 w-20 items-center justify-center rounded-full bg-eco text-charcoal shadow-lg transition-transform hover:scale-110"
                type="button"
                aria-label="Play impact overview"
              >
                <Play className="h-8 w-8 fill-current" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="public-section">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-3xl font-black text-charcoal md:text-5xl">
            Precision engineering
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {technologies.map((tech) => {
              const Icon = tech.Icon;
              return (
                <Reveal as="article" key={tech.title} className="public-card p-8">
                  <Icon className="mb-4 h-10 w-10 text-eco" aria-hidden="true" />
                  <h3 className="mb-3 text-lg font-bold text-charcoal">{tech.title}</h3>
                  <p className="text-charcoal/60">{tech.description}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-forest px-6 py-24 text-center text-white">
        <Reveal className="mx-auto max-w-2xl">
          <CheckCircle2 className="mx-auto mb-6 h-12 w-12 text-lime" aria-hidden="true" />
          <h2 className="mb-6 text-3xl font-black md:text-4xl">Drive impact in your community</h2>
          <p className="mb-8 text-lg text-white/70">
            Every community can become a circular energy hub.
          </p>
          <Link href="/contact" className="btn-primary">
            Get Started Today
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
