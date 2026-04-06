import clsx from 'clsx';
import type { ReactNode } from 'react';

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  children?: ReactNode;
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  align = 'center',
  children,
}: SectionHeadingProps) {
  return (
    <div
      className={clsx(
        'mb-12 md:mb-16',
        align === 'center' && 'text-center',
        align === 'left' && 'text-left'
      )}
    >
      {label && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-copper">
          {label}
        </p>
      )}
      <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {/* Frame motif accent line */}
      <div
        className={clsx(
          'mt-5 flex items-center gap-3',
          align === 'center' && 'justify-center'
        )}
      >
        <span className="h-px w-8 bg-copper" />
        <span className="h-1.5 w-1.5 rotate-45 border border-copper" />
        <span className="h-px w-8 bg-copper" />
      </div>
      {subtitle && (
        <p className={clsx(
          'mt-5 text-base leading-relaxed text-steel-300 sm:text-lg',
          align === 'center' && 'mx-auto max-w-2xl'
        )}>
          {subtitle}
        </p>
      )}
      {children}
    </div>
  );
}
