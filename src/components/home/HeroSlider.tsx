"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import clsx from "clsx";
import Icon from "@/components/ui/Icon";
import PhotoSlot from "@/components/ui/PhotoSlot";
import Button from "@/components/ui/Button";
import { heroSlides } from "@/data/home";

/** How long each slide holds before the next one fades in. */
const SLIDE_MS = 3000;

/**
 * Browser state the component reads but does not own, subscribed to with
 * `useSyncExternalStore`. Holding these in `useState` and seeding them from an
 * effect would render once with the wrong value and immediately render again;
 * this way the first client render already sees the truth.
 *
 * Both server snapshots are the permissive answer, so the markup React
 * hydrates against is the one that autoplays.
 */
function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onStoreChange);
      return () => list.removeEventListener("change", onStoreChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

function subscribeVisibility(onStoreChange: () => void) {
  document.addEventListener("visibilitychange", onStoreChange);
  return () => document.removeEventListener("visibilitychange", onStoreChange);
}

function useDocumentHidden(): boolean {
  return useSyncExternalStore(
    subscribeVisibility,
    () => document.hidden,
    () => false,
  );
}

/**
 * Three crossfading hero slides, advancing one at a time every 3s.
 *
 * Autoplay stops for any of four reasons, and the deck only moves when none of
 * them apply: the visitor pressed pause, the pointer is over the hero or focus
 * is inside it, the tab is in the background, or the OS asks for reduced
 * motion. Advancing by hand also restarts the clock, so a slide reached via the
 * dots or arrows always gets its full 3s rather than whatever was left over.
 */
export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  /** Set by the pause button, and sticky until the visitor presses play. */
  const [paused, setPaused] = useState(false);
  /** Transient: pointer over the hero, or keyboard focus somewhere inside it. */
  const [held, setHeld] = useState(false);
  /** Background tabs throttle timers, so the deck would lurch on return. */
  const hidden = useDocumentHidden();
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const total = heroSlides.length;

  const step = useCallback(
    (delta: number) => setIndex((current) => (current + delta + total) % total),
    [total],
  );

  const autoplay = !paused && !held && !hidden && !reduceMotion;

  /**
   * A fresh timeout per slide rather than one long-lived interval: `index` is a
   * dependency, so a manual advance tears the pending timer down and starts the
   * next 3s from the slide the visitor actually landed on.
   */
  useEffect(() => {
    if (!autoplay) return;

    const timer = window.setTimeout(() => step(1), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [autoplay, index, step]);

  return (
    <section
      className="relative h-[640px] overflow-hidden bg-deep max-b640:h-[560px]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured trips"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      {heroSlides.map((slide, slideIndex) => {
        const active = slideIndex === index;

        return (
          <div
            key={slide.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${slideIndex + 1} of ${total}: ${slide.title}`}
            aria-hidden={!active}
            inert={!active}
            className={clsx(
              "absolute inset-0 transition-opacity duration-[600ms] ease-brand",
              active ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            {/*
              Not `100vw`. The hero's height is fixed while its width is not, so
              `object-cover` scales the master to the 640px (560px on phones)
              height first and the width it actually needs bottoms out around
              960 CSS px — it never follows the viewport down. Declaring 100vw
              had phones asking for a 640w file and upscaling it to cover.
              Above 960px the viewport is the binding edge again, so 100vw.
            */}
            <PhotoSlot
              src={slide.image}
              alt={slide.imageAlt}
              sizes="(max-width: 960px) 960px, 100vw"
              priority={slideIndex === 0}
              hideLabel
            />
            <span className="scrim-lr absolute inset-0" aria-hidden="true" />

            <div className="container-page relative flex h-full flex-col justify-center pb-28 max-b640:pb-20 max-b640:pt-5">
              <div className="max-w-[660px]">
                <p className="inline-block rounded-full bg-yellow px-3.5 py-1.5 text-[12.5px] font-extrabold uppercase tracking-[0.1em] text-deep max-b640:text-[12px] max-b640:tracking-[0.06em]">
                  {slide.eyebrow}
                </p>

                <h1 className="t-display mt-5 !text-white max-b640:mt-3">{slide.title}</h1>

                <p className="mt-4 max-w-[560px] text-[17px] leading-[1.6] text-white/85 max-b640:mt-2.5 max-b640:text-[15px]">
                  {slide.text}
                </p>

                <ul className="mt-7 grid grid-cols-2 gap-2.5 max-b640:mt-4 max-b640:gap-2 b640:flex b640:flex-wrap">
                  {slide.chips.map((chip) => (
                    <li
                      key={chip.label}
                      className="inline-flex items-center gap-2 rounded-full border border-white/28 bg-white/14 px-3 py-2 text-[13px] font-semibold text-white backdrop-blur-[2px]"
                    >
                      <Icon name={chip.icon} size={16} strokeWidth={2} className="text-yellow" />
                      {chip.label}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3 max-b640:mt-5">
                  <Button href={slide.cta.href} variant="primary" size="xl">
                    {slide.cta.label}
                  </Button>
                  {/* Hidden on mobile. The wrapper owns the `hidden` so it
                      cannot collide with Button's own `inline-flex`. */}
                  <span className="hidden b640:inline-flex">
                    <Button href={slide.secondaryHref} variant="ghost" size="xl">
                      View Packages
                    </Button>
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Controls */}
      <div className="container-page pointer-events-none absolute inset-x-0 bottom-7 max-b640:bottom-5">
        {/*
          `flex-wrap` is the desktop safety net. On a phone it was the bug: the
          dots, the counter, the pause button and the two arrows add up to more
          than 360px, so the arrows dropped to a second row, the strip grew to
          ~108px tall and the slide's own CTA — centred against a bottom padding
          sized for one row — sat underneath it. Below 640px every control is
          sized to fit one row instead, each still clearing the 24x24 minimum
          WCAG 2.5.8 asks of a target.
        */}
        <div className="flex flex-wrap items-center justify-between gap-4 max-b640:flex-nowrap max-b640:gap-2">
          <div className="pointer-events-auto flex items-center gap-4 max-b640:gap-2">
            <ul className="flex items-center gap-2">
              {heroSlides.map((slide, slideIndex) => {
                const active = slideIndex === index;
                return (
                  <li key={slide.title}>
                    <button
                      type="button"
                      onClick={() => setIndex(slideIndex)}
                      aria-label={`Show slide ${slideIndex + 1}: ${slide.title}`}
                      aria-current={active ? "true" : undefined}
                      className="grid h-11 min-w-11 place-items-center px-0.5 max-b640:h-10 max-b640:w-6 max-b640:min-w-6 max-b640:px-0"
                    >
                      <span
                        className={clsx(
                          "block h-2.5 rounded-full transition-all duration-300",
                          active ? "w-8 bg-yellow" : "w-2.5 bg-white/55",
                        )}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>

            {/*
              Announced only while the deck is still. Left polite during
              autoplay it would interrupt a screen reader every 3 seconds.
            */}
            <p
              className="font-display text-[14px] font-extrabold text-white/90 max-b640:whitespace-nowrap max-b640:text-[12.5px]"
              aria-live={autoplay ? "off" : "polite"}
            >
              {String(index + 1).padStart(2, "0")}{" "}
              <span className="text-white/50">/ {String(total).padStart(2, "0")}</span>
            </p>

            {/*
              WCAG 2.2.2 — content that moves on its own needs a stop.

              Hidden under reduced motion, where nothing moves to pause, but
              hidden in CSS rather than by branching on `reduceMotion`: that
              value only resolves on the client, so a branch here would render
              the button for everyone and then rip it away from exactly the
              people who asked for less movement.
            */}
            <button
              type="button"
              onClick={() => setPaused((current) => !current)}
              aria-label={paused ? "Play automatic slide changes" : "Pause automatic slide changes"}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/35 bg-white/14 text-white backdrop-blur-[2px] transition-colors hover:bg-white/25 motion-reduce:hidden max-b640:h-9 max-b640:w-9"
            >
              <Icon name={paused ? "play" : "pause"} size={18} strokeWidth={2} />
            </button>
          </div>

          <div className="pointer-events-auto flex shrink-0 items-center gap-2.5 max-b640:gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous slide"
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-deep transition-colors hover:bg-light max-b640:h-10 max-b640:w-10"
            >
              <Icon name="left" size={20} strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next slide"
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-yellow text-deep transition-colors hover:bg-[#F0C800] max-b640:h-10 max-b640:w-10"
            >
              <Icon name="right" size={20} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
