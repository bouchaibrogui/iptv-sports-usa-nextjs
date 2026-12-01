import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/lib/articles';

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="score-card overflow-hidden bg-white shadow-sm transition hover:shadow-md">
      <Link href={`/blog/${article.slug}`} className="block overflow-hidden" aria-label={article.title}>
        <Image src={article.image} alt={article.title} width={640} height={360} loading="lazy" className="h-44 w-full object-cover" />
      </Link>
      <div className="border-t-4 border-accent p-5">
        <p className="text-xs font-black uppercase tracking-wider text-field">{article.keyword || 'IPTV'}</p>
        <h3 className="mt-1 font-display text-lg font-black leading-snug text-field-deep">
          <Link href={`/blog/${article.slug}`} className="hover:text-field">{article.title}</Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-slate-500">{article.metaDescription}</p>
        <Link href={`/blog/${article.slug}`} className="mt-2 inline-block text-sm font-bold text-field">
          Read the guide →
        </Link>
      </div>
    </article>
  );
}
