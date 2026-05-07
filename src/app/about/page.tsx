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
      <section className="relative overflow-hidden bg-brand-darkest pt-32 pb-16 md:pt-48 md:pb-32">
        <div className="absolute inset-0 bg-grid-technical opacity-[0.1]" />
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn>
            <div className="flex items-center gap-4">
              <span className="h-px w-12 bg-copper" />
              <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-copper">
                Legacy of Steel
              </span>
            </div>
            <h1 className="mt-8 max-w-3xl font-heading text-5xl font-black uppercase leading-[0.9] tracking-tighter text-white sm:text-7xl lg:text-8xl">
              Precision
              <br />
              <span className="text-gradient-copper">Beyond Measure.</span>
            </h1>
          </FadeIn>
        </div>
      </section>

      {/* Our Story — asymmetric grid */}
      <section className="bg-brand-darker py-24 md:py-32">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-20 lg:grid-cols-12">
            <SlideIn direction="left" className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-copper" />
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-copper">
                  Our Narrative
                </p>
              </div>
              <h2 className="mt-6 font-heading text-4xl font-extrabold uppercase tracking-tighter text-white sm:text-5xl">
                A Decade of
                <br />
                <span className="text-steel-400">Engineering.</span>
              </h2>
              <div className="mt-10 space-y-8 border-l border-white/5 pl-10 text-lg leading-relaxed text-steel-400">
                <p>
                  Established in {COMPANY.founded}, Irish Metal Systems emerged with a singular vision: to redefine Irish construction through precision steel engineering.
                </p>
                <p>
                  We believe that every structure is an engineered masterpiece. From initial fabrication to final site assembly, we maintain tolerances that traditional building methods simply cannot match.
                </p>
                <p>
                  Today, we stand as a benchmark for quality in the Irish steel industry, serving all 26 counties with a portfolio that spans luxury residential to heavy industrial infrastructure.
                </p>
              </div>
            </SlideIn>
            <SlideIn direction="right" className="lg:col-span-5 lg:col-start-8">
              <div className="relative">
                <div className="aspect-[4/5] overflow-hidden bg-brand-dark border-technical">
                  <div className="absolute inset-0 bg-grid-technical opacity-20" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                    <p className="font-heading text-8xl font-black text-white/5">
                      {COMPANY.founded}
                    </p>
                    <div className="mt-4 h-[1px] w-12 bg-copper/40" />
                    <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.3em] text-steel-500">
                      Standard Established
                    </p>
                  </div>

                  {/* Technical Overlay */}
                  <div className="absolute bottom-6 left-6 font-mono text-[9px] text-steel-600">
                    COORD: 53.3498° N / 6.2603° W
                    <br />
                    REF: IMS_CORP_HQ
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
