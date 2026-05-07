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
          'fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
          isScrolled
            ? 'bg-brand-darkest/80 backdrop-blur-xl border-b border-white/[0.05] py-3'
            : 'bg-transparent py-6'
        )}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-4">
            <div className="relative h-10 w-10 overflow-hidden border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-br from-copper/20 to-transparent" />
              <div className="absolute inset-[3px] border border-white/20 transition-all duration-500 group-hover:border-copper" />
              <div className="absolute top-0 left-0 h-1 w-1 bg-copper/60" />
              <div className="absolute bottom-0 right-0 h-1 w-1 bg-copper/60" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-lg font-extrabold leading-none tracking-tighter text-white sm:text-xl">
                {COMPANY.name.split(' ').slice(0, 2).join(' ')}
              </span>
              <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.4em] text-copper">
                {COMPANY.name.split(' ').slice(2).join(' ')}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-2 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  'group relative px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-300',
                  pathname === link.href
                    ? 'text-white'
                    : 'text-steel-400 hover:text-white'
                )}
              >
                <span className="relative z-10">{link.label}</span>
                {pathname === link.href ? (
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-copper" />
                ) : (
                  <span className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 bg-copper/40 transition-all duration-300 group-hover:w-4" />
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
