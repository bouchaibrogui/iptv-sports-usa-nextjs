import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import PricingSection from '@/components/PricingSection';
import TrialBanner from '@/components/TrialBanner';
import CtaPair from '@/components/CtaPair';
import { CHANNELS, HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: 'IPTV Sports USA — 4K Sports & PPV',
  description:
    'IPTV Sports USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K. NFL, NBA, MLB, NHL, UFC, boxing, soccer and golf. Free trial.',
  alternates: { canonical: 'https://iptv-sports-usa.com/4kmedia-tv', languages: { en: 'https://iptv-sports-usa.com/4kmedia-tv' } },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'IPTV Sports USA — Premium IPTV Subscription',
  description:
    'Sports-first IPTV subscription for the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with NFL, NBA, MLB, NHL, UFC, boxing, soccer and golf.',
  image: 'https://iptv-sports-usa.com/hero-sports-usa.jpg',
  brand: { '@type': 'Brand', name: 'IPTV Sports USA' },
  offers: [
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const DEVICES = [
  'Amazon Firestick & Fire TV',
  'Samsung & LG Smart TV',
  'Android TV & Google TV',
  'Apple TV 4K',
  'Android & iOS phones and tablets',
  'Windows & Mac',
  'MAG, Enigma2 & Formuler boxes',
  'Nvidia Shield TV',
];

export default function FourKMediaTvPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={[productJsonLd, faqJsonLd, breadcrumbJsonLd('4K IPTV TV', '/4kmedia-tv')]} />
      <p className="mx-auto w-fit rounded-full border border-field/40 px-4 py-1 text-xs font-bold tracking-widest text-field">THE SERVICE</p>
      <h1 className="mx-auto mt-4 max-w-3xl text-center font-display text-5xl font-black uppercase leading-tight tracking-tight text-field-deep sm:text-6xl">
        IPTV Sports USA — one subscription, every game, every movie, every channel
      </h1>
      <p className="mx-auto mt-4 max-w-3xl text-center text-lg leading-relaxed text-slate-600">
        IPTV Sports USA is a sports-first IPTV service built for American viewers who want the top tier:
        57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — with
        the NFL, NBA, MLB, NHL, UFC pay-per-view, boxing, soccer and golf included in the Premium plan. One login, every screen you own,
        and a free 24-hour trial before you pay a dollar.
      </p>
      <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-xl border-t-4 border-accent">
        <Image src="/hero-sports-usa.jpg" alt="IPTV Sports USA — 4K sports and movies at home" width={1600} height={900} className="w-full object-cover" priority />
      </div>
      <div className="mt-8">
        <CtaPair buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START MY FREE 24-HOUR TRIAL" className="mx-auto max-w-sm" />
        <p className="mt-3 text-center text-sm text-slate-500">No card details needed. Test every channel on your own TV first.</p>
      </div>

      <section className="mx-auto mt-16 max-w-5xl">
        <h2 className="text-center font-display text-4xl font-black uppercase tracking-tight text-field-deep">What you get with IPTV Sports USA</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['Every major sport', 'NFL, NBA, MLB, NHL, UFC, boxing, soccer, golf and college football — live, in one place.'],
            ['True 4K & 8K', 'Premium streams in HD, Full HD, 4K and 8K on Firestick 4K Max, Apple TV 4K, Nvidia Shield and Smart TVs.'],
            ['Pay-per-view included', 'UFC and boxing pay-per-view nights are part of Premium — no extra pay-per-view fees.'],
            ['57,000+ channels', 'League networks, broadcast networks, premium movie channels and international channels.'],
            ['185,000+ movies & series', 'A library big enough to replace several streaming apps, on the same subscription.'],
            ['Free 24-hour trial', 'Test everything on your own TV first. No card details needed, pay only when convinced.'],
          ].map(([t, d]) => (
            <div key={t} className="score-card bg-white p-6">
              <h3 className="font-display text-xl font-black uppercase tracking-tight text-field-deep">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-5xl">
        <h2 className="text-center font-display text-4xl font-black uppercase tracking-tight text-field-deep">Channels that carry the games</h2>
        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {CHANNELS.map((c) => (
            <li key={c} className="rounded-lg bg-green-100 px-3 py-1.5 text-sm font-bold text-field-deep">{c}</li>
          ))}
        </ul>
        <p className="mt-6 text-center text-sm text-slate-500">
          See the full sports coverage in our <Link href="/blog" className="font-bold text-field">sports guides</Link>, or check <Link href="/plans" className="font-bold text-field">plans &amp; prices</Link>.
        </p>
      </section>

      <section className="mx-auto mt-16 max-w-5xl">
        <h2 className="text-center font-display text-4xl font-black uppercase tracking-tight text-field-deep">Works on every screen</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DEVICES.map((d) => (
            <div key={d} className="score-card bg-white px-4 py-3 text-center text-sm font-bold text-field-deep">{d}</div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-slate-500">
          Step-by-step setup for each device is on the <Link href="/install" className="font-bold text-field">install page</Link>.
        </p>
      </section>

      <section className="mt-16">
        <h2 className="text-center font-display text-4xl font-black uppercase tracking-tight text-field-deep">Choose your plan</h2>
        <div className="mt-8"><PricingSection /></div>
      </section>
      <TrialBanner title="Try it free for 24 hours" />
    </div>
  );
}
