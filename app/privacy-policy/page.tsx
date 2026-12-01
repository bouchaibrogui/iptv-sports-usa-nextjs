import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy policy for IPTV Sports USA: what information we collect when you message us on WhatsApp or email us, and how it is used.',
  alternates: { canonical: 'https://iptv-sports-usa.com/privacy-policy', languages: { en: 'https://iptv-sports-usa.com/privacy-policy' } },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Privacy Policy', '/privacy-policy')} />
      <h1 className="font-display text-5xl font-black uppercase tracking-tight text-field-deep">Privacy Policy</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        IPTV Sports USA is a general IPTV guide website. This page explains what information we collect and how we use it.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Information you send us</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        When you message us on WhatsApp or email us at info@iptv-sports-usa.com, we receive the information you choose to send: your name, your message, and any device details you share so we can activate a trial or help with installation. We use that information only to answer you, activate your trial or subscription, and help with setup or support.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Information this site collects automatically</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Like most websites, this site may collect basic, anonymous usage information — pages visited and general device and browser information — to understand which guides readers find useful. We do not sell personal information to anyone, and we do not run advertising that tracks you across other websites.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">WhatsApp and email</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Messages you send on WhatsApp are handled by WhatsApp under its own privacy policy, and emails are handled by your email provider. We do not share your contact details with third parties for marketing.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Your choices</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        You can ask us to delete the messages and details you sent us by writing to <Link href="/contact" className="font-bold text-field">WhatsApp</Link> or info@iptv-sports-usa.com. We will confirm once it is done, except for records we must keep for completed orders.
      </p>
      <p className="mt-6 text-sm text-slate-500">Questions about this policy? Email info@iptv-sports-usa.com.</p>
    </article>
  );
}
