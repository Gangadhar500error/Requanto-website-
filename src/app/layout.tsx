import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SiteShell } from '@/components/SiteShell';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://requanto.ai';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: 'Requanto Technologies',
  title: {
    default: 'Requanto Technologies — Enterprise AI Transformation',
    template: '%s | Requanto Technologies',
  },
  description:
    'Requanto Technologies helps organizations modernize operations through AI-powered SaaS platforms, workflow automation, cybersecurity, and executive advisory.',
  keywords: [
    'Enterprise AI',
    'AI Transformation',
    'Workflow Automation',
    'Cybersecurity',
    'Virtual CISO',
    'Virtual CTO',
    'AI SaaS Platform',
    'Requanto Technologies',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Requanto Technologies — Enterprise AI Transformation',
    description:
      'AI-powered SaaS platforms, workflow automation, cybersecurity, and executive advisory for enterprises.',
    url: '/',
    siteName: 'Requanto Technologies',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/requanto-new-logo.png',
        width: 1200,
        height: 630,
        alt: 'Requanto Technologies',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Requanto Technologies — Enterprise AI Transformation',
    description:
      'AI-powered SaaS platforms, workflow automation, cybersecurity, and executive advisory for enterprises.',
    images: ['/requanto-new-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [{ url: '/favicon.png' }, { url: '/favicon.ico' }],
    shortcut: ['/favicon.png'],
    apple: [{ url: '/favicon.png' }],
  },
};

export const viewport: Viewport = {
  themeColor: '#0F172A',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Requanto Technologies',
    url: siteUrl,
    logo: `${siteUrl}/requanto-new-logo.png`,
    email: 'admin@requanto.ai',
    telephone: '+1 614 935 1033',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+1 614 935 1033',
        contactType: 'customer service',
        email: 'admin@requanto.ai',
        availableLanguage: ['English'],
      },
    ],
    description:
      'Requanto Technologies helps organizations modernize operations through AI-powered SaaS platforms, workflow automation, cybersecurity, and executive advisory.',
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
