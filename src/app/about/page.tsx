import type { Metadata } from 'next';
import { COMPANY } from '@/lib/constants';
import FadeIn from '@/components/animations/FadeIn';
import SlideIn from '@/components/animations/SlideIn';
import CTABanner from '@/components/sections/CTABanner';
import { getBreadcrumbSchema } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about ${COMPANY.name} - premium steel frame construction across Ireland. Irish owned and operated, delivering engineered steel solutions since ${COMPANY.founded}.`,
};

const steelBenefits = [
  {
    title: 'Superior Strength',
    description: 'Highest strength-to-weight ratio of any building material, allowing for larger spans and more open designs.',
  },
  {
    title: 'Faster Construction',
    description: '20-40% faster than traditional block building, reducing overall project timelines significantly.',
  },
  {
    title: 'Cost Effective',
    description: 'Reduced labour, minimal waste, and faster timelines mean overall lower project costs.',
  },
  {
    title: 'Eco-Friendly',
    description: '100% recyclable steel with significantly less on-site waste than traditional methods.',
  },
  {
    title: 'Design Flexibility',
    description: 'Open-plan layouts, large windows, and unique structural forms that block construction cannot achieve.',
  },
  {
    title: 'Low Maintenance',
    description: 'With proper protective coatings, steel frame structures require minimal maintenance for generations.',
  },
];

const certifications = [
  'ISO 9001:2015 Quality Management',
  'CE Marking (EN 1090)',
  'Safe-T-Cert Health & Safety',
  'Comprehensive Public Liability Insurance',
  'Professional Indemnity Insurance',
  'CIF Member',
];

export default function AboutPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: COMPANY.url },
    { name: 'About', url: `${COMPANY.url}/about` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Page Hero — editorial, left-aligned */}
      <section className="relative bg-brand-darkest pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/20 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn>
            <div className="flex items-center gap-4">
              <span className="h-px w-12 bg-copper" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.35em] text-copper">
                About Us
              </span>
            </div>
            <h1 className="mt-6 max-w-2xl font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Built on expertise,
              <br />
              driven by quality.
            </h1>
          </FadeIn>
        </div>
      </section>

      {/* Our Story — asymmetric grid */}
      <section className="bg-brand-darker py-20 md:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-16 lg:grid-cols-12">
            <SlideIn direction="left" className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-copper">
                Our Story
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
                A decade of steel frame excellence
              </h2>
              <div className="mt-6 space-y-4 text-base leading-[1.8] text-steel-400">
                <p>
                  Founded in {COMPANY.founded}, Irish Metal Systems was born from a passion for quality construction and a belief that steel frame building represents the future of construction in Ireland.
                </p>
                <p>
                  What started as a small operation has grown into one of Ireland&apos;s most trusted steel frame construction companies, delivering projects across all 26 counties. Our growth has been built on a simple foundation: exceptional quality, honest pricing, and reliable service.
                </p>
                <p>
                  Today, our experienced team handles everything from residential new builds to large-scale commercial and agricultural projects. Every frame we fabricate and erect carries our commitment to precision engineering and structural integrity.
                </p>
              </div>
            </SlideIn>
            <SlideIn direction="right" className="lg:col-span-5 lg:col-start-8">
              <div className="relative">
                <div className="aspect-[3/4] overflow-hidden bg-gradient-to-br from-brand-charcoal to-brand-dark">
                  <div className="absolute inset-0 flex items-end justify-start p-8">
                    <div>
                      <p className="font-heading text-6xl font-extrabold text-white/10">
                        {COMPANY.founded}
                      </p>
                      <p className="mt-2 text-sm text-steel-500">Year established</p>
                    </div>
                  </div>
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* Why Steel Frame — numbered list, NOT cards */}
      <section className="bg-brand-darkest py-20 md:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-16 lg:grid-cols-12">
            <FadeIn className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-copper">
                The steel advantage
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
                Why steel frame?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-steel-400">
                Steel frame construction offers significant advantages over traditional building methods.
              </p>
            </FadeIn>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
                {steelBenefits.map((benefit, i) => (
                  <FadeIn key={benefit.title} delay={i * 0.05}>
                    <div className="group">
                      <span className="text-xs tabular-nums text-steel-500">0{i + 1}</span>
                      <h3 className="mt-1 font-heading text-base font-semibold text-white">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-steel-400">
                        {benefit.description}
                      </p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications — inline, not cards */}
      <section className="bg-brand-dark py-20 md:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-copper">
                Trust &amp; Quality
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
                Certified &amp; insured
              </h2>
              <p className="mt-4 text-base leading-relaxed text-steel-400">
                We maintain the highest standards of quality, safety, and professionalism.
              </p>
            </FadeIn>
            <FadeIn delay={0.15} className="lg:col-span-7 lg:col-start-6">
              <ul className="space-y-4">
                {certifications.map((cert) => (
                  <li
                    key={cert}
                    className="flex items-center gap-4 border-b border-white/[0.04] pb-4 text-base text-steel-200"
                  >
                    <svg className="h-4 w-4 shrink-0 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {cert}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to build with steel?"
        subtitle="Get in touch for a free consultation and discover how steel frame construction can benefit your project."
      />
    </>
  );
}
