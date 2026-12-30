"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import Icon from "@/components/ui/Icon";
import Logo from "./Logo";
import { navLinks, site, utilityLinks } from "@/data/site";
import { track } from "@/lib/track";
import { whatsappEnabled, whatsappHrefOrFallback } from "@/lib/whatsapp";

/** Stable DOM id for a nav section's mobile submenu. */
function slugify(label: string) {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);

  // Which mobile section has its product submenu expanded; one at a time so
  // the panel never becomes a wall of links.
  const [openSection, setOpenSection] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const waHref = whatsappHrefOrFallback();

  // Escape closes the panel and returns focus to the hamburger.
  useEffect(() => {
    if (!menuOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeMenu();
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Scrolling the page closes the panel. The panel scrolls on its own
  // (`overscroll-contain`), so scrolling through the menu itself never
  // reaches the window and never trips this. A small allowance stops the
  // jitter of a tap from counting as a scroll.
  useEffect(() => {
    if (!menuOpen) return;

    const openedAt = window.scrollY;

    function onScroll() {
      if (Math.abs(window.scrollY - openedAt) > 24) closeMenu();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    setOpenSection(null);
  }

  function isActive(href: string) {
    if (href.startsWith("/#") || href === "/") return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function onWhatsAppClick() {
    track("whatsapp_click", { source_page: pathname, variant: "header" });
  }

  useEffect(() => {
    let lastScrollY = window.scrollY;

    function handleScroll() {
      // Your mobile navigation uses the b960 breakpoint.
      if (window.innerWidth >= 960) {
        setHeaderVisible(true);
        return;
      }

      const currentScrollY = window.scrollY;
      const difference = currentScrollY - lastScrollY;

      // Always show header near the top.
      if (currentScrollY <= 50) {
        setHeaderVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      // Ignore small movements to prevent flickering.
      if (Math.abs(difference) < 8) return;

      if (difference > 0) {
        // Scrolling down.
        if (!menuOpen) {
          setHeaderVisible(false);
        }
      } else {
        // Scrolling up.
        setHeaderVisible(true);
      }

      lastScrollY = currentScrollY;
    }

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [menuOpen]);

  return (
    <>
      {/* Utility bar — stays stuck above the nav for the whole scroll. Its
          height and the nav's live in `--utility-h` / `--nav-h` so the trip
          page's sticky tabs and sidebar can offset themselves by the same
          numbers. */}
      <div className="sticky top-0 z-[60] h-[var(--utility-h)] bg-deep text-white">
        <div className="container-page flex h-full items-center justify-between gap-6 max-b640:gap-3">
          <div className="flex min-w-0 items-center gap-3.5">
            <p className="truncate text-[13.5px] text-white/90 max-b640:text-[12px]">
              {site.utilityMessage}
            </p>
            <span className="hidden shrink-0 rounded-full bg-yellow px-3 py-1 text-[12.5px] font-bold text-deep b1000:inline-block">
              {site.promoChip}
            </span>
          </div>

          <nav
            aria-label="Secondary"
            className="hidden shrink-0 items-center gap-5 b780:flex"
          >
            {utilityLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[13.5px] text-white/90 transition-colors hover:text-yellow"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <header
        className={clsx(
          "sticky top-[var(--utility-h)] z-50 border-b border-line bg-white shadow-nav",
          "transform transition-transform duration-300 ease-in-out",
          headerVisible ? "translate-y-0" : "-translate-y-full",
          "b960:translate-y-0",
        )}
      >
        <div className="container-page flex h-[var(--nav-h)] items-center justify-between gap-6 max-b640:gap-2">
          <Logo priority showTagline={false} height={58} />

          <nav
            aria-label="Main"
            className="hidden items-center gap-1 b960:flex"
          >
            {navLinks.map((link, index) => {
              const active = isActive(link.href);
              const children = link.children ?? [];
              // Weekend getaways run to ten entries — those go two-up so the
              // panel never runs past the bottom of the viewport.
              const wide = children.length > 6;
              const last = index === navLinks.length - 1;

              return (
                <div key={link.label} className="group relative">
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={clsx(
                      "relative inline-flex h-11 items-center gap-1.5 px-3.5 text-[15px] font-semibold transition-colors",
                      active ? "text-deep" : "text-body hover:text-primary",
                    )}
                  >
                    {link.label}
                    {children.length > 0 ? (
                      <Icon
                        name="chevron"
                        size={15}
                        className="transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                        aria-hidden="true"
                      />
                    ) : null}
                    {active ? (
                      <span
                        className="absolute inset-x-3 -bottom-[18px] h-[3px] rounded-full bg-yellow"
                        aria-hidden="true"
                      />
                    ) : null}
                  </Link>

                  {/* Opens on hover and on keyboard focus. The `pt-3` wrapper is
                      a transparent bridge, so the pointer can cross the gap
                      between the link and the panel without it closing. */}
                  {children.length > 0 ? (
                    <div
                      className={clsx(
                        "invisible absolute top-full z-50 pt-3 opacity-0 transition-[opacity,visibility] duration-150",
                        "group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100",
                        last ? "right-0" : "left-0",
                      )}
                    >
                      <div
                        className={clsx(
                          "rounded-card border border-line bg-white p-2 shadow-hover",
                          wide
                            ? "grid w-[620px] grid-cols-2 gap-x-1"
                            : "w-[340px]",
                        )}
                      >
                        {children.map((child) => (
                          <Link
                            key={`${child.label}-${child.href}`}
                            href={child.href}
                            className="flex items-center justify-between gap-3 rounded-btn px-3 py-2.5 text-[14.5px] font-semibold text-body transition-colors hover:bg-light hover:text-primary"
                          >
                            <span>{child.label}</span>
                            {child.meta ? (
                              <span className="shrink-0 text-[12.5px] font-medium text-muted">
                                {child.meta}
                              </span>
                            ) : null}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={waHref}
              onClick={onWhatsAppClick}
              {...(waHref.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-btn bg-yellow px-3 font-sans text-[15px] font-bold text-deep transition-colors hover:bg-[#F0C800] b520:px-5"
            >
              <Icon name="whatsapp" size={19} strokeWidth={2} />
              {/* Stays in the accessibility tree when the label is hidden at
                  <=520px, so the accessible name always matches the visible
                  text where there is one. */}
              <span className="max-b520:sr-only">WhatsApp Us</span>
              {whatsappEnabled ? null : (
                <span className="sr-only">
                  {" "}
                  — number not configured yet, opens the enquiry form
                </span>
              )}
            </a>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid h-11 w-11 place-items-center rounded-btn border border-line text-deep transition-colors hover:bg-light b960:hidden"
            >
              <Icon
                name={menuOpen ? "close" : "menu"}
                size={22}
                strokeWidth={2}
              />
            </button>
          </div>
        </div>

        {/* Mobile panel. Absolutely placed under the bar so it overlays the
            page rather than pushing it down: in flow, opening it grew the
            sticky header and the browser's scroll anchoring jumped the page
            by the panel's height. Its own height is capped to the screen, and
            it scrolls inside itself. */}
        <div
          id="mobile-menu"
          ref={panelRef}
          hidden={!menuOpen}
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--utility-h)-var(--nav-h))] overflow-y-auto overscroll-contain border-t border-line bg-white b960:hidden"
        >
          <div className="container-page py-3">
            <nav aria-label="Main (mobile)" className="flex flex-col">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                const children = link.children ?? [];
                const expanded = openSection === link.label;
                const panelId = `mobile-submenu-${slugify(link.label)}`;

                return (
                  <div key={link.label} className="border-b border-line">
                    <div className="flex items-center">
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        onClick={closeMenu}
                        className={clsx(
                          "flex h-12 flex-1 items-center gap-2.5 text-[15px] font-semibold",
                          active ? "text-deep" : "text-body",
                        )}
                      >
                        {active ? (
                          <span
                            className="h-5 w-[3px] rounded-full bg-yellow"
                            aria-hidden="true"
                          />
                        ) : null}
                        {link.label}
                      </Link>

                      {children.length > 0 ? (
                        <button
                          type="button"
                          onClick={() =>
                            setOpenSection(expanded ? null : link.label)
                          }
                          aria-expanded={expanded}
                          aria-controls={panelId}
                          className="grid h-12 w-12 shrink-0 place-items-center text-primary"
                        >
                          {/* The chevron alone has no accessible name, so the
                              control says which section it opens. */}
                          <span className="sr-only">
                            {expanded
                              ? `Hide packages under ${link.label}`
                              : `Show packages under ${link.label}`}
                          </span>
                          <Icon
                            name="chevron"
                            size={18}
                            className={clsx(
                              "transition-transform duration-200",
                              expanded && "rotate-180",
                            )}
                            aria-hidden="true"
                          />
                        </button>
                      ) : (
                        <Icon
                          name="right"
                          size={18}
                          className="mr-[13px] shrink-0 text-primary"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    {children.length > 0 ? (
                      <div
                        id={panelId}
                        hidden={!expanded}
                        className="pb-2 pl-2.5"
                      >
                        {children.map((child) => (
                          <Link
                            key={`${child.label}-${child.href}`}
                            href={child.href}
                            onClick={closeMenu}
                            className="flex items-center justify-between gap-3 border-l-2 border-line py-2.5 pl-3 text-[14.5px] font-medium text-muted"
                          >
                            <span>{child.label}</span>
                            {child.meta ? (
                              <span className="shrink-0 text-[12.5px] text-muted/80">
                                {child.meta}
                              </span>
                            ) : null}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </nav>

            {/*
              One row at every width, never two.

              The five labels measure 282px set at 13.5px and 251px at 12px.
              Inside the 16px phone gutter that leaves 288px to play with on a
              360px screen and 288px on a 320px one, so the row only fits below
              420px once the type steps down to 12px — the floor the type scale
              sets — and the fixed gap gives way to `justify-between`, which
              hands whatever is left over to the four gaps rather than demanding
              a width the screen has not got. Above 420px the labels are back at
              13.5px with a 20px gap, which needs 362px and has at least 388px.

              `flex-nowrap` and the per-link `whitespace-nowrap` are what hold
              the line: without them "Contact Us" breaks across two rows before
              the row itself does. A sixth link would not fit at 320px — the
              budget above is the thing to re-measure if one is ever added.
            */}
            <div className="flex flex-nowrap items-center gap-x-5 py-4 max-b420:justify-between max-b420:gap-x-1.5">
              {utilityLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  className="whitespace-nowrap text-[13.5px] font-medium text-muted max-b420:text-[12px]"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <a
              href={waHref}
              onClick={onWhatsAppClick}
              {...(waHref.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="mb-3 flex h-12 w-full items-center justify-center gap-2 rounded-btn bg-yellow font-sans text-[15px] font-bold text-deep"
            >
              <Icon name="whatsapp" size={19} strokeWidth={2} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </header>

      {/* Tap-outside backdrop for the mobile panel. It sits outside <header>
          because the header's transform would pin a fixed child to the
          header instead of the viewport. Pointer-only: keyboard users close
          with Escape or the ✕ button. */}
      {menuOpen ? (
        <div
          aria-hidden="true"
          onClick={closeMenu}
          className="fixed inset-0 z-40 bg-deep/40 b960:hidden"
        />
      ) : null}
    </>
  );
}
