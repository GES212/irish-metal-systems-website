'use client';

import { useState, useRef, useEffect } from 'react';
import { projects, categoryLabels } from '@/lib/projects-data';
import FadeIn from '@/components/animations/FadeIn';
import CTABanner from '@/components/sections/CTABanner';

const categoryColors: Record<string, string> = {
  residential: 'bg-copper/20 text-copper',
  agricultural: 'bg-emerald-500/20 text-emerald-400',
  commercial: 'bg-blue-500/20 text-blue-400',
  'garden-rooms': 'bg-amber-500/20 text-amber-400',
};

const categories = Object.keys(categoryLabels);

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    const timeout = setTimeout(() => setIsVisible(true), 3000);

    return () => {
      observer.unobserve(el);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-sm"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(16px) scale(0.97)',
        transition: `opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.05}s, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.05}s`,
      }}
    >
      {/* Gradient background */}
      <div className={`aspect-[4/3] bg-gradient-to-br ${project.gradient} relative transition-transform duration-700 group-hover:scale-[1.03]`}>
        {/* Steel pattern */}
        <div className="absolute inset-0 opacity-[0.07]">
          <svg className="h-full w-full" viewBox="0 0 400 300" fill="none">
            <line x1="80" y1="0" x2="80" y2="300" stroke="white" strokeWidth="0.5" />
            <line x1="160" y1="0" x2="160" y2="300" stroke="white" strokeWidth="0.5" />
            <line x1="240" y1="0" x2="240" y2="300" stroke="white" strokeWidth="0.5" />
            <line x1="320" y1="0" x2="320" y2="300" stroke="white" strokeWidth="0.5" />
            <line x1="0" y1="75" x2="400" y2="75" stroke="white" strokeWidth="0.5" />
            <line x1="0" y1="150" x2="400" y2="150" stroke="white" strokeWidth="0.5" />
            <line x1="0" y1="225" x2="400" y2="225" stroke="white" strokeWidth="0.5" />
          </svg>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-brand-darkest/0 transition-colors duration-500 group-hover:bg-brand-darkest/40" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-5">
          <span
            className={`mb-2 inline-block w-fit rounded-sm px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${
              categoryColors[project.category]
            }`}
          >
            {project.category.replace('-', ' ')}
          </span>
          <h3 className="font-heading text-lg font-bold text-white">
            {project.title}
          </h3>
          <p className="text-xs text-steel-300">{project.location}</p>
          <p className="mt-2 text-sm leading-relaxed text-steel-200 opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
            {project.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Page Hero */}
      <section className="relative bg-brand-darkest pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/30 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-copper">
              Our Work
            </p>
            <h1 className="max-w-2xl font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Project Gallery
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-steel-300 sm:text-lg">
              Explore our portfolio of steel frame construction projects completed across Ireland.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="bg-brand-darker py-24 md:py-32">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Filter buttons */}
          <FadeIn>
            <div className="mb-12 flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-sm px-5 py-2.5 text-sm font-medium uppercase tracking-wider transition-all duration-300 ${
                    activeCategory === cat
                      ? 'bg-copper text-white shadow-lg shadow-copper/20'
                      : 'border border-white/10 text-steel-300 hover:border-copper/40 hover:text-white'
                  }`}
                >
                  {categoryLabels[cat]}
                </button>
              ))}
            </div>
          </FadeIn>

          {/* Project Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Have a Project in Mind?"
        subtitle="We'd love to hear about it. Get in touch for a free consultation."
      />
    </>
  );
}
