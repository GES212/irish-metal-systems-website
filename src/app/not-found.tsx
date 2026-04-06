import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-brand-darkest">
      <div className="text-center px-5">
        {/* Frame motif */}
        <div className="relative mx-auto mb-8 h-24 w-24">
          <div className="absolute inset-0 border border-white/10" />
          <div className="absolute inset-2 border border-white/20" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-heading text-2xl font-bold text-copper">404</span>
          </div>
        </div>

        <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-steel-400">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button href="/">Return Home</Button>
          <Button href="/contact" variant="secondary">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
