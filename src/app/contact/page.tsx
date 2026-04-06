'use client';

import { useState } from 'react';
import { COMPANY } from '@/lib/constants';
import { services } from '@/lib/services-data';
import FadeIn from '@/components/animations/FadeIn';
import SlideIn from '@/components/animations/SlideIn';
import Button from '@/components/ui/Button';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, connect to form service (Formspree, Resend, etc.)
    setSubmitted(true);
  };

  return (
    <>
      {/* Page Hero */}
      <section className="relative bg-brand-darkest pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/30 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-copper">
              Get In Touch
            </p>
            <h1 className="max-w-2xl font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Let&apos;s Discuss Your Project
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-steel-300 sm:text-lg">
              Whether you have a question, need a quote, or want to discuss your project in detail, we&apos;re here to help.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Contact Content */}
      <section className="bg-brand-darker py-24 md:py-32">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-16 lg:grid-cols-5">
            {/* Form */}
            <SlideIn direction="left" className="lg:col-span-3">
              <div className="rounded-sm border border-white/5 bg-brand-charcoal/30 p-8 sm:p-10">
                <h2 className="mb-6 font-heading text-2xl font-bold text-white">
                  Send Us a Message
                </h2>

                {submitted ? (
                  <FadeIn>
                    <div className="flex flex-col items-center py-12 text-center">
                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-copper/30 bg-copper/10">
                        <svg className="h-8 w-8 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      </div>
                      <h3 className="font-heading text-xl font-semibold text-white">
                        Message Sent
                      </h3>
                      <p className="mt-2 max-w-sm text-sm text-steel-300">
                        Thank you for your enquiry. We&apos;ll be in touch within 24 hours to discuss your project.
                      </p>
                    </div>
                  </FadeIn>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-steel-200">
                          Full Name <span className="text-copper">*</span>
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          className="w-full rounded-sm border border-white/10 bg-brand-dark/50 px-4 py-3 text-sm text-white placeholder-steel-500 transition-colors focus:border-copper/50 focus:outline-none"
                          placeholder="John Murphy"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-steel-200">
                          Email <span className="text-copper">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="w-full rounded-sm border border-white/10 bg-brand-dark/50 px-4 py-3 text-sm text-white placeholder-steel-500 transition-colors focus:border-copper/50 focus:outline-none"
                          placeholder="john@example.ie"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-steel-200">
                          Phone
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={formState.phone}
                          onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                          className="w-full rounded-sm border border-white/10 bg-brand-dark/50 px-4 py-3 text-sm text-white placeholder-steel-500 transition-colors focus:border-copper/50 focus:outline-none"
                          placeholder="+353 XX XXX XXXX"
                        />
                      </div>
                      <div>
                        <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-steel-200">
                          Service Interest
                        </label>
                        <select
                          id="service"
                          value={formState.service}
                          onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                          className="w-full rounded-sm border border-white/10 bg-brand-dark/50 px-4 py-3 text-sm text-white transition-colors focus:border-copper/50 focus:outline-none"
                        >
                          <option value="">Select a service</option>
                          {services.map((s) => (
                            <option key={s.slug} value={s.slug}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-steel-200">
                        Project Details <span className="text-copper">*</span>
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="w-full resize-none rounded-sm border border-white/10 bg-brand-dark/50 px-4 py-3 text-sm text-white placeholder-steel-500 transition-colors focus:border-copper/50 focus:outline-none"
                        placeholder="Tell us about your project - type of build, size, location, timeline, etc."
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full sm:w-auto">
                      Send Enquiry
                    </Button>
                  </form>
                )}
              </div>
            </SlideIn>

            {/* Contact Info */}
            <SlideIn direction="right" className="lg:col-span-2">
              <div className="space-y-8">
                <div>
                  <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-copper">
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    <a
                      href={`tel:${COMPANY.phone}`}
                      className="flex items-start gap-4 rounded-sm border border-white/5 bg-brand-charcoal/20 p-4 transition-all hover:border-copper/20 hover:bg-brand-charcoal/40"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-copper/20 bg-copper/5 text-copper">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{COMPANY.phone}</p>
                        <p className="text-xs text-steel-400">Mon - Fri, 8am - 6pm</p>
                      </div>
                    </a>

                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="flex items-start gap-4 rounded-sm border border-white/5 bg-brand-charcoal/20 p-4 transition-all hover:border-copper/20 hover:bg-brand-charcoal/40"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-copper/20 bg-copper/5 text-copper">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{COMPANY.email}</p>
                        <p className="text-xs text-steel-400">We reply within 24 hours</p>
                      </div>
                    </a>

                    <div className="flex items-start gap-4 rounded-sm border border-white/5 bg-brand-charcoal/20 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-copper/20 bg-copper/5 text-copper">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 0115 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">
                          {COMPANY.address.street}
                        </p>
                        <p className="text-sm text-steel-300">
                          {COMPANY.address.town}, {COMPANY.address.county}
                        </p>
                        <p className="text-xs text-steel-400">{COMPANY.address.eircode}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Coverage area */}
                <div className="rounded-sm border border-white/5 bg-brand-charcoal/20 p-6">
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-copper">
                    Coverage Area
                  </h3>
                  <p className="text-sm leading-relaxed text-steel-300">
                    We provide steel frame construction services across all 26 counties of Ireland. No project is too far, no build is too small.
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-sm font-medium text-copper">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                    </svg>
                    Nationwide Service
                  </div>
                </div>

                {/* Quick call CTA */}
                <div className="rounded-sm border border-copper/20 bg-copper/5 p-6 text-center">
                  <p className="text-sm text-steel-300">Prefer to talk?</p>
                  <a
                    href={`tel:${COMPANY.phone}`}
                    className="mt-1 block font-heading text-2xl font-bold text-white transition-colors hover:text-copper"
                  >
                    {COMPANY.phone}
                  </a>
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>
    </>
  );
}
