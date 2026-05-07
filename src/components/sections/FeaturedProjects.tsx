import Link from 'next/link';
import { projects } from '@/lib/projects-data';
import FadeIn from '@/components/animations/FadeIn';

export default function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section className="relative bg-brand-darkest py-24 md:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex items-end justify-between gap-8 pb-12 border-b border-white/5">
          <FadeIn>
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-copper" />
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-copper">
                Selected Portfolio
              </p>
            </div>
            <h2 className="mt-6 font-heading text-4xl font-extrabold uppercase tracking-tighter text-white sm:text-5xl">
              Structural
              <br />
              <span className="text-steel-400">Landmarks.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <Link
              href="/projects"
              className="group hidden items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-steel-400 transition-colors duration-300 hover:text-white sm:inline-flex"
            >
              All Projects
              <span className="h-[1px] w-8 bg-steel-800 transition-all group-hover:w-12 group-hover:bg-copper" />
            </Link>
          </FadeIn>
        </div>

        {/* High-end Project Display */}
        <div className="mt-16 grid gap-12">
          {featured.slice(0, 3).map((project, i) => (
            <div
              key={project.id}
              data-animate="up"
              data-delay={String(i * 0.1)}
              className={`group grid items-center gap-12 lg:grid-cols-12 ${
                i % 2 === 1 ? 'lg:direction-rtl' : ''
              }`}
            >
              {/* Image/Visual Area */}
              <div className={`relative overflow-hidden lg:col-span-7 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className={`aspect-[16/9] bg-gradient-to-br ${project.gradient} border-technical transition-transform duration-1000 group-hover:scale-[1.02]`}>
                  <div className="absolute inset-0 bg-grid-technical opacity-20" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-darkest/60 to-transparent" />

                  {/* Technical Overlay */}
                  <div className="absolute top-4 left-4 font-mono text-[9px] text-white/20">
                    IMS_REF: {project.id.toUpperCase()} // STRUCTURAL_FRAME
                  </div>
                </div>
              </div>

              {/* Text Area */}
              <div className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:order-1 lg:text-right' : ''}`}>
                <p className="font-mono text-[10px] text-copper">
                  // {project.category.toUpperCase()}
                </p>
                <h3 className="mt-4 font-heading text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm font-medium tracking-widest text-steel-500">
                  {project.location.toUpperCase()}
                </p>
                <p className="mt-6 text-base leading-relaxed text-steel-400">
                  {project.description}
                </p>
                <div className={`mt-10 flex ${i % 2 === 1 ? 'lg:justify-end' : ''}`}>
                  <Link
                    href={`/projects`}
                    className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white"
                  >
                    Explore Case Study
                    <span className="h-[1px] w-6 bg-copper transition-all group-hover:w-10" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-white/5 pt-8 sm:hidden">
          <Link href="/projects" className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-copper">
            View All Projects
            <span className="h-[1px] w-8 bg-copper" />
          </Link>
        </div>
      </div>
    </section>
  );
}
