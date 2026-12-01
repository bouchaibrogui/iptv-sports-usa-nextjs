import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Counter, { Particles } from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import CtaPair, { ScoreMark } from '@/components/CtaPair';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ, SPORT_TABS } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'IPTV Sports USA | Every Game in 4K',
  },
  description:
    'Sports-first IPTV in the USA: 57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, MLB, NHL, UFC, soccer, golf and pay-per-view. Free trial.',
  alternates: { canonical: 'https://iptv-sports-usa.com/', languages: { en: 'https://iptv-sports-usa.com/' } },
};

const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'IPTV Sports USA Premium IPTV Subscription',
  description: 'Sports-first IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://iptv-sports-usa.com/hero-sports-usa.jpg',
  brand: { '@type': 'Brand', name: 'IPTV Sports USA' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'IPTV Sports USA',
  url: 'https://iptv-sports-usa.com/',
  logo: 'https://iptv-sports-usa.com/logo-sports-usa.svg',
  description: 'Sports-first IPTV subscription for the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with a free 24-hour trial.',
  email: 'info@iptv-sports-usa.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@iptv-sports-usa.com',
    availableLanguage: ['English'],
  },
};

/* Recurring US broadcast slots — the regular weekly pattern, not a fixture list. */
const GAME_NIGHT = [
  { slot: 'SUN 1:00 PM ET', ch: 'CBS / FOX', show: 'NFL Sunday — early games' },
  { slot: 'SUN 8:20 PM ET', ch: 'NBC', show: 'Sunday Night Football' },
  { slot: 'MON 8:15 PM ET', ch: 'ESPN', show: 'Monday Night Football' },
  { slot: 'THU 8:15 PM ET', ch: 'Prime Video', show: 'Thursday Night Football' },
];

const CHANNEL_GROUPS: { title: string; channels: string[] }[] = [
  { title: 'League channels', channels: ['ESPN', 'ESPN2', 'NFL Network', 'NBA TV', 'MLB Network', 'NHL Network', 'FOX Sports 1', 'FOX Sports 2', 'CBS Sports Network'] },
  { title: 'Broadcast networks', channels: ['ABC', 'NBC', 'CBS', 'FOX'] },
  { title: 'More sport', channels: ['NBC Sports', 'beIN Sports', 'DAZN', 'Golf Channel', 'TNT', 'TBS', 'Paramount+'] },
];

const TRUST_ITEMS = [
  ['No card details needed', 'Start the free trial with no payment information. You test the real service first.'],
  ['Test it on game night', 'The trial covers a full evening: check your team, your channels and the picture quality.'],
  ['Honest about buffering', 'Most buffering is the home network, not the service. Our guides walk through the real fixes.'],
  ['Cancel anytime', 'No lock-in. Your plan ends when you say so, and the refund policy is on its own page.'],
];

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd]} />
      {/* HERO — split scoreboard: copy left, scoreboard card right */}
      <section className="relative overflow-hidden bg-field-deep text-white">
        <Particles />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-14 lg:grid-cols-2 lg:pt-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/60 px-4 py-1 text-xs font-black uppercase tracking-[0.25em] text-accent">
              <span className="live-dot inline-block h-2 w-2 rounded-full bg-accent" /> Sports-first IPTV · USA
            </p>
            <h1 className="mt-5 font-display text-5xl font-black uppercase leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Every game. <span className="text-accent">One subscription.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-200">
              IPTV Sports USA puts sport first: 57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — NFL, NBA, MLB, NHL, UFC, boxing, soccer and golf, on every screen you own. Worried about paying before you see the quality? You do not have to — test the real service free for 24 hours, no card details needed, and pay only when you are 100% convinced.
            </p>
            <CtaPair dark buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" className="mt-8 max-w-sm" />
            <p className="mt-4 text-sm text-slate-400">✓ No card details needed &nbsp;•&nbsp; ✓ Free 24-hour trial &nbsp;•&nbsp; ✓ Cancel anytime</p>
          </div>
          <div>
            <div className="overflow-hidden rounded-xl border border-white/15 bg-white text-slate-900 shadow-2xl">
              <div className="flex items-center justify-between bg-field px-5 py-3 text-white">
                <p className="font-display text-lg font-black uppercase tracking-wider">Game night</p>
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent"><span className="live-dot inline-block h-2 w-2 rounded-full bg-accent" /> Live schedule</p>
              </div>
              <ul className="divide-y divide-slate-200">
                {GAME_NIGHT.map((g) => (
                  <li key={g.slot} className="flex items-center justify-between gap-3 px-5 py-4">
                    <div>
                      <p className="font-display text-base font-black uppercase tracking-wide text-field-deep">{g.slot}</p>
                      <p className="text-sm text-slate-500">{g.show}</p>
                    </div>
                    <span className="rounded-md bg-green-100 px-3 py-1.5 text-xs font-black uppercase tracking-wide text-field">{g.ch}</span>
                  </li>
                ))}
              </ul>
              <p className="bg-slate-50 px-5 py-3 text-center text-xs text-slate-500">Plus NBA on ESPN &amp; TNT, MLB on FOX &amp; ESPN, NHL on ESPN &amp; TNT — all in the same subscription.</p>
            </div>
            <div className="mt-4 overflow-hidden rounded-xl">
              <Image
                src="/hero-sports-usa.jpg"
                alt="IPTV Sports USA — 4K sports at home"
                width={1600}
                height={900}
                className="kenburns h-52 w-full object-cover sm:h-64"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* STATS — scoreboard strip */}
      <section className="border-b-4 border-accent bg-white" aria-label="Service statistics">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-200 lg:grid-cols-4">
          <Counter bare value={57000} suffix="+" label="Live channels" />
          <Counter bare value={185000} suffix="+" label="Movies & series" />
          <Counter bare value={49000} suffix="+" label="Series in the library" />
          <Counter bare value={24} suffix="h" label="Free trial, no card needed" />
        </div>
      </section>

      {/* SPORT TABS — pick your sport */}
      <section className="mx-auto max-w-7xl px-4 py-16" aria-label="Sports covered">
        <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-field">Pick your sport</p>
        <h2 className="mt-2 text-center font-display text-4xl font-black uppercase tracking-tight text-field-deep">Built around the games you watch</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">Not a movie service with a sports section — a sports service first. Every tab below is a league, a tournament or a fight night you can watch live.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SPORT_TABS.map((s) => (
            <article key={s.id} className="score-card bg-white p-5">
              <p className="font-display text-2xl font-black uppercase tracking-wide text-field-deep">{s.label}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{s.note}</p>
              <Link href="/blog" className="mt-3 inline-block text-sm font-bold text-field">Read the sports guides →</Link>
            </article>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS — 3 steps, trial first */}
      <section className="border-y border-slate-200 bg-green-50/60">
        <div className="mx-auto max-w-5xl px-4 py-16">
          <h2 className="text-center font-display text-4xl font-black uppercase tracking-tight text-field-deep">From kickoff to kickoff in 3 steps</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ['01', 'Start the free trial', 'Message us on WhatsApp. Activation takes a few minutes and we never ask for card details.'],
              ['02', 'Install your player app', 'Firestick, Smart TV, Android, iOS and more — step-by-step guides on the install page, with free help if you get stuck.'],
              ['03', 'Watch the game', 'Log in with the details we send you. Test your team on game night before you pay anything.'],
            ].map(([n, t, d]) => (
              <div key={t} className="score-card bg-white p-6">
                <p className="font-display text-4xl font-black text-accent">{n}</p>
                <h3 className="mt-2 font-display text-xl font-black uppercase tracking-tight text-field-deep">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{d}</p>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-10 max-w-sm">
            <CtaPair buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" />
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-field">Our IPTV plans</p>
          <h2 className="mt-2 text-center font-display text-4xl font-black uppercase tracking-tight text-field-deep">Simple prices, every game included</h2>
          <p className="mt-2 text-center text-slate-500">Pick a plan — every Buy button opens WhatsApp for instant activation. Premium from $19.99 a month, Basic from $14.99.</p>
          <div className="mt-10"><PricingSection /></div>
        </div>
      </section>

      {/* CHANNELS — grouped by sport */}
      <section className="mx-auto max-w-7xl px-4 py-16" aria-label="Channels">
        <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-field">What you can watch</p>
        <h2 className="mt-2 text-center font-display text-4xl font-black uppercase tracking-tight text-field-deep">The channels that carry the games</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">League networks, broadcast networks and sports channels — all in one subscription, with the TV guide built in.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {CHANNEL_GROUPS.map((g) => (
            <div key={g.title} className="score-card bg-white p-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-black uppercase tracking-wide text-field-deep">
                <ScoreMark className="h-5 w-5 text-field" />{g.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.channels.filter((c) => CHANNELS.includes(c)).map((c) => (
                  <li key={c} className="rounded-lg bg-green-100 px-3 py-1.5 text-sm font-bold text-field-deep">{c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* TRUST — honest answers */}
      <section className="bg-field-deep text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-accent">Try before you pay</p>
          <h2 className="mx-auto mt-2 max-w-3xl font-display text-3xl font-black uppercase leading-tight tracking-tight sm:text-4xl">Sceptical? Good. Test it free for 24 hours.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">IPTV has a reputation problem, and we know it. The honest answer is a live test: no card, no payment, one full evening on your own TV.</p>
          <div className="mx-auto mt-10 grid max-w-5xl gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_ITEMS.map(([t, d]) => (
              <div key={t} className="border-l-2 border-accent/60 pl-4">
                <h3 className="font-display text-base font-black uppercase tracking-wide text-white">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{d}</p>
              </div>
            ))}
          </div>
          <CtaPair dark buyLabel="BUY NOW" trialLabel="START MY FREE TRIAL" className="mx-auto mt-10 max-w-sm" />
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-center font-display text-4xl font-black uppercase tracking-tight text-field-deep">Frequently asked questions</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="card p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* LATEST GUIDES */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-field">Sports IPTV guides</p>
          <h2 className="mt-2 text-center font-display text-4xl font-black uppercase tracking-tight text-field-deep">Latest sports guides</h2>
          <p className="mt-2 text-center text-slate-500">{ARTICLES.length} guides on sports IPTV in the USA — NFL, NBA, MLB, NHL, UFC, soccer, golf and pay-per-view.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
          <p className="mt-8 text-center"><Link href="/blog" className="font-display font-black uppercase tracking-wide text-field">See all guides →</Link></p>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 text-center">
        <ScoreMark className="mx-auto h-9 w-9 text-field" />
        <h2 className="mt-3 font-display text-3xl font-black uppercase tracking-tight text-field-deep">Ready for game night?</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-500">Buy now and get activated — or test everything free for 24 hours first. No card details needed for the trial.</p>
        <CtaPair buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" className="mx-auto mt-6 max-w-sm" />
      </section>
    </>
  );
}
