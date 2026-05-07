'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
  disabled?: boolean;
}

const variants = {
  primary:
    'bg-copper text-white hover:bg-copper-light active:bg-copper-dark shadow-xl shadow-copper/10 border border-copper/50',
  secondary:
    'bg-white/[0.03] text-white border border-white/10 hover:border-copper/50 hover:bg-white/[0.08]',
};

const sizes = {
  sm: 'px-5 py-2.5 text-[10px]',
  md: 'px-8 py-4 text-[11px]',
  lg: 'px-10 py-5 text-[12px]',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button',
  className,
  disabled,
}: ButtonProps) {
  const classes = clsx(
    'relative inline-flex items-center justify-center gap-3 font-bold tracking-[0.2em] uppercase transition-all duration-500 overflow-hidden group',
    variants[variant],
    sizes[size],
    disabled && 'opacity-50 pointer-events-none',
    className
  );

  const innerContent = (
    <>
      <span className="relative z-10">{children}</span>
      {/* Decorative corner accents */}
      <span className="absolute top-0 left-0 h-1 w-1 bg-white/20 transition-all duration-500 group-hover:h-full group-hover:w-[1px]" />
      <span className="absolute bottom-0 right-0 h-1 w-1 bg-white/20 transition-all duration-500 group-hover:h-full group-hover:w-[1px]" />

      {/* Subtle shimmer effect on hover */}
      <span className="absolute inset-0 z-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 ease-in-out group-hover:translate-x-[100%]" />
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {innerContent}
    </button>
  );
}
