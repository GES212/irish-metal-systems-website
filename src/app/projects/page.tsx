'use client';

import { useState } from 'react';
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

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-brand-darkest pt-32 pb-20 md:pt-48 md:pb-32">
        <div className="absolute inset-0 bg-grid-technical opacity-[0.1]" />
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <FadeIn>
            <div className="flex items-center gap-4">
              <span className="h-px w-12 bg-copper" />
              <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-copper">
                Structural Index
              </span>
            </div>
            <h1 className="mt-8 max-w-3xl font-heading text-5xl font-black uppercase leading-[0.9] tracking-tighter text-white sm:text-7xl lg:text-8xl">
              Project
              <br />
              <span className="text-gradient-copper">Portfolio.</span>
            </h1>
          </FadeIn>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="bg-brand-darker py-24 md:py-32">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Filter buttons — Refined Tabs */}
          <FadeIn>
            <div className="mb-20 flex flex-wrap justify-center gap-4 border-b border-white/5 pb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-6 py-3 text-[10px] font-bold uppercase tracking-[0.3em] transition-all duration-500 ${
                    activeCategory === cat
                      ? 'text-white'
                      : 'text-steel-500 hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{categoryLabels[cat]}</span>
                  {activeCategory === cat && (
                    <div className="absolute bottom-0 left-0 h-0.5 w-full bg-copper" />
                  )}
                </button>
              ))}
            </div>
          </FadeIn>

          {/* Project Grid — High-end Cards */}
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, i) => (
              <div
                key={project.id}
                data-animate="up"
                data-delay={String(Math.min(i + 1, 6))}
                className="group relative"
              >
                <div className={`aspect-[4/5] bg-gradient-to-br ${project.gradient} border-technical overflow-hidden transition-transform duration-700 group-hover:-translate-y-2`}>
                  <div className="absolute inset-0 bg-grid-technical opacity-20" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-darkest via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />

                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="h-[1px] w-4 bg-copper" />
                      <span className="font-mono text-[9px] uppercase tracking-widest text-copper">
                        {project.category.replace('-', ' ')}
                      </span>
                    </div>
                    <h3 className="font-heading text-2xl font-extrabold uppercase tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-steel-400">
                      {project.location}
                    </p>

                    <div className="mt-6 overflow-hidden">
                      <p className="translate-y-12 text-sm leading-relaxed text-steel-200 transition-transform duration-500 group-hover:translate-y-0">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* ID Tag */}
                  <div className="absolute top-6 right-6 font-mono text-[9px] text-white/10 group-hover:text-white/30 transition-colors">
                    # {project.id.toUpperCase()}
                  </div>
                </div>
              </div>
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
