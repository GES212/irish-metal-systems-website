'use client';

import Link from 'next/link';
import { COMPANY } from '@/lib/constants';

import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-darkest pt-20">
      {/* Background: Technical Layers */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-grid-technical opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-darkest via-transparent to-brand-darkest" />

        {/* Large technical SVG motif */}
        <div className="absolute -right-20 top-1/2 h-[800px] w-[800px] -translate-y-1/2 opacity-[0.03] lg:opacity-[0.07]">
          <svg viewBox="0 0 100 100" fill="none" className="h-full w-full stroke-white" strokeWidth="0.1">
            <circle cx="50" cy="50" r="40" />
            <circle cx="50" cy="50" r="30" />
            <path d="M50 10V90M10 50H90" />
            <path d="M21.7 21.7L78.3 78.3M78.3 21.7L21.7 78.3" />
            <rect x="25" y="25" width="50" height="50" />
          </svg>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-16 lg:grid-cols-12">

          {/* Content Column */}
          <div className="lg:col-span-8 lg:pt-12">
            <div className="hero-tagline flex items-center gap-3">
              <span className="h-[1px] w-8 bg-copper" />
              <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-copper">
                Engineering Excellence Ireland
              </span>
            </div>

            <h1 className="hero-title mt-8 font-heading text-[clamp(2.5rem,8vw,6.5rem)] font-black uppercase leading-[0.85] tracking-tighter text-white">
              Precision
              <br />
              <span className="text-gradient-copper">Structural</span>
              <br />
              Steelwork
            </h1>

            <div className="hero-subtitle mt-10 max-w-xl border-l-2 border-white/5 pl-8">
              <p className="text-lg leading-relaxed text-steel-300 sm:text-xl">
                We deliver high-spec steel frame solutions for residential and commercial
                architecture across Ireland. Built to last, engineered to perfection.
              </p>
            </div>

            <div className="hero-cta mt-12 flex flex-wrap items-center gap-6">
              <Button href="/contact" size="lg">
                Start Consultation
              </Button>
              <Link
                href="/projects"
                className="group flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-steel-400 transition-all hover:text-white"
              >
                View Portfolio
                <span className="h-[1px] w-6 bg-steel-600 transition-all group-hover:w-10 group-hover:bg-copper" />
              </Link>
            </div>
          </div>

          {/* Stats/Technical column */}
          <div className="hero-stats hidden flex-col justify-end lg:col-span-4 lg:flex">
            <div className="space-y-12 border-l border-white/5 pl-10 pb-12">
              {[
                { label: 'Projects Completed', val: '500+', unit: 'units' },
                { label: 'Technical Expertise', val: '10+', unit: 'years' },
                { label: 'Client Satisfaction', val: '100%', unit: 'verified' },
              ].map((stat) => (
                <div key={stat.label} className="group">
                  <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-steel-500 transition-colors group-hover:text-copper">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-heading text-4xl font-extrabold text-white">
                    {stat.val}
                  </p>
                  <p className="mt-1 text-[10px] italic text-steel-600">
                    // {stat.unit}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative vertical coordinates */}
      <div className="absolute left-6 top-1/2 hidden -translate-y-1/2 flex-col gap-20 opacity-20 lg:flex">
        <span className="rotate-90 text-[10px] font-mono tracking-widest text-steel-500">53.3498° N</span>
        <span className="rotate-90 text-[10px] font-mono tracking-widest text-steel-500">6.2603° W</span>
      </div>

      {/* Corner Brackets */}
      <div className="absolute left-10 top-32 h-8 w-8 border-l border-t border-white/10" />
      <div className="absolute bottom-10 right-10 h-8 w-8 border-b border-r border-white/10" />

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <div className="hero-scroll flex flex-col items-center gap-3">
          <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-steel-500">Scroll</span>
          <div className="h-12 w-[1px] bg-gradient-to-b from-copper to-transparent" />
        </div>
      </div>
    </section>
  );
}
