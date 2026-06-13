import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowDown,
  BatteryCharging,
  Bot,
  CheckCircle2,
  Factory,
  Globe2,
  Radio,
  Truck,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';

type Step = {
  title: string;
  description: string;
  features: string[];
  image: string;
  Icon: LucideIcon;
};

const steps: Step[] = [
  {
    title: 'Smart Collection',
    description:
      'Households and partners schedule pickup windows while route planning keeps collection practical and efficient.',
    features: ['Electric fleet ready', 'Capacity-aware routing'],
    image: '/images/phase2/process-collect.svg',
    Icon: Truck,
  },
  {
    title: 'Molecular Refining',
    description:
      'Collected organic material enters managed processing workflows that convert waste into usable gas feedstock.',
    features: ['Quality intake checks', 'Low-emission process'],
    image: '/images/phase2/process-refine.svg',
    Icon: Factory,
  },
  {
    title: 'Clean Distribution',
    description:
      'Refined gas is packaged, tracked, and routed to stations, businesses, and household delivery operations.',
    features: ['Station supply planning', 'Cylinder exchange ready'],
    image: '/images/phase2/process-deliver.svg',
    Icon: BatteryCharging,
  },
  {
    title: 'Circular Impact',
    description:
      'Operational reporting shows waste diverted, gas produced, and the community value created by the loop.',
    features: ['Impact reporting', 'Reward pathways'],
    image: '/images/phase2/impact-landscape.svg',
    Icon: Globe2,
  },
];

const heroImage = '/images/phase2/refinery-facility.svg';

const technologies = [
  {
    Icon: Bot,
    title: 'AI-ready optimization',
    description:
      'Future forecasting can predict waste generation patterns and reduce collection overhead.',
    span: 'md:col-span-2',
  },
  {
    Icon: Radio,
    title: 'Realtime tracking',
    description: 'IoT-style visibility will support pickup, processing, and delivery status updates.',
    span: 'md:col-span-1',
  },
  {
    Icon: Factory,
    title: 'Advanced refining',
    description: 'Processing systems focus on purity, safety, and reliable gas output.',
    span: 'md:col-span-1',
  },
  {
    Icon: Zap,
    title: 'Smart distribution',
    description: 'Station and direct-delivery flows keep refined gas close to the communities that produce it.',
    span: 'md:col-span-2',
  },
];

export default function HowItWorksPage() {
  return (
    <main className="public-shell subtle-grid-bg">
      <section className="public-section overflow-hidden">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="public-eyebrow">The circular process</span>
            <h1 className="mb-6 mt-4 text-4xl font-black text-charcoal md:text-6xl">
              Converting waste into <span className="text-eco">limitless energy.</span>
            </h1>
            <p className="mb-8 max-w-xl text-lg text-charcoal/60">
              NeutroLoop Energy creates a seamless loop between daily consumption and renewable
              power through advanced molecular refining technology.
            </p>
            <a href="#timeline" className="btn-primary">
              Explore the Loop
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
          <Reveal delay={120} variant="scale" className="relative hidden lg:block">
            <div className="absolute inset-0 -z-10 rounded-full bg-eco/10 blur-3xl" />
            <div className="media-card relative aspect-video overflow-hidden">
              <Image
                alt="Circular energy operations"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                src={heroImage}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="public-section bg-gray/10" id="timeline">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-black text-charcoal md:text-5xl">
              The NeutroLoop journey
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-charcoal/60">
              From the doorstep to the station, each stage is designed for traceability and future
              automation.
            </p>
          </div>

          <div className="space-y-12">
            {steps.map((step, index) => {
              const Icon = step.Icon;
              return (
                <Reveal
                  as="article"
                  key={step.title}
                  delay={index * 90}
                  className={`flex flex-col items-center gap-8 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : ''}`}>
                    <div className="public-card inline-block max-w-md border-l-4 border-eco p-6 text-left">
                      <div className="mb-4 flex items-center gap-3">
                        <Icon className="h-7 w-7 text-eco" aria-hidden="true" />
                        <h3 className="text-xl font-bold text-charcoal">
                          0{index + 1}. {step.title}
                        </h3>
                      </div>
                      <p className="mb-4 text-charcoal/60">{step.description}</p>
                      <ul className="space-y-2">
                        {step.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-eco" aria-hidden="true" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-4 border-white bg-gradient-eco font-bold text-white shadow-lg">
                    {index + 1}
                  </div>

                  <div className="flex-1">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white/80 shadow-lg backdrop-blur-md">
                      <Image
                        alt={step.title}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="h-full w-full object-cover"
                        src={step.image}
                      />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="public-section">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <h2 className="mb-4 text-3xl font-black text-charcoal md:text-5xl">
              Precision engineering
            </h2>
            <p className="text-lg text-charcoal/60">
              The core capabilities that make a circular waste-to-energy network possible.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {technologies.map((tech) => {
              const Icon = tech.Icon;
              return (
                <article key={tech.title} className={`${tech.span} public-card p-8`}>
                  <Icon className="mb-4 h-10 w-10 text-eco" aria-hidden="true" />
                  <h3 className="mb-3 text-lg font-bold text-charcoal">{tech.title}</h3>
                  <p className="text-charcoal/60">{tech.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-forest px-6 py-24 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-3xl font-black md:text-4xl">Ready to close the loop?</h2>
          <p className="mb-8 text-lg text-white/70">
            Start your waste-to-energy journey with a clear pickup and delivery workflow.
          </p>
          <Link href="/household-pickup" className="btn-primary">
            Schedule Your First Pickup
          </Link>
        </div>
      </section>
    </main>
  );
}
