'use client';

import { TESTIMONIALS } from '@/lib/constants';
import FadeIn from '@/components/animations/FadeIn';

export default function Testimonials() {
  return (
    <section className="relative bg-brand-darker py-20 md:py-28 overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <FadeIn>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-copper">
            What our clients say
          </p>
        </FadeIn>

        {/* Testimonials as editorial pull-quotes — stacked, not carousel */}
        <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-8">
          {TESTIMONIALS.map((testimonial, i) => (
            <FadeIn key={testimonial.author} delay={i * 0.1}>
              <div className="relative">
                {/* Large quote mark — subtle, positioned */}
                <span className="absolute -top-4 -left-2 font-heading text-6xl leading-none text-copper/10">
                  &ldquo;
                </span>

                <blockquote className="relative text-base leading-[1.8] text-steel-200">
                  {testimonial.quote}
                </blockquote>

                <div className="mt-6 flex items-center gap-3">
                  {/* Author initial circle */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand-charcoal text-sm font-semibold text-copper">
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
