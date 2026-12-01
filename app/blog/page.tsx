import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import BlogIndex from '@/components/BlogIndex';
import TrialBanner from '@/components/TrialBanner';
import { ARTICLES } from '@/lib/articles';

export const metadata: Metadata = {
  title: 'IPTV Blog — Sports Guides',
  description:
    'IPTV sports guides in English: NFL, NBA, MLB, NHL, UFC, soccer, golf, pay-per-view, 4K sports, free trial and setup help — all from IPTV Sports USA.',
  alternates: { canonical: 'https://iptv-sports-usa.com/blog', languages: { en: 'https://iptv-sports-usa.com/blog' } },
};

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'IPTV Sports USA Blog',
  url: 'https://iptv-sports-usa.com/blog',
  description: 'IPTV sports guides, setup help and troubleshooting from IPTV Sports USA.',
  inLanguage: 'en-US',
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={[blogJsonLd, breadcrumbJsonLd('Blog', '/blog')]} />
      <p className="mx-auto w-fit rounded-full border border-field/40 px-4 py-1 text-xs font-bold tracking-widest text-field">THE SPORTS DESK</p>
      <h1 className="mt-4 font-display text-5xl font-black uppercase tracking-tight text-field-deep">IPTV sports blog</h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        Sports coverage, buying advice and setup guides — every article ends with a free 24-hour trial so you can test for yourself.
      </p>
      <BlogIndex articles={ARTICLES} />
      <TrialBanner title="Finished reading? Try free" text="Everything in these guides works best with a real subscription — test it yourself free for 24 hours, no card details needed. Subscribe only when you are 100% convinced." />
    </div>
  );
}
