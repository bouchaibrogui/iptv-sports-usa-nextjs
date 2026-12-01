 'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BUY_LINK, TRIAL_LINK } from '@/lib/site';
import { ScoreMark } from '@/components/CtaPair';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/plans', label: 'Plans' },
  { href: '/install', label: 'Install' },
  { href: '/reseller', label: 'Reseller' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

const TICKER = ['NFL', 'NBA', 'MLB', 'NHL', 'UFC', 'BOXING', 'SOCCER', 'PREMIER LEAGUE', 'COLLEGE FOOTBALL', 'MARCH MADNESS', 'GOLF', 'SUPER BOWL', 'WORLD CUP'];

function HeaderCtas({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <a href={BUY_LINK} onClick={onNavigate} className="btn-buy flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold sm:text-sm">
        <ScoreMark className="h-3.5 w-3.5" />
        BUY NOW
      </a>
      <a
        href={TRIAL_LINK}
        onClick={onNavigate}
        className="flex items-center justify-center gap-1.5 rounded-xl border-2 border-field/30 bg-white px-4 py-2 text-xs font-bold text-field hover:border-field sm:text-sm"
      >
        FREE TRIAL
      </a>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Scoreboard ticker — league tabs, no scores claimed */}
      <div className="overflow-hidden bg-field-deep py-1.5" aria-label="Sports covered">
        <div className="ticker-track flex w-max gap-0">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="mx-3 flex items-center gap-3 whitespace-nowrap font-display text-xs font-bold tracking-[0.2em] text-white/85">
              {t} <span className="text-accent">◆</span>
            </span>
          ))}
        </div>
      </div>
      {/* Sticky banner — trial-only (a banner, not a CTA group). */}
      <a
        href={TRIAL_LINK}
        className="flex items-center justify-center gap-2 bg-accent px-4 py-2 text-center text-xs font-bold tracking-wide text-field-deep sm:text-sm"
      >
        <ScoreMark className="h-4 w-4 text-field-deep" />
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      <div className="border-b-4 border-accent bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="flex items-center gap-2" aria-label="IPTV Sports USA home">
            <Image src="/logo-sports-usa.svg" alt="IPTV Sports USA logo" width={210} height={44} className="h-11 w-auto" priority />
          </Link>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`rounded-lg px-3 py-2 font-display text-sm font-bold uppercase tracking-wider ${pathname === n.href ? 'bg-field text-white' : 'text-slate-700 hover:bg-green-50 hover:text-field'}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hidden sm:block">
            <HeaderCtas />
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg border-2 border-field/25 px-3 py-2 font-bold text-field lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            ☰
          </button>
        </div>
        {open && (
          <nav className="border-t-2 border-accent/40 bg-field-deep px-4 py-4 lg:hidden" aria-label="Mobile navigation">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 font-display font-bold uppercase tracking-wider text-white">
                {n.label}
              </Link>
            ))}
            <div className="mt-3">
              <HeaderCtas onNavigate={() => setOpen(false)} />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
