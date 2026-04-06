import type { Metadata } from 'next';
import { Inter, Montserrat } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ScrollProgress from '@/components/ui/ScrollProgress';
import { getLocalBusinessSchema } from '@/lib/structured-data';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://irishmetalsystems.ie'),
  title: {
    default: 'Irish Metal Systems | Steel Frame Construction Ireland',
    template: '%s | Irish Metal Systems',
  },
  description:
    'Premium steel frame construction across Ireland. New builds, extensions, agricultural buildings, garden rooms, commercial buildings, and renovations. Fully certified, Irish owned.',
  keywords: [
    'steel frame construction',
    'metal frame buildings',
    'steel buildings Ireland',
    'steel frame house Ireland',
    'agricultural buildings Ireland',
    'steel frame extensions',
    'garden rooms Ireland',
    'commercial steel buildings',
    'construction company Ireland',
    'Irish Metal Systems',
  ],
  authors: [{ name: 'Irish Metal Systems' }],
  openGraph: {
    type: 'website',
    locale: 'en_IE',
    url: 'https://irishmetalsystems.ie',
    siteName: 'Irish Metal Systems',
    title: 'Irish Metal Systems | Steel Frame Construction Ireland',
    description:
      'Premium steel frame construction across Ireland. New builds, extensions, agricultural buildings, garden rooms, commercial buildings, and renovations.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Irish Metal Systems - Steel Frame Construction',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Irish Metal Systems | Steel Frame Construction Ireland',
    description: 'Premium steel frame construction across Ireland.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = getLocalBusinessSchema();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Global scroll animation observer — works independently of React hydration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.documentElement.classList.add('no-motion');
    return;
  }
  var observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },{threshold:0.08,rootMargin:'-20px'});
  function observeAll(){
    document.querySelectorAll('[data-animate]').forEach(function(el){
      observer.observe(el);
    });
  }
  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',observeAll);
  }else{
    observeAll();
  }
  window.__scrollObserver=observer;
  window.__observeAnimations=observeAll;
})();`,
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:rounded-sm focus:bg-copper focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
