import Link from 'next/link';
import { projects } from '@/lib/projects-data';
import FadeIn from '@/components/animations/FadeIn';

export default function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section className="relative bg-brand-darkest py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex items-end justify-between gap-8">
          <FadeIn>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-copper">
              Selected Work
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Recent projects
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <Link
              href="/projects"
              className="group hidden items-center gap-2 text-sm font-medium text-steel-400 transition-colors duration-300 hover:text-copper sm:inline-flex"
            >
              View all
              <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
            </Link>
          </FadeIn>
        </div>

        {/* Asymmetric project grid */}
        <div className="mt-12 grid gap-4 lg:grid-cols-5">
          {/* Large featured */}
          {featured[0] && (
            <div data-animate="scale" className="group relative overflow-hidden lg:col-span-3">
              <div className={`aspect-[4/3] bg-gradient-to-br ${featured[0].gradient} relative transition-transform duration-700 group-hover:scale-[1.02]`}>
                <svg className="absolute inset-0 h-full w-full opacity-[0.06]" viewBox="0 0 400 300" fill="none">
                  <line x1="200" y1="0" x2="200" y2="300" stroke="white" strokeWidth="0.5" />
                  <line x1="0" y1="150" x2="400" y2="150" stroke="white" strokeWidth="0.5" />
                  <line x1="0" y1="0" x2="200" y2="150" stroke="white" strokeWidth="0.3" />
                  <line x1="200" y1="150" x2="400" y2="0" stroke="white" strokeWidth="0.3" />
                </svg>
                <div className="absolute inset-0 bg-gradient-to-t from-brand-darkest/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-copper">
                    {featured[0].category.replace('-', ' ')}
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
                    {featured[0].title}
                  </h3>
                  <p className="mt-1 text-sm text-steel-300">{featured[0].location}</p>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-steel-400 opacity-0 transition-all duration-500 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0">
                    {featured[0].description}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Right — two stacked */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            {featured.slice(1, 3).map((project, i) => (
              <div
                key={project.id}
                data-animate="scale"
                data-delay={i === 0 ? 's' : 'm'}
                className="group relative flex-1 overflow-hidden"
              >
                <div className={`aspect-[16/10] lg:aspect-auto lg:h-full bg-gradient-to-br ${project.gradient} relative transition-transform duration-700 group-hover:scale-[1.02]`}>
                  <svg className="absolute inset-0 h-full w-full opacity-[0.05]" viewBox="0 0 400 300" fill="none">
                    <line x1="100" y1="0" x2="100" y2="300" stroke="white" strokeWidth="0.5" />
                    <line x1="300" y1="0" x2="300" y2="300" stroke="white" strokeWidth="0.5" />
                    <line x1="0" y1="150" x2="400" y2="150" stroke="white" strokeWidth="0.5" />
                  </svg>
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-darkest/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-copper">
                      {project.category.replace('-', ' ')}
                    </p>
                    <h3 className="mt-1.5 font-heading text-lg font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-steel-400">{project.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom horizontal strip */}
        {featured[3] && (
          <div data-animate="up" data-delay="l" className="group mt-4 overflow-hidden">
            <div className={`flex items-end bg-gradient-to-r ${featured[3].gradient} relative h-48 sm:h-56 transition-transform duration-700 group-hover:scale-[1.01]`}>
              <svg className="absolute inset-0 h-full w-full opacity-[0.04]" viewBox="0 0 1200 200" fill="none">
                <line x1="300" y1="0" x2="300" y2="200" stroke="white" strokeWidth="0.5" />
                <line x1="600" y1="0" x2="600" y2="200" stroke="white" strokeWidth="0.5" />
                <line x1="900" y1="0" x2="900" y2="200" stroke="white" strokeWidth="0.5" />
              </svg>
              <div className="absolute inset-0 bg-gradient-to-r from-brand-darkest/60 via-transparent to-transparent" />
              <div className="relative p-6 sm:p-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-copper">
                  {featured[3].category.replace('-', ' ')}
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-bold text-white">
                  {featured[3].title}
                </h3>
                <p className="mt-0.5 text-sm text-steel-400">{featured[3].location}</p>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 sm:hidden">
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-copper">
            View all projects &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
