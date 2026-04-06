'use client';

import { motion } from 'framer-motion';
import clsx from 'clsx';
import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className, hover = true }: CardProps) {
  if (!hover) {
    return (
      <div
        className={clsx(
          'relative overflow-hidden rounded-sm bg-brand-charcoal/50 border border-white/5 p-6 sm:p-8',
          className
        )}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={clsx(
        'group relative overflow-hidden rounded-sm bg-brand-charcoal/50 border border-white/5 p-6 sm:p-8',
        'transition-colors duration-300 hover:border-copper/30 hover:bg-brand-charcoal/80',
        className
      )}
    >
      {/* Hover frame accent */}
      <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute top-0 left-0 h-8 w-8 border-t border-l border-copper/40" />
        <div className="absolute bottom-0 right-0 h-8 w-8 border-b border-r border-copper/40" />
      </div>
      {children}
    </motion.div>
  );
}
