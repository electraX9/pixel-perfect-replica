import { createFileRoute } from '@tanstack/react-router';
import { FluxgateWebsite } from '@/components/fluxgate';

const siteUrl = 'https://fluxgate-project-atlas.lovable.app';
const url = `${siteUrl}/`;
const title = 'Fluxgate Projects — Ideas into systems.';
const description = 'Fluxgate Projects is an independent technology initiative in Sri Lanka creating web design, web development, system development and ICT Toolkit learning tools.';
const ogImage = `${siteUrl}/og-image.png`;
const ogImageAlt = 'Fluxgate Projects — Ideas into systems. An independent studio in Sri Lanka.';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${url}#organization`,
      name: 'Fluxgate Projects',
      url,
      logo: `${siteUrl}/fluxgate-logo.png`,
      description,
      address: { '@type': 'PostalAddress', addressLocality: 'Colombo', addressCountry: 'LK' },
      knowsAbout: ['Web design', 'Web development', 'System development', 'ICT education', 'Computer science learning tools'],
      sameAs: ['https://www.instagram.com/fluxgate_projects/', 'https://www.linkedin.com/company/fluxgate-projects/'],
    },
    {
      '@type': 'WebSite',
      '@id': `${url}#website`,
      url,
      name: 'Fluxgate Projects',
      description,
      inLanguage: 'en',
      publisher: { '@id': `${url}#organization` },
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      isPartOf: { '@id': `${url}#website` },
      about: { '@id': `${url}#organization` },
      inLanguage: 'en',
    },
  ],
};

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title },
      { name: 'description', content: description },
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: url },
      { property: 'og:site_name', content: 'Fluxgate Projects' },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:image', content: ogImage },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:type', content: 'image/png' },
      { property: 'og:image:alt', content: ogImageAlt },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: ogImage },
      { name: 'twitter:image:alt', content: ogImageAlt },
    ],
    links: [{ rel: 'canonical', href: url }],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify(structuredData) }],
  }),
  component: FluxgateWebsite,
});
