'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { COMPANY } from '@/lib/constants';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const m = shouldReduceMotion ? {} : undefined;

  return (
    <section className="relative min-h-screen overflow-hidden bg-brand-darkest">
      {/* Large architectural blueprint grid — asymmetric, not uniform */}
      <div className="absolute inset-0 opacity-[0.035]">
        <svg className="h-full w-full" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
          <line x1="360" y1="0" x2="360" y2="900" stroke="white" strokeWidth="1" />
          <line x1="720" y1="0" x2="720" y2="900" stroke="white" strokeWidth="0.5" />
          <line x1="1080" y1="0" x2="1080" y2="900" stroke="white" strokeWidth="1" />
          <line x1="0" y1="450" x2="1440" y2="450" stroke="white" strokeWidth="0.5" />
          {/* Truss diagonals */}
          <line x1="360" y1="0" x2="720" y2="450" stroke="white" strokeWidth="0.4" />
          <line x1="720" y1="0" x2="1080" y2="450" stroke="white" strokeWidth="0.4" />
          <line x1="720" y1="450" x2="1080" y2="900" stroke="white" strokeWidth="0.4" />
        </svg>
      </div>

      {/* Warm atmospheric glow — off-center, organic */}
      <div className="absolute -top-[200px] -right-[200px] h-[800px] w-[800px] rounded-full bg-copper/[0.03] blur-[120px]" />
      <div className="absolute -bottom-[100px] -left-[100px] h-[600px] w-[600px] rounded-full bg-brand-dark/60 blur-[80px]" />

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-brand-darkest to-transparent" />

      {/* Main content — asymmetric, left-heavy */}
      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl items-end px-5 pb-24 pt-32 sm:items-center sm:px-8 sm:pb-32 lg:px-12">
        <div className="grid w-full gap-12 lg:grid-cols-12">
          {/* Left: text content — takes 7 cols */}
          <div className="lg:col-span-7">
            <motion.div
              initial={m ?? { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center gap-4"
            >
              <span className="h-px w-12 bg-copper" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.35em] text-copper/80">
                Est. {COMPANY.founded}
              </span>
            </motion.div>

            <motion.h1
              initial={m ?? { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-6 font-heading text-[clamp(2.25rem,6vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.02em] text-white"
            >
              Building
              <br />
              Ireland&apos;s Future
              <br />
              <span className="text-steel-300">in Steel</span>
            </motion.h1>

            <motion.p
              initial={m ?? { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="mt-8 max-w-md text-[1.0625rem] leading-[1.75] text-steel-400"
            >
              Precision-engineered steel frame construction
              for residential, commercial, and agricultural
              projects across Ireland.
            </motion.p>

            <motion.div
              initial={m ?? { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="mt-10 flex flex-wrap items-center gap-5"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 bg-copper px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-copper-light"
              >
                Get a Free Quote
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                </svg>
              </Link>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 text-sm font-medium text-steel-300 transition-colors hover:text-white"
              >
                View our work
                <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
              </Link>
            </motion.div>
          </div>

          {/* Right: large vertical stat strip — architectural, not a card */}
          <motion.div
            initial={m ?? { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="hidden lg:col-span-4 lg:col-start-9 lg:flex lg:flex-col lg:justify-end"
          >
            <div className="border-l border-white/[0.06] pl-8">
              <div className="space-y-10">
                {[
                  { val: '500+', label: 'Projects delivered' },
                  { val: '26', label: 'Counties served' },
                  { val: '10+', label: 'Years of expertise' },
                ].map((s, i) => (
                  <div key={s.label}>
                    <p className="font-heading text-3xl font-bold tracking-tight text-white">
                      {s.val}
                    </p>
                    <p className="mt-1 text-sm text-steel-500">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator — minimal */}
      <motion.div
        initial={m ?? { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <motion.div
          animate={shouldReduceMotion ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="h-8 w-px bg-gradient-to-b from-steel-500/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
