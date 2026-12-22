import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter, Sora, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { CONTACT_INFO, HOME_FAQS } from '@/data/siteData';
import { SmoothScrollProvider } from '@/components/ui/SmoothScrollProvider';
import { SiteHeader } from '@/components/ui/SiteHeader';
import { SiteFooter } from '@/components/ui/SiteFooter';
import { DesignSwitcher } from '@/components/ui/DesignSwitcher';

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sora',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(CONTACT_INFO.websiteUrl),
  title: {
    default: 'Vision Educational Consultancy (Delhi) — From Confusion to Clear Vision',
    template: '%s | Vision Educational Consultancy',
  },
  description:
    'Education and career counselling in Mayur Vihar Phase 1, Delhi for students after Class 10 and Class 12, graduates, and parents. Explore courses, colleges, and our indicative career self-check.',
  openGraph: {
    title: 'Vision Educational Consultancy — From Confusion to Clear Vision',
    description:
      'Transparent, structured career and admission counselling in Delhi for Class 10/12 students, graduates, and parents.',
    type: 'website',
    locale: 'en_IN',
    siteName: CONTACT_INFO.brandName,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: CONTACT_INFO.brandName,
    url: CONTACT_INFO.websiteUrl,
    telephone: '+91-9810441183',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'A-227, 3rd Floor, Patparganj, Mayur Vihar Phase 1',
      addressLocality: 'Delhi',
      postalCode: '110091',
      addressCountry: 'IN',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable} ${cormorant.variable} ${spaceGrotesk.variable}`}
    >
      <body className="bg-[#0A1128] text-[#F7F5F0] antialiased selection:bg-[#F4B942]/30 selection:text-[#FFE7AE]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#F4B942] focus:text-[#0A1128] focus:font-bold"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />

        <SmoothScrollProvider>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <DesignSwitcher />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
