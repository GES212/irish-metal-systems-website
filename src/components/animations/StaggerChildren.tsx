'use client';

import { useEffect, useRef, useState, Children, cloneElement, isValidElement } from 'react';
import clsx from 'clsx';
import type { ReactNode } from 'react';

interface StaggerChildrenProps {
  children: ReactNode;
  staggerDelay?: number;
  className?: string;
}

export default function StaggerChildren({
  children,
  staggerDelay = 0.12,
  className,
}: StaggerChildrenProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.1, rootMargin: '-60px' }
    );

    observer.observe(element);
    const timeout = setTimeout(() => setIsVisible(true), 3000);

    return () => {
      observer.unobserve(element);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div ref={ref} className={clsx(className)}>
      {Children.map(children, (child, i) => {
        if (!isValidElement(child)) return child;
        return (
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: `opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${i * staggerDelay}s, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${i * staggerDelay}s`,
            }}
          >
            {child}
          </div>
        );
      })}
    </div>
  );
}
