'use client';

import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, Handshake, Headphones, Mail, Phone, Send, Wallet } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';

type ContactChannel = {
  title: string;
  description: string;
  email: string;
  Icon: LucideIcon;
};

const contactChannels: ContactChannel[] = [
  {
    Icon: Wallet,
    title: 'Sales',
    description: 'Connect with consultants to design your energy loop solution.',
    email: 'sales@neutroloop.energy',
  },
  {
    Icon: Headphones,
    title: 'Support',
    description: 'Existing partner or client? Our technical team is prepared for future support flows.',
    email: 'support@neutroloop.energy',
  },
  {
    Icon: Handshake,
    title: 'Partnerships',
    description: "Let's explore municipal and industrial collaborations together.",
    email: 'partners@neutroloop.energy',
  },
];

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  inquiryType: 'general',
  message: '',
};

const hqImage = '/images/phase2/contact-ops.svg';

export default function ContactPage() {
  const [formData, setFormData] = useState(initialFormData);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
    setSubmitted(false);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    setFormData(initialFormData);
  };

  return (
    <main className="public-shell subtle-grid-bg">
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <Reveal>
          <h1 className="mb-6 max-w-4xl text-4xl font-black leading-tight text-charcoal md:text-6xl">
            Let&apos;s Build a Cleaner Energy Future
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-charcoal/68">
            Ready to transform your waste into sustainable energy? Our expert team is standing by to
            help your business or community implement circular energy solutions.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal className="public-card p-8 md:p-14" variant="scale">
              <form className="space-y-6" onSubmit={handleSubmit}>
                {submitted ? (
                  <div className="flex items-start gap-3 rounded-2xl border border-eco/20 bg-eco/10 p-4 text-forest">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0" aria-hidden="true" />
                    <p className="text-sm font-semibold">
                      Message captured locally. A contact submission endpoint is not part of this backend phase yet.
                    </p>
                  </div>
                ) : null}

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-sm font-bold text-charcoal">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="form-field p-4"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-sm font-bold text-charcoal">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="form-field p-4"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-sm font-bold text-charcoal">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className="form-field p-4"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="inquiryType" className="text-sm font-bold text-charcoal">
                      Inquiry Type
                    </label>
                    <select
                      id="inquiryType"
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      className="form-field appearance-none p-4"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="sales">Sales and Implementation</option>
                      <option value="partnership">Strategic Partnership</option>
                      <option value="support">Technical Support</option>
                      <option value="pickup">Waste Pickup Request</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-sm font-bold text-charcoal">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we help you today?"
                    rows={5}
                    className="form-field resize-none p-4"
                    required
                  />
                </div>

                <button type="submit" className="btn-primary w-full">
                  Send Message
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </Reveal>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            {contactChannels.map((channel) => {
              const Icon = channel.Icon;
              return (
                <Reveal as="article" key={channel.title} delay={contactChannels.indexOf(channel) * 90} className="public-card p-8 transition-all hover:shadow-md">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-forest text-lime">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <h2 className="mb-2 text-lg font-bold text-charcoal">{channel.title}</h2>
                      <p className="mb-3 text-sm text-charcoal/60">{channel.description}</p>
                      <a
                        href={`mailto:${channel.email}`}
                        className="inline-flex items-center gap-1 text-sm font-bold text-eco hover:underline"
                      >
                        {channel.email}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </Reveal>
              );
            })}

            <Reveal delay={260} variant="scale" className="media-card relative h-80 overflow-hidden">
              <Image
                alt="Global headquarters"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="h-full w-full object-cover"
                src={hqImage}
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/90 p-4 backdrop-blur-md">
                <p className="text-sm font-bold text-charcoal">Global HQ</p>
                <p className="text-xs text-charcoal/60">45 Innovation Way, Eco-Park, Oslo, Norway</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="public-section bg-gray/10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-3">
          {[
            {
              Icon: Mail,
              title: 'Response time',
              description:
                'General inquiries are designed for a 24 business-hour response once support systems are connected.',
            },
            {
              Icon: Headphones,
              title: 'Support hours',
              description:
                'Technical support availability will be defined when customer operations begin.',
            },
            {
              Icon: Phone,
              title: 'Emergency assistance',
              description:
                'Emergency channels will be activated when production support workflows are implemented.',
            },
          ].map((item) => {
            const Icon = item.Icon;
            return (
              <Reveal as="article" key={item.title} className="public-card p-8">
                <Icon className="mb-4 h-8 w-8 text-eco" aria-hidden="true" />
                <h2 className="mb-4 text-xl font-bold text-charcoal">{item.title}</h2>
                <p className="text-charcoal/60">{item.description}</p>
              </Reveal>
            );
          })}
        </div>
      </section>
    </main>
  );
}
