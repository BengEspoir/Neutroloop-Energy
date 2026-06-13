import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  FileText,
  Handshake,
  Microscope,
  Truck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';

type Partner = {
  title: string;
  description: string;
  image: string | null;
  span: string;
  Icon: LucideIcon;
};

const partners: Partner[] = [
  {
    Icon: Building2,
    title: 'Municipalities',
    description:
      'Streamline city-wide waste disposal while preparing for carbon-neutral operations and measurable reporting.',
    image: '/images/phase2/partners-grid.svg',
    span: 'md:col-span-8',
  },
  {
    Icon: Truck,
    title: 'Logistics',
    description:
      'Waste transport companies can use planned drop-points for efficient unloading and secondary processing.',
    image: null,
    span: 'md:col-span-4',
  },
  {
    Icon: BriefcaseBusiness,
    title: 'Corporate',
    description:
      'Turn operational waste into a sustainability asset with future reporting and incentive workflows.',
    image: null,
    span: 'md:col-span-4',
  },
  {
    Icon: Microscope,
    title: 'Research and NGOs',
    description:
      'Collaborate on waste-to-energy pilots, environmental data, and facility testing programs.',
    image: '/images/phase2/technology-circuit.svg',
    span: 'md:col-span-8',
  },
];

const partnerHeroImage = '/images/phase2/partners-grid.svg';

const features = [
  {
    title: 'Real-time conversion tracking',
    description: 'Watch tonnage move through future conversion and delivery metrics.',
  },
  {
    title: 'Exportable ESG reports',
    description: 'Prepare audit-ready documentation for corporate sustainability programs.',
  },
  {
    title: 'Automated impact invoicing',
    description: 'Align transparent billing and incentive calculations with operational data.',
  },
];

export default function PartnersPage() {
  return (
    <main className="public-shell subtle-grid-bg">
      <section className="public-section overflow-hidden">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal className="z-10">
            <span className="public-eyebrow">Institutional partnership program</span>
            <h1 className="mb-6 mt-4 max-w-xl text-4xl font-black text-charcoal md:text-6xl">
              Partner with NeutroLoop to turn waste into energy
            </h1>
            <p className="mb-8 max-w-lg text-lg text-charcoal/60">
              Waste collectors, businesses, municipalities, and organizations can partner with
              NeutroLoop to deliver bulk waste and receive measurable sustainability reports.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href="/contact" className="btn-primary">
                Become a Partner
              </Link>
              <Link href="/impact" className="btn-outline">
                <FileText className="h-4 w-4" aria-hidden="true" />
                View Impact
              </Link>
            </div>
          </Reveal>
          <Reveal delay={140} variant="scale" className="relative hidden lg:block">
            <div className="absolute inset-0 -z-10 rounded-full bg-eco/10 blur-3xl" />
            <div className="media-card relative h-96 rotate-2 overflow-hidden">
              <Image
                alt="Sustainability infrastructure"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                src={partnerHeroImage}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="public-section bg-gray/10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-3 text-3xl font-black text-charcoal md:text-5xl">
              Who we partner with
            </h2>
            <p className="text-lg text-charcoal/60">
              Scalable energy solutions for every sector of waste management.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            {partners.map((partner) => {
              const Icon = partner.Icon;
              return (
                <Reveal
                  as="article"
                  key={partner.title}
                  delay={partners.indexOf(partner) * 80}
                  className={`${partner.span} public-card flex flex-col items-center gap-8 p-8 transition-all hover:bg-white md:flex-row`}
                >
                  <div className="flex-1">
                    <Icon className="mb-4 h-10 w-10 text-eco" aria-hidden="true" />
                    <h3 className="mb-3 text-xl font-black text-charcoal md:text-2xl">
                      {partner.title}
                    </h3>
                    <p className="leading-relaxed text-charcoal/60">{partner.description}</p>
                  </div>
                  {partner.image ? (
                    <div className="relative h-48 w-full overflow-hidden rounded-xl shadow-md md:w-64">
                      <Image
                        alt={partner.title}
                        fill
                        sizes="(min-width: 768px) 16rem, 100vw"
                        className="h-full w-full object-cover"
                        src={partner.image}
                      />
                    </div>
                  ) : null}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="public-section">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 lg:flex-row">
          <Reveal className="lg:w-1/2">
            <h2 className="mb-6 text-3xl font-black text-charcoal md:text-5xl">
              Precision reporting and ESG metrics
            </h2>
            <p className="mb-8 text-lg text-charcoal/60">
              Partners receive a reporting-first operating model for waste conversion metrics,
              carbon offset equivalents, and energy output.
            </p>
            <ul className="space-y-6">
              {features.map((feature) => (
                <li key={feature.title} className="flex items-start gap-4">
                  <CheckCircle2 className="mt-1 h-6 w-6 flex-shrink-0 text-eco" aria-hidden="true" />
                  <div>
                    <span className="block font-bold text-charcoal">{feature.title}</span>
                    <span className="text-charcoal/60">{feature.description}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} variant="scale" className="relative lg:w-1/2">
            <div className="public-card relative z-10 p-6">
              <div className="rounded-xl bg-charcoal p-6 text-white">
                <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-eco" />
                    <span className="text-sm font-bold">Impact Dashboard</span>
                  </div>
                  <BarChart3 className="h-5 w-5 text-white/70" aria-hidden="true" />
                </div>
                <div className="mb-6 grid grid-cols-2 gap-4">
                  <div className="rounded-lg bg-white/5 p-4">
                    <span className="block text-xs uppercase tracking-wider text-white/60">
                      Total waste processed
                    </span>
                    <span className="text-2xl font-black">1,248.5 T</span>
                  </div>
                  <div className="rounded-lg border-l-2 border-eco bg-white/5 p-4">
                    <span className="block text-xs uppercase tracking-wider text-white/60">
                      Energy generated
                    </span>
                    <span className="text-2xl font-black">482 MWh</span>
                  </div>
                </div>
                <div className="mb-4 flex h-32 items-end gap-1 px-2">
                  {[30, 40, 50, 60, 100].map((height) => (
                    <div
                      key={height}
                      className="flex-1 rounded-t-sm bg-gradient-to-t from-eco to-eco/30"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <div className="text-center text-xs text-white/40">Energy output cycle</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-forest px-6 py-24 text-center text-white">
        <Reveal className="mx-auto max-w-2xl">
          <Handshake className="mx-auto mb-6 h-12 w-12 text-lime" aria-hidden="true" />
          <h2 className="mb-6 text-3xl font-black md:text-4xl">Ready to scale your impact?</h2>
          <p className="mb-8 text-lg text-white/70">
            Join organizations preparing to convert waste into measurable progress.
          </p>
          <Link href="/contact" className="btn-primary">
            Speak to an Expert
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
