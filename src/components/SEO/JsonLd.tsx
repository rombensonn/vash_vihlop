import { Helmet } from 'react-helmet-async';
import { business } from '../../data/business';
import type { FaqItem } from '../../data/faq';
import type { Service } from '../../data/services';

type BreadcrumbItem = {
  name: string;
  path: string;
};

const stripCommaRating = Number(String(business.ratingValue).replace(',', '.'));

export const JsonLd = ({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) => {
  const json = JSON.stringify(data);
  return (
    <Helmet>
      <script type="application/ld+json">{json}</script>
    </Helmet>
  );
};

export const autoRepairJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': ['AutoRepair', 'LocalBusiness'],
  name: business.name,
  url: business.baseUrl,
  telephone: business.phone,
  image: `${business.baseUrl}/images/hero-exhaust-placeholder.svg`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Мытищи',
    addressRegion: 'Московская область',
    streetAddress: 'Осташковское шоссе, 1, стр. 10',
    addressCountry: 'RU'
  },
  openingHours: business.openingHours,
  priceRange: '₽₽',
  areaServed: business.areaServed,
  sameAs: [business.mapUrl],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: stripCommaRating,
    ratingCount: business.ratingCount,
    reviewCount: business.reviewCount,
    bestRating: 5,
    worstRating: 1
  }
});

export const serviceJsonLd = (service: Service) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.title,
  description: service.description,
  areaServed: business.areaServed,
  provider: {
    '@type': 'AutoRepair',
    name: business.name,
    telephone: business.phone,
    address: business.shortAddress
  },
  offers: {
    '@type': 'Offer',
    priceCurrency: 'RUB',
    description: service.priceHint
  }
});

export const faqJsonLd = (items: FaqItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer
    }
  }))
});

export const breadcrumbJsonLd = (items: BreadcrumbItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: `${business.baseUrl}${item.path}`
  }))
});
