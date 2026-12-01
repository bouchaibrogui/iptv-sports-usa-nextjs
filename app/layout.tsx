import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd, { orgJsonLd, websiteJsonLd } from '@/components/JsonLd';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://iptv-sports-usa.com'),
  title: {
    default: 'IPTV Sports USA | Every Game in 4K',
    template: '%s | IPTV Sports USA',
  },
  description:
    'Sports-first IPTV in the USA: 57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, MLB, NHL, UFC, soccer, golf and pay-per-view. Free 24-hour trial.',
  keywords: ['iptv sports usa', 'best iptv for sports usa', 'iptv for nfl usa', 'iptv for nba usa', 'iptv sports free trial usa', 'iptv sports 4k usa'],
  alternates: {
    canonical: 'https://iptv-sports-usa.com/',
    languages: { en: 'https://iptv-sports-usa.com/' },
  },
  openGraph: {
    type: 'website',
    url: 'https://iptv-sports-usa.com/',
    siteName: 'IPTV Sports USA',
    title: 'IPTV Sports USA | Every Game in 4K',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, MLB, NHL, UFC, soccer and golf. Free 24-hour trial.',
    images: [{ url: '/hero-sports-usa.jpg', width: 1600, height: 900, alt: 'Watch sports IPTV in 4K at home in the USA' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IPTV Sports USA | Every Game in 4K',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. Free 24-hour trial.',
    images: ['/hero-sports-usa.jpg'],
  },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/favicon.png', type: 'image/png' }, { url: '/logo-sports-usa.svg', type: 'image/svg+xml' }], apple: '/favicon.png' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[orgJsonLd(), websiteJsonLd()]} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
