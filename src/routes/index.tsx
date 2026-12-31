import { createFileRoute } from '@tanstack/react-router';
import { FluxgateWebsite } from '@/components/fluxgate';

const siteUrl = 'https://fluxgateprojects.vercel.app/';
const title = 'Fluxgate Projects — Ideas into systems.';
const description = 'Fluxgate Projects is an independent studio in Sri Lanka. We specialize in web design, web development and system development, and we build the ICT Toolkit with 20+ interactive tools for ICT and computer science.';
const ogImage = `${siteUrl}og-image.png`;
const ogImageAlt = 'Fluxgate Projects — Ideas into systems. An independent studio in Sri Lanka.';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}#organization`,
      name: 'Fluxgate Projects',
      url: siteUrl,
      logo: `${siteUrl}fluxgate-logo.png`,
      description,
      address: { '@type': 'PostalAddress', addressLocality: 'Colombo', addressCountry: 'LK' },
      knowsAbout: ['Web design', 'Web development', 'System development', 'ICT education', 'Computer science learning tools'],
      sameAs: ['https://www.instagram.com/fluxgate_projects/', 'https://www.linkedin.com/company/fluxgate-projects/', 'https://icttoolkit.vercel.app/'],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}#website`,
      url: siteUrl,
      name: 'Fluxgate Projects',
      description,
      inLanguage: 'en',
      publisher: { '@id': `${siteUrl}#organization` },
    },
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}#webpage`,
      url: siteUrl,
      name: title,
      description,
      isPartOf: { '@id': `${siteUrl}#website` },
      about: { '@id': `${siteUrl}#organization` },
      inLanguage: 'en',
    },
  ],
};

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title },
      { name: 'description', content: description },
      { name: 'robots', content: 'index, follow, max-image-preview:large' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: siteUrl },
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
    links: [{ rel: 'canonical', href: siteUrl }],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify(structuredData) }],
  }),
  component: FluxgateWebsite,
});
