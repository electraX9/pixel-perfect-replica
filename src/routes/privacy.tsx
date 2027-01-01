import { createFileRoute } from '@tanstack/react-router';
import { LegalPage } from '@/components/legal';

const siteUrl = 'https://fluxgate-project-atlas.lovable.app';
const url = `${siteUrl}/privacy`;
const title = 'Privacy Policy — Fluxgate Projects';
const description = 'How Fluxgate Projects handles information when you visit this website.';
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

export const Route = createFileRoute('/privacy')({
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
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="31 December 2026">
      <p>This policy explains what information is handled when you use this website. Fluxgate Projects is an independent initiative based in Sri Lanka.</p>

      <h2>Information we collect</h2>
      <p>This website has no accounts, no sign-up forms and no newsletter. The project-request form is currently closed: its fields are disabled, and no form information is sent or stored while it is closed. We do not sell or share any personal data.</p>

      <h2>Cookies and tracking</h2>
      <p>This website does not set cookies and does not use local storage. We do not use analytics, advertising or tracking tools.</p>

      <h2>Hosting logs</h2>
      <p>This website is hosted by Vercel. Like most hosting providers, Vercel may record standard technical data such as your IP address, browser type and the pages you visit. This data is used only to keep the website secure and working, and it is not used to identify you.</p>

      <h2>Fonts</h2>
      <p>This website loads the Inter font from Google Fonts. When your browser loads the font, Google may receive technical data such as your IP address. Google handles this data under its own privacy policy.</p>

      <h2>External links</h2>
      <p>This website links to other websites, including ICT Toolkit, Instagram and LinkedIn. We do not control those websites. Their own privacy policies apply when you visit them.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy when the website changes. The date at the top shows when it was last updated.</p>

      <h2>Contact</h2>
      <p>If you have a question about this policy, message us on <a href="https://www.instagram.com/fluxgate_projects/" target="_blank" rel="noopener noreferrer">Instagram</a> or <a href="https://www.linkedin.com/company/fluxgate-projects/" target="_blank" rel="noopener noreferrer">LinkedIn</a>.</p>
    </LegalPage>
  );
}
