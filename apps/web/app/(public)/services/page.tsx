import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BarChart3,
  Building2,
  Factory,
  Fuel,
  Handshake,
  Home,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';

type Service = {
  title: string;
  description: string;
  link: string;
  Icon: LucideIcon;
};

const services: Service[] = [
  {
    Icon: Home,
    title: 'Household Waste Pickup',
    description:
      'Residential organic waste collection scheduled through a future app workflow and routed into clean energy production.',
    link: '/household-pickup',
  },
  {
    Icon: Building2,
    title: 'Business Waste Collection',
    description:
      'Scalable waste management for restaurants, hotels, and offices with future ESG reporting.',
    link: '/partners',
  },
  {
    Icon: Fuel,
    title: 'Refined Gas Delivery',
    description:
      'Direct delivery of high-purity refined biogas for residential and commercial energy needs.',
    link: '/gas-delivery',
  },
  {
    Icon: Factory,
    title: 'Gas Station Supply',
    description:
      'Wholesale renewable gas supply planning for stations and green transport partners.',
    link: '/partners',
  },
  {
    Icon: Handshake,
    title: 'Partner Waste Programs',
    description:
      'Municipal, collector, and enterprise partnership programs connected to refinery capacity.',
    link: '/partners',
  },
  {
    Icon: BarChart3,
    title: 'Circular Energy Reporting',
    description:
      'Dashboards for carbon offsets, waste diverted, and clean energy produced once data contracts exist.',
    link: '/impact',
  },
];

const labImage = '/images/phase2/services-solar-refinery.svg';

export default function ServicesPage() {
  return (
    <main className="public-shell subtle-grid-bg">
      <section className="px-6 py-20 text-center">
        <div className="mx-auto max-w-7xl">
          <Reveal className="text-center">
          <span className="public-eyebrow mx-auto">Circular solutions</span>
          <h1 className="mb-6 mt-4 text-5xl font-black text-forest md:text-6xl">
            Our Circular Solutions
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-charcoal/70">
            Powering sustainable energy through waste collection, refining, station supply, direct
            delivery, and measurable impact reporting.
          </p>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.Icon;
              return (
                <Reveal as={Link} key={service.title} href={service.link} className="group" delay={services.indexOf(service) * 70}>
                  <article className="service-tile flex h-full flex-col items-start p-8">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-lime text-forest">
                      <Icon className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <h2 className="mb-3 text-xl font-bold text-forest">{service.title}</h2>
                    <p className="mb-6 flex-grow text-charcoal/70">{service.description}</p>
                    <span className="inline-flex items-center gap-2 font-bold text-eco transition-all group-hover:gap-3">
                      Learn More
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal variant="scale" className="media-card group relative mt-12 h-80 overflow-hidden">
            <Image
              src={labImage}
              alt="Future-facing green energy processing facility"
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/75 via-forest/20 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-forest/70 to-transparent p-8">
              <span className="mb-4 w-fit rounded bg-lime px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest">
                Innovation lab
              </span>
              <h2 className="text-3xl font-black text-white md:text-4xl">
                Transforming waste into wealth
              </h2>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-20">
        <Reveal className="public-card mx-auto max-w-3xl bg-forest p-12 text-center" variant="scale">
          <h2 className="mb-6 text-4xl font-black text-white">Ready to get started?</h2>
          <p className="mb-8 text-white/80">
            Join households and businesses preparing to transform waste into clean energy solutions.
          </p>
          <Link href="/household-pickup" className="btn-primary">
            Request Pickup Now
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
