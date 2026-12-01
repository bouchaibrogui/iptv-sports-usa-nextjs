import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Image from 'next/image';
import PricingSection from '@/components/PricingSection';
import { TRIAL_LINK } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About IPTV Sports USA — Sports IPTV',
  description:
    'About IPTV Sports USA: sports-first IPTV in the USA with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K. Free 24-hour trial and support on WhatsApp.',
  alternates: { canonical: 'https://iptv-sports-usa.com/about', languages: { en: 'https://iptv-sports-usa.com/about' } },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('About', '/about')} />
      <p className="mx-auto w-fit rounded-full border border-field/40 px-4 py-1 text-xs font-bold tracking-widest text-field">ABOUT THE SITE</p>
      <h1 className="mt-4 text-center font-display text-5xl font-black uppercase tracking-tight text-field-deep">About IPTV Sports USA</h1>
      <p className="mx-auto mt-4 max-w-3xl text-center leading-relaxed text-slate-600">
        IPTV Sports USA is a sports-first IPTV service built for viewers who plan their week around games: live TV from around the world, every major American sport and a movie and series library big enough to replace several streaming apps — for a fraction of the price of cable TV.
      </p>
      <div className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-xl border-t-4 border-accent">
        <Image src="/hero-sports-usa.jpg" alt="Sports night at home with IPTV Sports USA" width={1600} height={865} className="w-full object-cover" priority />
      </div>
      <section className="mx-auto mt-12 max-w-4xl">
        <h2 className="font-display text-3xl font-black uppercase tracking-tight text-field-deep">Basic vs Premium</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead><tr className="bg-[#e8f5ee] text-left text-field"><th className="border border-slate-200 p-3">Feature</th><th className="border border-slate-200 p-3">Basic</th><th className="border border-slate-200 p-3">Premium</th></tr></thead>
            <tbody className="text-slate-600">
              <tr><td className="border border-slate-200 p-3">Live channels</td><td className="border border-slate-200 p-3">10,000+</td><td className="border border-slate-200 p-3">57,000+</td></tr>
              <tr><td className="border border-slate-200 p-3">Movies &amp; series</td><td className="border border-slate-200 p-3">80,000</td><td className="border border-slate-200 p-3">185,000</td></tr>
              <tr><td className="border border-slate-200 p-3">Quality</td><td className="border border-slate-200 p-3">HD / FHD</td><td className="border border-slate-200 p-3">HD / FHD / 4K / 8K</td></tr>
              <tr><td className="border border-slate-200 p-3">Sports &amp; pay-per-view</td><td className="border border-slate-200 p-3">NFL / NBA / MLB / soccer</td><td className="border border-slate-200 p-3">Every sport &amp; pay-per-view</td></tr>
              <tr><td className="border border-slate-200 p-3">Adult 18+</td><td className="border border-slate-200 p-3">No</td><td className="border border-slate-200 p-3">Optional</td></tr>
              <tr><td className="border border-slate-200 p-3">Price from</td><td className="border border-slate-200 p-3">$14.99/month</td><td className="border border-slate-200 p-3">$19.99/month</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="mt-12">
        <h2 className="text-center font-display text-4xl font-black uppercase tracking-tight text-field-deep">Choose your plan</h2>
        <div className="mt-8"><PricingSection /></div>
        <p className="mt-6 text-center">
          <a href={TRIAL_LINK} className="font-bold text-field">Start a free 24h trial →</a>
        </p>
      </section>
    </div>
  );
}
