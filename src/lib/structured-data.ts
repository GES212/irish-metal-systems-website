import { COMPANY } from './constants';
import { faqData } from './faq-data';

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${COMPANY.url}/#business`,
    name: COMPANY.name,
    description: COMPANY.description,
    url: COMPANY.url,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY.address.street,
      addressLocality: COMPANY.address.town,
      addressRegion: COMPANY.address.county,
      postalCode: COMPANY.address.eircode,
      addressCountry: 'IE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: COMPANY.coordinates.lat,
      longitude: COMPANY.coordinates.lng,
    },
    image: `${COMPANY.url}/images/og-image.jpg`,
    priceRange: '$$',
    areaServed: {
      '@type': 'Country',
      name: 'Ireland',
    },
    sameAs: [
      COMPANY.social.instagram,
    ].filter(Boolean),
  };
}

export function getFAQSchema() {
  const allQuestions = faqData.flatMap(category =>
    category.items.map(item => ({
      '@type': 'Question' as const,
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer' as const,
        text: item.answer,
      },
    }))
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allQuestions,
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getServiceSchema(service: { title: string; longDescription: string; slug: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.longDescription,
    provider: {
      '@type': 'LocalBusiness',
      name: COMPANY.name,
      url: COMPANY.url,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Ireland',
    },
    url: `${COMPANY.url}/services#${service.slug}`,
  };
}
