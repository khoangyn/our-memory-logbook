"use client";

import { useEffect, useRef, useState } from "react";
import { BookCover } from "@/components/book/BookCover";
import { AnimationLayer } from "@/components/motion/AnimationLayer";
import { getThemeModeAttributes } from "@/lib/theme";

export interface EntranceSceneProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  editionLabel?: string;
}

/**
 * Cinematic Midnight Archive entrance composition.
 * Hosts the focal BookCover and an honest temporary preview state until Step 5.3 BookViewer is built.
 */
export function EntranceScene({
  title,
  subtitle,
  ctaLabel,
  editionLabel,
}: EntranceSceneProps) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const coverButtonRef = useRef<HTMLButtonElement | null>(null);
  const previewCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isPreviewOpen) {
      previewCardRef.current?.focus();
    }
  }, [isPreviewOpen]);

  useEffect(() => {
    if (!isPreviewOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsPreviewOpen(false);
        requestAnimationFrame(() => coverButtonRef.current?.focus());
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPreviewOpen]);

  function handleReturnToEntrance() {
    setIsPreviewOpen(false);
    requestAnimationFrame(() => coverButtonRef.current?.focus());
  }

  return (
    <div
      {...getThemeModeAttributes("midnight")}
      className="bg-stage text-ink-dark relative flex min-h-screen flex-1 flex-col justify-between overflow-x-clip px-6 py-10 sm:px-10 sm:py-14"
    >
      <AnimationLayer active={!isPreviewOpen} />

      {/* Quiet editorial header */}
      <header className="relative z-20 mx-auto flex w-full max-w-5xl items-center justify-between">
        <p className="font-caption text-accent-gold/90 text-xs tracking-[0.22em] uppercase">
          Midnight &amp; Petals
        </p>
        <p className="font-caption text-text-secondary text-xs tracking-[0.16em] uppercase">
          {isPreviewOpen ? "Reading Preview" : "Entrance"}
        </p>
      </header>

      {/* Main focal area */}
      <main className="relative z-20 mx-auto my-auto flex w-full max-w-5xl flex-col items-center justify-center py-10 sm:py-14">
        {!isPreviewOpen ? (
          <div className="flex w-full flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-center lg:gap-16">
            {/* Editorial intro copy */}
            <div className="max-w-md text-center lg:text-left">
              <p className="font-caption text-accent-gold text-xs tracking-[0.2em] uppercase">
                Digital Memory Logbook
              </p>
              <h1 className="font-display text-ink-dark mt-4 text-4xl leading-[1.12] font-normal tracking-tight sm:text-5xl">
                {title}
              </h1>
              <p className="font-body text-text-secondary mt-5 text-base leading-relaxed sm:text-lg">
                {subtitle}
              </p>
              <p className="font-caption text-ink-dark/60 mt-6 text-xs tracking-[0.14em] uppercase">
                Select the cover to preview inside
              </p>
            </div>

            {/* Focal closed book cover */}
            <div className="flex w-full max-w-[380px] justify-center">
              <BookCover
                title={title}
                subtitle={subtitle}
                editionLabel={editionLabel}
                ctaLabel={ctaLabel}
                onOpen={() => setIsPreviewOpen(true)}
                buttonRef={coverButtonRef}
              />
            </div>
          </div>
        ) : (
          /* Honest temporary preview state in scoped petals mode */
          <section
            ref={previewCardRef}
            tabIndex={-1}
            aria-labelledby="preview-heading"
            {...getThemeModeAttributes("petals")}
            className="bg-page text-ink-page shadow-book border-border-active w-full max-w-2xl rounded-2xl border p-8 focus-visible:outline-none sm:p-12"
          >
            <span className="font-caption bg-accent-rose/35 text-ink-page inline-block rounded-full px-3 py-1 text-[11px] tracking-[0.18em] uppercase">
              Temporary Preview &bull; Petals Mode
            </span>
            <h2
              id="preview-heading"
              className="font-display text-ink-page mt-5 text-3xl leading-tight font-normal sm:text-4xl"
            >
              {title}
            </h2>
            <p className="font-body text-ink-muted mt-4 max-w-[65ch] text-base leading-relaxed sm:text-lg">
              You have stepped inside the book&apos;s{" "}
              <strong className="text-ink-page font-medium">petals</strong>{" "}
              reading surface. The interactive spread engine, chapter
              pagination, and Polaroid memory entries are scheduled for Step
              5.3.
            </p>
            <div className="border-border-active mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
              <button
                type="button"
                onClick={handleReturnToEntrance}
                className="font-caption bg-cover text-ink-dark hover:bg-cover/90 focus-visible:ring-accent-gold focus-visible:ring-offset-page inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs tracking-[0.16em] uppercase transition-colors duration-[var(--duration-micro)] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <span aria-hidden="true">&larr;</span>
                <span>Return to Entrance</span>
              </button>
              <span className="font-caption text-ink-muted text-xs">
                Press Esc to return
              </span>
            </div>
          </section>
        )}
      </main>

      {/* Quiet footer */}
      <footer className="relative z-20 mx-auto flex w-full max-w-5xl items-center justify-center sm:justify-between">
        <p className="font-caption text-text-secondary text-xs">
          Step 5.2B &bull; Cinematic Entrance Prototype
        </p>
        <p className="font-caption text-text-secondary hidden text-xs sm:block">
          Midnight &amp; Petals Theme Foundation
        </p>
      </footer>
    </div>
  );
}
