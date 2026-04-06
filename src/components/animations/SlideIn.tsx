import type { ReactNode } from 'react';

interface SlideInProps {
  children: ReactNode;
  direction?: 'left' | 'right';
  delay?: number;
  duration?: number;
  className?: string;
}

export default function SlideIn({
  children,
  direction = 'left',
  delay = 0,
  className,
}: SlideInProps) {
  const delayAttr = delay > 0 ? (delay <= 0.1 ? 's' : delay <= 0.2 ? 'm' : 'l') : undefined;

  return (
    <div
      data-animate={direction}
      {...(delayAttr ? { 'data-delay': delayAttr } : {})}
      className={className}
    >
      {children}
    </div>
  );
}
