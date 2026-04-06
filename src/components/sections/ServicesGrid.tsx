'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { services } from '@/lib/services-data';
import FadeIn from '@/components/animations/FadeIn';

export default function ServicesGrid() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative bg-brand-darker py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section intro — left-aligned, editorial style */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <FadeIn className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-copper">
              What We Build
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Six disciplines,
              <br />
              one standard.
            </h2>
          </FadeIn>
          <FadeIn delay={0.1} className="lg:col-span-5 lg:col-start-7">
            <p className="text-base leading-relaxed text-steel-400">
              From your first home to a 2,500 sqm warehouse, every frame
              leaves our facility engineered to the same exacting tolerances.
            </p>
          </FadeIn>
        </div>

        {/* Services — numbered editorial list, NOT cards */}
        <div className="mt-16 border-t border-white/[0.06]">
          {services.map((service, i) => (
            <motion.div
              key={service.slug}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <Link
                href={`/services#${service.slug}`}
                className="group grid items-baseline gap-4 border-b border-white/[0.06] py-6 sm:grid-cols-12 sm:py-8"
              >
                {/* Number */}
                <span className="hidden text-sm tabular-nums text-steel-500 sm:col-span-1 sm:block">
                  0{i + 1}
                </span>

                {/* Title */}
                <h3 className="font-heading text-xl font-semibold text-white transition-colors group-hover:text-copper sm:col-span-3 sm:text-2xl">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed text-steel-400 sm:col-span-6">
                  {service.shortDescription}
                </p>

                {/* Arrow */}
                <div className="hidden items-center justify-end sm:col-span-2 sm:flex">
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.06] text-steel-500 transition-all group-hover:border-copper/40 group-hover:text-copper">
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                    </svg>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
