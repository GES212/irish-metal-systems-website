import type { Metadata } from 'next';
import { services } from '@/lib/services-data';
import { COMPANY, PROCESS_STEPS } from '@/lib/constants';
import SectionHeading from '@/components/ui/SectionHeading';
import FadeIn from '@/components/animations/FadeIn';
import SlideIn from '@/components/animations/SlideIn';
import CTABanner from '@/components/sections/CTABanner';
import { getBreadcrumbSchema, getServiceSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Steel frame construction services including new builds, extensions, agricultural buildings, garden rooms, commercial buildings, and renovations across Ireland.',
};

const serviceIcons: Record<string, React.ReactNode> = {
  building: (
    <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3H21m-3.75 3H21" />
    </svg>
  ),
  expand: (
    <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
    </svg>
  ),
  tractor: (
    <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
    </svg>
  ),
  home: (
    <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
    </svg>
  ),
  warehouse: (
    <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
    </svg>
  ),
  wrench: (
    <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.03 5.03a1.5 1.5 0 01-2.12-2.12l5.03-5.03m4.24 4.24l5.03 5.03m-5.03-5.03l1.41-1.41m-1.41 1.41l-1.41-1.41m5.03-5.03a4.5 4.5 0 00-6.364-6.364L12 6.34l-1.06-1.06a4.5 4.5 0 00-6.364 6.364l1.06 1.06L12 18.88" />
    </svg>
  ),
};

export default function ServicesPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: COMPANY.url },
    { name: 'Services', url: `${COMPANY.url}/services` },
  ]);

  const serviceSchemas = services.map((s) => getServiceSchema(s));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {serviceSchemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* Page Hero */}
      <section className="relative bg-brand-darkest pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/30 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-copper">
              Our Services
            </p>
            <h1 className="max-w-3xl font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Comprehensive Steel Frame Solutions
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-steel-300 sm:text-lg">
              Whatever your project requires, we have the expertise and capability to deliver precision-engineered steel frame construction to the highest standards.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Services Detail */}
      <section className="bg-brand-darker py-24 md:py-32">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.slug}
                id={service.slug}
                className="scroll-mt-24"
              >
                <div
                  className={`grid items-center gap-12 lg:grid-cols-2 ${
                    index % 2 === 1 ? 'lg:direction-rtl' : ''
                  }`}
                >
                  <SlideIn direction={index % 2 === 0 ? 'left' : 'right'}>
                    <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                      <div className="mb-5 text-copper">
                        {serviceIcons[service.icon]}
                      </div>
                      <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                        {service.title}
                      </h2>
                      <p className="mt-4 text-base leading-relaxed text-steel-300">
                        {service.longDescription}
                      </p>
                      <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm text-steel-200">
                            <svg className="h-4 w-4 shrink-0 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SlideIn>
                  <SlideIn direction={index % 2 === 0 ? 'right' : 'left'}>
                    <div className={`relative ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                      <div className="aspect-[4/3] overflow-hidden rounded-sm bg-gradient-to-br from-brand-charcoal to-brand-dark">
                        <div className="absolute inset-0 flex items-center justify-center opacity-20">
                          <div className="text-white">
                            {serviceIcons[service.icon]}
                          </div>
                        </div>
                        {/* Steel frame pattern */}
                        <div className="absolute inset-0 opacity-5">
                          <svg className="h-full w-full" viewBox="0 0 400 300" fill="none">
                            <line x1="100" y1="0" x2="100" y2="300" stroke="white" strokeWidth="0.5" />
                            <line x1="200" y1="0" x2="200" y2="300" stroke="white" strokeWidth="0.5" />
                            <line x1="300" y1="0" x2="300" y2="300" stroke="white" strokeWidth="0.5" />
                            <line x1="0" y1="100" x2="400" y2="100" stroke="white" strokeWidth="0.5" />
                            <line x1="0" y1="200" x2="400" y2="200" stroke="white" strokeWidth="0.5" />
                          </svg>
                        </div>
                      </div>
                      <div className="absolute -bottom-3 -right-3 h-full w-full border border-copper/10 rounded-sm -z-10" />
                    </div>
                  </SlideIn>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-brand-darkest py-24 md:py-32">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn>
            <SectionHeading
              label="How We Work"
              title="Our Process"
              subtitle="From initial consultation to final handover, our proven process ensures your project is delivered on time, on budget, and to the highest standards."
            />
          </FadeIn>

          <div className="relative">
            {/* Connecting line */}
            <div className="absolute left-8 top-0 bottom-0 hidden w-px bg-gradient-to-b from-copper/40 via-copper/20 to-transparent lg:left-1/2 lg:block" />

            <div className="space-y-12 lg:space-y-16">
              {PROCESS_STEPS.map((step, index) => (
                <FadeIn key={step.number} delay={index * 0.1}>
                  <div className={`relative flex items-start gap-8 lg:gap-16 ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}>
                    {/* Step number - centered on the line */}
                    <div className="hidden lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:flex">
                      <div className="flex h-14 w-14 items-center justify-center rounded-sm border border-copper/30 bg-brand-darkest font-heading text-lg font-bold text-copper">
                        {step.number}
                      </div>
                    </div>

                    {/* Content */}
                    <div className={`flex-1 lg:w-1/2 ${
                      index % 2 === 0 ? 'lg:pr-20 lg:text-right' : 'lg:pl-20'
                    }`}>
                      <div className="flex items-center gap-4 lg:hidden">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-copper/30 bg-brand-darkest font-heading text-sm font-bold text-copper">
                          {step.number}
                        </div>
                        <h3 className="font-heading text-xl font-semibold text-white">
                          {step.title}
                        </h3>
                      </div>
                      <h3 className="hidden lg:block font-heading text-xl font-semibold text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-steel-400 lg:text-base">
                        {step.description}
                      </p>
                    </div>

                    {/* Spacer for the other side */}
                    <div className="hidden flex-1 lg:block lg:w-1/2" />
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Let's Discuss Your Project"
        subtitle="Contact us today for a free consultation and quotation."
      />
    </>
  );
}
