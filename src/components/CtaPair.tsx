import { BUY_LINK, TRIAL_LINK, waLink } from '@/lib/site';

/** Scoreboard whistle mark. */
export function ScoreMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 2a10 10 0 0 1 0 20" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M7 9.5h10M8.5 14.5h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Stacked Buy + Free Trial CTA pair — Buy ALWAYS on top, Trial directly
 * underneath, same width. Used by every CTA group on the site.
 */
export default function CtaPair({
  buyLabel = 'BUY NOW',
  trialLabel = 'START YOUR 24-HOUR FREE TRIAL',
  buyMessage,
  dark = false,
  className = '',
}: {
  buyLabel?: string;
  trialLabel?: string;
  buyMessage?: string;
  dark?: boolean;
  className?: string;
}) {
  const buyHref = buyMessage ? waLink(buyMessage) : BUY_LINK;
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <a href={buyHref} className="btn-buy flex items-center justify-center gap-2 px-6 py-3 text-center text-sm font-bold">
        <ScoreMark />
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className={`flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-center text-sm font-bold transition ${
          dark
            ? 'border-2 border-white/50 text-white hover:border-white hover:bg-white/10'
            : 'border-2 border-field/30 bg-white text-field hover:border-field'
        }`}
      >
        {trialLabel}
      </a>
    </div>
  );
}
