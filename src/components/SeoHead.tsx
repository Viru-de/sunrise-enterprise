import { useEffect } from 'react';
import { COMPANY_INFO } from '../data/company';

export interface BreadcrumbEntry {
  name: string;
  url: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
  breadcrumbs?: BreadcrumbEntry[];
  jsonLd?: Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${COMPANY_INFO.canonicalUrl}#organization`,
    name: COMPANY_INFO.name,
    description:
      'Industrial engineering tools, precision measuring instruments, carbide & HSS cutting tools, engineering gauges, torque tools, and NDT instruments supplier in Bengaluru, Karnataka since 1985.',
    url: COMPANY_INFO.canonicalUrl,
    foundingDate: '1985',
    telephone: '+91-9916032463',
    email: 'contact@sunriseenterprise.net',
    image: `${COMPANY_INFO.canonicalUrl}assets/sunrise/Untitled-design-scaled.jpg`,
    logo: `${COMPANY_INFO.canonicalUrl}assets/sunrise/output-onlinepngtools-1.png`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No. 6, K.S Lane (Krishna Singh Lane), S.P. Road Cross',
      addressLocality: 'Bengaluru',
      addressRegion: 'Karnataka',
      postalCode: '560002',
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'City', name: 'Bengaluru' },
      { '@type': 'State', name: 'Karnataka' },
      { '@type': 'Country', name: 'India' },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+91-9916032463',
        contactType: 'sales',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Kannada'],
      },
      {
        '@type': 'ContactPoint',
        telephone: '+91-80-41247853',
        contactType: 'customer service',
        areaServed: 'IN',
      },
    ],
  };
}

export function buildWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${COMPANY_INFO.canonicalUrl}#website`,
    name: COMPANY_INFO.name,
    url: COMPANY_INFO.canonicalUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${COMPANY_INFO.canonicalUrl}products/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function SeoHead({
  title,
  description,
  canonicalPath,
  ogImage = 'https://sunriseenterprise.net/wp-content/uploads/2021/07/Untitled-design-scaled.jpg',
  breadcrumbs,
  jsonLd = [],
}: SeoHeadProps) {
  useEffect(() => {
    const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalHref = `https://sunriseenterprise.net${normalizedPath}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalHref);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalHref);

    // Clear previous dynamic JSON-LD nodes
    document.head.querySelectorAll('script[data-sunrise-jsonld="true"]').forEach((n) => n.remove());

    const schemas: Record<string, unknown>[] = [buildOrganizationSchema(), buildWebsiteSchema(), ...jsonLd];

    if (breadcrumbs && breadcrumbs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: `https://sunriseenterprise.net${crumb.url.startsWith('/') ? crumb.url : `/${crumb.url}`}`,
        })),
      });
    }

    schemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-sunrise-jsonld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    return () => {
      document.head.querySelectorAll('script[data-sunrise-jsonld="true"]').forEach((n) => n.remove());
    };
  }, [title, description, canonicalPath, ogImage, breadcrumbs, jsonLd]);

  return null;
}
