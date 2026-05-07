import Link from 'next/link';
import { services } from '@/lib/services-data';
import FadeIn from '@/components/animations/FadeIn';

export default function ServicesGrid() {
  return (
    <section className="relative overflow-hidden bg-brand-darker py-24 md:py-32">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 h-full w-1/3 border-l border-white/[0.03] bg-grid-technical-fine opacity-40" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section intro */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <FadeIn>
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-copper" />
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-copper">
                  Our Capabilities
                </p>
              </div>
              <h2 className="mt-6 font-heading text-4xl font-extrabold uppercase tracking-tighter text-white sm:text-5xl">
                The Anatomy
                <br />
                <span className="text-steel-400">of Excellence.</span>
              </h2>
            </FadeIn>
          </div>
          <div className="lg:col-span-5 lg:col-start-7 lg:pt-8">
            <FadeIn delay={0.1}>
              <p className="text-lg leading-relaxed text-steel-400">
                Precision-engineered steel components designed for structural integrity
                and rapid assembly across all construction sectors.
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Services List — Bespoke layout */}
        <div className="mt-20 grid gap-px bg-white/[0.05] border border-white/[0.05]">
          {services.map((service, i) => (
            <Link
              key={service.slug}
              href={`/services#${service.slug}`}
              className="group relative block bg-brand-darker p-8 transition-all duration-700 hover:bg-brand-charcoal/40 sm:p-12"
            >
              <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center">
                {/* ID & Title */}
                <div className="flex flex-1 items-center gap-8">
                  <span className="font-mono text-xs text-copper/40 transition-colors duration-500 group-hover:text-copper">
                    [ 0{i + 1} ]
                  </span>
                  <h3 className="font-heading text-2xl font-bold uppercase tracking-tight text-white transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">
                    {service.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="md:w-1/2">
                  <p className="max-w-md text-sm leading-relaxed text-steel-400 transition-colors duration-500 group-hover:text-steel-200">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Technical Indicator */}
                <div className="hidden lg:block">
                  <div className="flex h-12 w-12 items-center justify-center border border-white/5 text-steel-600 transition-all duration-500 group-hover:border-copper/40 group-hover:text-copper group-hover:bg-copper/5">
                    <svg className="h-5 w-5 transition-transform duration-500 group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
                      <path d="M12 4v16m8-8H4" strokeLinecap="square" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Hover highlight line */}
              <div className="absolute left-0 top-0 h-full w-[2px] scale-y-0 bg-copper transition-transform duration-500 group-hover:scale-y-100" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
