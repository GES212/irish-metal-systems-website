import type { Metadata } from 'next';
import { COMPANY } from '@/lib/constants';
import { faqData } from '@/lib/faq-data';
import SectionHeading from '@/components/ui/SectionHeading';
import FadeIn from '@/components/animations/FadeIn';
import FAQAccordion from '@/components/sections/FAQAccordion';
import CTABanner from '@/components/sections/CTABanner';
import { getBreadcrumbSchema, getFAQSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Frequently asked questions about steel frame construction in Ireland. Learn about our process, pricing, timelines, and technical specifications.',
};

export default function FAQPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: COMPANY.url },
    { name: 'FAQ', url: `${COMPANY.url}/faq` },
  ]);

  const faqSchema = getFAQSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Page Hero */}
      <section className="relative bg-brand-darkest pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/30 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-copper">
              FAQ
            </p>
            <h1 className="max-w-3xl font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-steel-300 sm:text-lg">
              Everything you need to know about steel frame construction and working with Irish Metal Systems.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="bg-brand-darker py-24 md:py-32">
        <div className="mx-auto w-full max-w-3xl px-5 sm:px-8 lg:px-12">
          <FAQAccordion data={faqData} />
        </div>
      </section>

      <CTABanner
        title="Still Have Questions?"
        subtitle="Our team is happy to answer any questions about your project. Get in touch today."
      />
    </>
  );
}
