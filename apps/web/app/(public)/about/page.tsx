import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Bot, Cpu, FlaskConical, RefreshCw, Target } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';

type AboutCard = {
  title: string;
  description: string;
  Icon: LucideIcon;
};

const missionPoints: AboutCard[] = [
  {
    Icon: Target,
    title: 'Zero waste ambition',
    description:
      'We design systems where organic waste becomes the input for clean fuel, not the end of a product lifecycle.',
  },
  {
    Icon: RefreshCw,
    title: 'Circular energy',
    description:
      'Collection, refining, station supply, and delivery stay connected in one measurable operating loop.',
  },
];

const technologies: AboutCard[] = [
  {
    Icon: Cpu,
    title: 'Processing intelligence',
    description:
      'Operational data helps match waste streams to refining capacity and future routing decisions.',
  },
  {
    Icon: Bot,
    title: 'Loop orchestration',
    description:
      'Future AI workflows will support forecasting, fleet allocation, and inventory planning.',
  },
  {
    Icon: FlaskConical,
    title: 'Bio-refining systems',
    description:
      'Controlled processing turns local organic material into certified refined gas products.',
  },
];

const teamMembers = [
  {
    name: 'Operations Lead',
    role: 'SYSTEMS',
    bio: 'Coordinates collection, processing, and station workflows for local energy loops.',
    image: '/images/phase2/team-operations.svg',
  },
  {
    name: 'Energy Engineer',
    role: 'REFINING',
    bio: 'Owns safety, quality, and conversion standards across processing facilities.',
    image: '/images/phase2/team-engineer.svg',
  },
  {
    name: 'Impact Strategist',
    role: 'SUSTAINABILITY',
    bio: 'Turns circular operations into measurable environmental and business outcomes.',
    image: '/images/phase2/team-impact.svg',
  },
];

const exportImages = {
  hero: '/images/phase2/about-facility.svg',
  tech: '/images/phase2/technology-circuit.svg',
  core: '/images/phase2/reactor-plant.svg',
};

export default function AboutPage() {
  return (
    <main className="public-shell subtle-grid-bg">
      <section className="relative flex min-h-[620px] items-center overflow-hidden px-6 py-20">
        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal className="space-y-6">
            <span className="public-eyebrow">Built for circular energy</span>
            <h1 className="text-5xl font-black leading-tight text-forest md:text-6xl">
              Closing the loop on <span className="text-eco">global energy</span> waste.
            </h1>
            <p className="max-w-xl text-lg text-charcoal/70">
              NeutroLoop Energy is building the operating layer for transforming local waste into
              refined gas through collection, processing, stations, and direct delivery.
            </p>
          </Reveal>
          <Reveal delay={140} variant="scale" className="relative">
            <div className="media-card relative aspect-[4/3] overflow-hidden">
              <Image
                src={exportImages.hero}
                alt="Renewable energy facility integrated with a lush landscape"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/50 to-transparent" />
            </div>
            <div className="glass-panel absolute -bottom-6 -left-4 hidden max-w-xs rounded-xl p-4 shadow-lg md:block">
              <div className="flex items-center gap-3 text-eco">
                <RefreshCw className="h-6 w-6" aria-hidden="true" />
                <span className="text-sm font-bold">Circular mission</span>
              </div>
              <p className="mt-2 text-sm text-charcoal/60">
                Designed to reduce landfill pressure while expanding clean energy access.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="public-section bg-mint">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 lg:flex-row">
          <div className="lg:w-1/3">
            <h2 className="sticky top-28 text-3xl font-black text-forest md:text-4xl">
              Our mission and operating vision
            </h2>
          </div>
          <div className="space-y-8 lg:w-2/3">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {missionPoints.map((point) => {
                const Icon = point.Icon;
                return (
                  <Reveal as="article" key={point.title} className="public-card p-6">
                    <Icon className="mb-4 h-8 w-8 text-eco" aria-hidden="true" />
                    <h3 className="mb-3 text-xl font-bold text-forest">{point.title}</h3>
                    <p className="text-charcoal/70">{point.description}</p>
                  </Reveal>
                );
              })}
            </div>
            <div className="media-card relative h-96 w-full overflow-hidden">
              <Image
                src={exportImages.tech}
                alt="Advanced clean technology circuitry glowing with emerald light"
                fill
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="public-section">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="mx-auto max-w-2xl space-y-4 text-center">
            <h2 className="text-4xl font-black text-forest md:text-5xl">Technology foundation</h2>
            <p className="text-lg text-charcoal/70">
              Sophisticated engineering meets ecological necessity across the NeutroLoop ecosystem.
            </p>
          </div>
          <Reveal variant="scale" className="media-card relative h-[420px]">
            <Image
              src={exportImages.core}
              alt="Modular sustainable energy plant at sunset"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-forest/78 to-transparent" />
            <div className="absolute bottom-8 left-8 max-w-md text-white">
              <h3 className="mb-3 text-3xl font-black">Neutro-Thermal Reactors</h3>
              <p className="text-white/78">
                Flagship conversion systems capture and process low-grade waste streams into clean energy.
              </p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {technologies.map((tech) => {
              const Icon = tech.Icon;
              return (
                <Reveal as="article" key={tech.title} className="public-card flex flex-col justify-between p-6">
                  <Icon className="mb-4 h-10 w-10 text-eco" aria-hidden="true" />
                  <h3 className="mb-3 text-xl font-bold text-forest">{tech.title}</h3>
                  <p className="text-charcoal/70">{tech.description}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="public-section bg-gray">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-black text-forest md:text-5xl">
                The people behind the loop
              </h2>
              <p className="mt-4 text-lg text-charcoal/70">
                A cross-functional team across operations, energy systems, and sustainability impact.
              </p>
            </div>
            <Link href="/contact" className="inline-flex items-center gap-2 font-bold text-eco hover:underline">
              Join the team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {teamMembers.map((member) => (
              <article key={member.name} className="space-y-4">
                <div className="public-card relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-eco">{member.role}</p>
                  <h3 className="mt-2 text-xl font-bold text-forest">{member.name}</h3>
                  <p className="mt-2 text-sm text-charcoal/70">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
