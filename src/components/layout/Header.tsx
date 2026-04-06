'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { NAV_LINKS, COMPANY } from '@/lib/constants';
import MobileMenu from './MobileMenu';
import Button from '@/components/ui/Button';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
          isScrolled
            ? 'bg-brand-darkest/95 backdrop-blur-md shadow-lg shadow-black/20 py-3'
            : 'bg-transparent py-5'
        )}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative">
              <div className="h-10 w-10 border border-white/30 transition-all duration-500 group-hover:border-copper/60 group-hover:shadow-sm group-hover:shadow-copper/10" />
              <div className="absolute inset-1 border border-white/50 transition-all duration-500 group-hover:border-copper" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-lg font-bold leading-tight tracking-tight text-white">
                {COMPANY.name.split(' ').slice(0, 2).join(' ')}
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-steel-300">
                {COMPANY.name.split(' ').slice(2).join(' ')}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  'relative px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors duration-300',
                  pathname === link.href
                    ? 'text-copper'
                    : 'text-steel-200 hover:text-white'
                )}
              >
                {link.label}
                {pathname === link.href && (
                  <span className="absolute bottom-0 left-4 right-4 h-px bg-copper" />
                )}
              </Link>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:block">
              <Button href="/contact" size="sm">
                Get a Quote
              </Button>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsMobileOpen(true)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
              aria-label="Open menu"
            >
              <span className="h-0.5 w-6 bg-white transition-transform duration-300" />
              <span className="h-0.5 w-6 bg-white transition-opacity duration-300" />
              <span className="h-0.5 w-4 bg-white transition-transform duration-300 ml-auto" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
    </>
  );
}
