import Link from 'next/link';
import { COMPANY } from '@/lib/constants';
import FadeIn from '@/components/animations/FadeIn';

interface CTABannerProps {
  title?: string;
  subtitle?: string;
}

export default function CTABanner({
  title = 'Start your project',
  subtitle,
}: CTABannerProps) {
  return (
    <section className="relative bg-brand-dark py-16 md:py-20 overflow-hidden">
      {/* Subtle gradient accent */}
      <div className="absolute inset-0 bg-gradient-to-r from-copper/[0.02] via-transparent to-copper/[0.02]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <FadeIn>
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                {title}
              </h2>
              {subtitle ? (
                <p className="mt-2 max-w-lg text-base text-steel-400">{subtitle}</p>
              ) : (
                <p className="mt-2 text-base text-steel-400">
                  Call{' '}
                  <a
                    href={`tel:${COMPANY.phone}`}
                    className="font-medium text-white transition-colors duration-300 hover:text-copper"
                  >
                    {COMPANY.phone}
                  </a>
                  {' '}or send us your details.
                </p>
              )}
            </div>
            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-3 bg-copper px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-all duration-500 hover:bg-copper-light hover:shadow-lg hover:shadow-copper/20 hover:-translate-y-0.5"
            >
              Get in touch
              <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
              </svg>
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
