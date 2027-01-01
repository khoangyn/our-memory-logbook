import type { RefObject } from "react";

export interface BookCoverProps {
  title: string;
  subtitle: string;
  editionLabel?: string;
  ctaLabel: string;
  onOpen: () => void;
  buttonRef?: RefObject<HTMLButtonElement | null>;
}

/**
 * Interactive closed book cover in Midnight & Petals (midnight mode).
 * Reusable cover presentation with spine depth, layered pages, and tactile hover/focus feedback.
 */
export function BookCover({
  title,
  subtitle,
  editionLabel,
  ctaLabel,
  onOpen,
  buttonRef,
}: BookCoverProps) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onOpen}
      className="group relative block w-full max-w-[340px] cursor-pointer text-left focus-visible:outline-none sm:max-w-[380px]"
      aria-label={`${ctaLabel} — ${title}`}
    >
      {/* Layered paper-edge depth peeking behind the right and bottom edges */}
      <span
        aria-hidden="true"
        className="bg-page/85 absolute inset-y-2 right-0 left-3 translate-x-2 translate-y-1.5 rounded-r-[var(--radius-cover-outer)] rounded-l-[var(--radius-cover-spine)] opacity-75 transition-transform duration-[var(--duration-micro)] ease-[var(--ease-soft-out)] group-hover:translate-x-2.5 group-hover:translate-y-2 group-focus-visible:translate-x-2.5 group-focus-visible:translate-y-2"
      />
      <span
        aria-hidden="true"
        className="bg-page/60 absolute inset-y-3 right-0 left-4 translate-x-3 translate-y-2.5 rounded-r-[var(--radius-cover-outer)] rounded-l-[var(--radius-cover-spine)] opacity-60 transition-transform duration-[var(--duration-micro)] ease-[var(--ease-soft-out)] group-hover:translate-x-3.5 group-hover:translate-y-3 group-focus-visible:translate-x-3.5 group-focus-visible:translate-y-3"
      />

      {/* Primary Walnut book cover */}
      <span className="bg-cover text-ink-dark shadow-book border-accent-gold/35 group-hover:border-accent-gold/75 group-focus-visible:ring-accent-gold group-focus-visible:ring-offset-stage relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-r-[var(--radius-cover-outer)] rounded-l-[var(--radius-cover-spine)] border p-7 transition-all duration-[var(--duration-micro)] ease-[var(--ease-soft-out)] group-hover:-translate-y-1 group-focus-visible:-translate-y-1 group-focus-visible:ring-2 group-focus-visible:ring-offset-4 sm:min-h-[470px] sm:p-9">
        {/* Left-edge bookbinding spine */}
        <span
          aria-hidden="true"
          className="border-accent-gold/25 from-stage/45 via-cover/20 to-transparent absolute inset-y-0 left-0 w-6 border-r bg-gradient-to-r sm:w-7"
        />

        {/* Inner embossed Antique Gold foil frame */}
        <span
          aria-hidden="true"
          className="border-accent-gold/25 pointer-events-none absolute inset-4 left-9 rounded-r-lg rounded-l-sm border sm:inset-5 sm:left-11"
        />

        {/* Top edition label */}
        <span className="relative z-10 pl-5 sm:pl-6">
          {editionLabel ? (
            <span className="font-caption text-accent-gold block text-[11px] tracking-[0.22em] uppercase">
              {editionLabel}
            </span>
          ) : null}
        </span>

        {/* Center embossed title & subtitle */}
        <span className="relative z-10 my-auto block pl-5 sm:pl-6">
          <span className="font-display text-ink-dark block text-3xl leading-[1.15] font-normal tracking-tight sm:text-4xl">
            {title}
          </span>
          <span
            aria-hidden="true"
            className="bg-accent-gold/55 my-5 block h-px w-14 transition-all duration-[var(--duration-micro)] ease-[var(--ease-soft-out)] group-hover:w-20 group-focus-visible:w-20"
          />
          <span className="font-body text-ink-dark/80 block text-sm leading-relaxed sm:text-base">
            {subtitle}
          </span>
        </span>

        {/* Bottom interaction invitation */}
        <span className="relative z-10 flex items-center justify-between pl-5 sm:pl-6">
          <span className="font-caption text-accent-gold inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase">
            <span>{ctaLabel}</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-[var(--duration-micro)] ease-[var(--ease-soft-out)] group-hover:translate-x-1 group-focus-visible:translate-x-1"
            >
              &rarr;
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}
