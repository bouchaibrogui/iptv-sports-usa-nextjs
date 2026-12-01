import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms of service for IPTV Sports USA: using the site, subscriptions, the free trial, fair use and support.',
  alternates: { canonical: 'https://iptv-sports-usa.com/terms-of-service', languages: { en: 'https://iptv-sports-usa.com/terms-of-service' } },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Terms of Service', '/terms-of-service')} />
      <h1 className="font-display text-5xl font-black uppercase tracking-tight text-field-deep">Terms of Service</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        These terms cover your use of iptv-sports-usa.com and the IPTV subscription described on it. By using the site or buying a subscription, you agree to them.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">The service</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        IPTV Sports USA sells IPTV subscriptions with live channels, movies and series, as described on the <Link href="/plans" className="font-bold text-field">plans page</Link>. Channel line-ups, features and picture quality can change over time as broadcasters and content owners change their feeds. A free 24-hour trial is available so you can test the service on your own device and internet before you pay.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Your subscription</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        A subscription is for your own household use on the number of devices in your plan. Do not share your login details publicly, resell your line, or use the service in a way that breaks the law in your country. We may suspend a line that is shared widely or used abusively.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Payments and refunds</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Prices are listed on the plans page in US dollars. Payment methods are confirmed on WhatsApp when you order. Refunds follow the <Link href="/refund-policy" className="font-bold text-field">Refund Policy</Link> page.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Support and fair use</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Support is available on WhatsApp and by email at info@iptv-sports-usa.com. We help with installation, activation and troubleshooting. Your experience depends on your internet connection, your device and your home network, so we recommend testing with the free trial first.
      </p>
      <p className="mt-6 text-sm text-slate-500">Questions? Contact us on WhatsApp or email info@iptv-sports-usa.com.</p>
    </article>
  );
}
