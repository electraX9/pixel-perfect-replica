import { createFileRoute } from '@tanstack/react-router';
import { LegalPage } from '@/components/legal';

const siteUrl = 'https://fluxgate-project-atlas.lovable.app';
const url = `${siteUrl}/terms`;
const title = 'Terms of Use — Fluxgate Projects';
const description = 'The terms that apply when you use the Fluxgate Projects website.';
const ogImage = `${siteUrl}/og-image.png`;
const ogImageAlt = 'Fluxgate Projects — Ideas into systems. An independent initiative in Sri Lanka.';
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${url}#webpage`,
  url,
  name: title,
  description,
  isPartOf: { '@id': `${siteUrl}/#website` },
  about: { '@id': `${siteUrl}/#organization` },
  inLanguage: 'en',
};

export const Route = createFileRoute('/terms')({
  head: () => ({
    meta: [
      { title },
      { name: 'description', content: description },
      { name: 'robots', content: 'index, follow, max-image-preview:large' },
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
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="31 December 2026">
      <p>These terms apply when you use this website. By using the website, you agree to them.</p>

      <h2>About this website</h2>
      <p>This website shares information about Fluxgate Projects, our work and our projects. It is provided for general information only.</p>

      <h2>Content and ownership</h2>
      <p>The text, logo, design and other content on this website belong to Fluxgate Projects unless stated otherwise. You may share links to this website. Do not copy the content and present it as your own work.</p>

      <h2>External links</h2>
      <p>This website links to other websites, including ICT Toolkit, Instagram and LinkedIn. We do not control those websites and are not responsible for their content, availability or terms.</p>

      <h2>No warranties</h2>
      <p>We try to keep the information on this website correct and current, but we do not promise that it is complete or free of errors. The website may change or be unavailable at any time.</p>

      <h2>Limitation of liability</h2>
      <p>Fluxgate Projects is not liable for any loss or damage that may result from using this website or from following links to other websites.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of Sri Lanka.</p>

      <h2>Changes to these terms</h2>
      <p>We may update these terms when the website changes. The date at the top shows when they were last updated.</p>

      <h2>Contact</h2>
      <p>If you have a question about these terms, message us on <a href="https://www.instagram.com/fluxgate_projects/" target="_blank" rel="noopener noreferrer">Instagram</a> or <a href="https://www.linkedin.com/company/fluxgate-projects/" target="_blank" rel="noopener noreferrer">LinkedIn</a>.</p>
    </LegalPage>
  );
}
