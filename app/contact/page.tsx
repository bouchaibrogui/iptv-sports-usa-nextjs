import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import ContactRedirect from '@/components/ContactRedirect';

export const metadata: Metadata = {
  title: 'Contact — WhatsApp Support',
  description:
    'Contact IPTV Sports USA on WhatsApp: +212 604 034 330 or info@iptv-sports-usa.com. Free installation help, trials and support in English.',
  alternates: { canonical: 'https://iptv-sports-usa.com/contact', languages: { en: 'https://iptv-sports-usa.com/contact' } },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Contact', '/contact')} />
      <ContactRedirect />
    </>
  );
}
