'use client';

import { TESTIMONIALS } from '@/lib/constants';
import FadeIn from '@/components/animations/FadeIn';

export default function Testimonials() {
  return (
    <section className="relative bg-brand-darker py-20 md:py-28 overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute top-0 left-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-copper/[0.015] blur-[100px] animate-glow-drift" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <FadeIn>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-copper">
            What our clients say
          </p>
        </FadeIn>

        {/* Testimonials as editorial pull-quotes */}
        <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-8">
          {TESTIMONIALS.map((testimonial, i) => (
            <FadeIn key={testimonial.author} delay={i * 0.12}>
              <div className="group relative">
                {/* Large quote mark */}
                <span className="absolute -top-4 -left-2 font-heading text-6xl leading-none text-copper/10 transition-colors duration-700 group-hover:text-copper/20">
                  &ldquo;
                </span>

                <blockquote className="relative text-base leading-[1.8] text-steel-200">
                  {testimonial.quote}
                </blockquote>

                <div className="mt-6 flex items-center gap-3">
                  {/* Author initial circle */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand-charcoal text-sm font-semibold text-copper transition-all duration-500 group-hover:bg-copper/10 group-hover:shadow-lg group-hover:shadow-copper/5">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {testimonial.author}
                    </p>
                    <p className="text-xs text-steel-500">
                      {testimonial.role}, {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
