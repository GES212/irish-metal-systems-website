'use client';

import { VALUE_PROPOSITIONS } from '@/lib/constants';
import FadeIn from '@/components/animations/FadeIn';

export default function WhyChooseUs() {
  return (
    <section className="relative bg-brand-dark py-20 md:py-28 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 right-0 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/2 rounded-full bg-copper/[0.02] blur-[100px] animate-glow-drift" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Full-width editorial layout */}
        <div className="grid gap-16 lg:grid-cols-12">
          {/* Left column — sticky heading */}
          <FadeIn className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-copper">
                The difference
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Why builders
                <br />
                choose us.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-steel-400">
                Every project is a partnership. Here&apos;s what
                makes that partnership work.
              </p>
              {/* Accent line */}
              <div className="mt-8 h-px w-16 bg-copper/40" />
            </div>
          </FadeIn>

          {/* Right column — staggered value props */}
          <div className="space-y-12 lg:col-span-7 lg:col-start-6 lg:space-y-16">
            {VALUE_PROPOSITIONS.map((prop, i) => (
              <FadeIn key={prop.title} delay={i * 0.1}>
                <div className="group">
                  <div className="flex items-start gap-6">
                    <span className="mt-1 shrink-0 font-heading text-4xl font-bold leading-none text-brand-charcoal-light transition-colors duration-700 group-hover:text-copper/30">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="font-heading text-xl font-semibold text-white transition-colors duration-500 group-hover:text-copper-light">
                        {prop.title}
                      </h3>
                      <p className="mt-2 max-w-md text-base leading-relaxed text-steel-400">
                        {prop.description}
                      </p>
                    </div>
                  </div>
                  {i < VALUE_PROPOSITIONS.length - 1 && (
                    <div className="ml-[4.25rem] mt-12 h-px bg-white/[0.04] lg:mt-16" />
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
