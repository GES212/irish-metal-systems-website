'use client';

import Link from 'next/link';
import { COMPANY } from '@/lib/constants';

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-brand-darkest">
      {/* Animated atmospheric glow blobs */}
      <div className="absolute -top-[200px] -right-[200px] h-[800px] w-[800px] rounded-full bg-copper/[0.03] blur-[120px] animate-glow-drift" />
      <div className="absolute -bottom-[100px] -left-[100px] h-[600px] w-[600px] rounded-full bg-brand-dark/60 blur-[80px] animate-glow-drift-alt" />

      {/* Architectural blueprint grid */}
      <div className="absolute inset-0 opacity-[0.035]">
        <svg className="h-full w-full" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
          <line x1="360" y1="0" x2="360" y2="900" stroke="white" strokeWidth="1" />
          <line x1="720" y1="0" x2="720" y2="900" stroke="white" strokeWidth="0.5" />
          <line x1="1080" y1="0" x2="1080" y2="900" stroke="white" strokeWidth="1" />
          <line x1="0" y1="450" x2="1440" y2="450" stroke="white" strokeWidth="0.5" />
          <line x1="360" y1="0" x2="720" y2="450" stroke="white" strokeWidth="0.4" />
          <line x1="720" y1="0" x2="1080" y2="450" stroke="white" strokeWidth="0.4" />
          <line x1="720" y1="450" x2="1080" y2="900" stroke="white" strokeWidth="0.4" />
        </svg>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-brand-darkest to-transparent" />

      {/* Main content — CSS animations ensure text is always visible */}
      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl items-end px-5 pb-24 pt-32 sm:items-center sm:px-8 sm:pb-32 lg:px-12">
        <div className="grid w-full gap-12 lg:grid-cols-12">
          {/* Left: text content */}
          <div className="lg:col-span-7">
            {/* Tagline with animated line */}
            <div className="hero-tagline flex items-center gap-4">
              <span className="hero-line h-px w-12 bg-copper" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.35em] text-copper/80">
                Est. {COMPANY.founded}
              </span>
            </div>

            {/* Main headline — CSS animation, no JS dependency */}
            <h1 className="hero-title mt-6 font-heading text-[clamp(2.25rem,6vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.02em] text-white">
              Building
              <br />
              Ireland&apos;s Future
              <br />
              <span className="text-steel-300">in Steel</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-subtitle mt-8 max-w-md text-[1.0625rem] leading-[1.75] text-steel-300">
              Precision-engineered steel frame construction
              for residential, commercial, and agricultural
              projects across Ireland.
            </p>

            {/* CTA buttons */}
            <div className="hero-cta mt-10 flex flex-wrap items-center gap-5">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 bg-copper px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-all duration-500 hover:bg-copper-light hover:shadow-lg hover:shadow-copper/20 hover:-translate-y-0.5"
              >
                Get a Free Quote
                <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                </svg>
              </Link>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 text-sm font-medium text-steel-300 transition-colors duration-300 hover:text-white"
              >
                View our work
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Right: stat strip */}
          <div className="hero-stats hidden lg:col-span-4 lg:col-start-9 lg:flex lg:flex-col lg:justify-end">
            <div className="border-l border-white/[0.06] pl-8">
              <div className="space-y-10">
                {[
                  { val: '500+', label: 'Projects delivered' },
                  { val: '26', label: 'Counties served' },
                  { val: '10+', label: 'Years of expertise' },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="font-heading text-3xl font-bold tracking-tight text-white">
                      {s.val}
                    </p>
                    <p className="mt-1 text-sm text-steel-400">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator — CSS animated */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block">
        <div className="hero-scroll h-8 w-px bg-gradient-to-b from-steel-500/50 to-transparent" />
      </div>
    </section>
  );
}
