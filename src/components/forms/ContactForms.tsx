"use client";

import { useId, useState } from "react";
import clsx from "clsx";
import Icon, { type IconName } from "@/components/ui/Icon";
import ContactEnquiry from "./ContactEnquiry";
import MessageForm from "./MessageForm";
import type { DeparturesByPackage } from "@/data/departures";

/**
 * The two forms on the contact page, behind a tab each.
 *
 * They exist separately because they are different jobs. The trip enquiry is a
 * lead: it asks which package and which departure, and the team rings back on
 * WhatsApp. The general message is correspondence: a career question, a piece
 * of feedback, a query about a booking already made — none of which fit a form
 * that insists you pick a trip first.
 *
 * Both panels stay mounted, hidden with `hidden` rather than unmounted, so
 * switching tabs to check something does not throw away what you have already
 * typed in the other one. `display: none` also keeps the hidden panel out of
 * the accessibility tree, so a screen reader is not read two forms at once.
 *
 * Keyboard behaviour follows the APG tabs pattern: arrow keys move between
 * tabs and activate as they go, Home and End jump to the ends.
 */

type TabKey = "trip" | "message";

const tabs: { key: TabKey; label: string; icon: IconName; hint: string }[] = [
  {
    key: "trip",
    label: "Plan a trip",
    icon: "compass",
    hint: "Dates, group size and the trip you have in mind.",
  },
  {
    key: "message",
    label: "Send a message",
    icon: "chat",
    hint: "Anything else — support, careers, feedback, press.",
  },
];

export default function ContactForms({ departures }: { departures?: DeparturesByPackage }) {
  const reactId = useId();
  const scope = reactId.replace(/[^a-zA-Z0-9_-]/g, "");
  const [active, setActive] = useState<TabKey>("trip");

  const tabId = (key: TabKey) => `${scope}-tab-${key}`;
  const panelId = (key: TabKey) => `${scope}-panel-${key}`;

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const index = tabs.findIndex((tab) => tab.key === active);
    let next = index;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp")
      next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;

    event.preventDefault();
    const key = tabs[next]!.key;
    setActive(key);
    document.getElementById(tabId(key))?.focus();
  }

  const activeTab = tabs.find((tab) => tab.key === active)!;

  return (
    <div className="overflow-hidden rounded-panel border border-line border-t-[5px] border-t-yellow bg-white shadow-hover">
      <div
        role="tablist"
        aria-label="How would you like to get in touch?"
        onKeyDown={onKeyDown}
        className="flex border-b border-line bg-light"
      >
        {tabs.map((tab) => {
          const selected = tab.key === active;

          return (
            <button
              key={tab.key}
              id={tabId(tab.key)}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={panelId(tab.key)}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.key)}
              className={clsx(
                "relative flex flex-1 items-center justify-center gap-2 px-4 py-4 font-display text-[15px] font-extrabold transition-colors max-b640:gap-1.5 max-b640:px-2.5 max-b640:py-3.5 max-b640:text-[13.5px]",
                selected ? "bg-white text-deep" : "text-muted hover:bg-white/60 hover:text-primary",
              )}
            >
              <Icon name={tab.icon} size={18} strokeWidth={2} />
              {tab.label}
              {selected ? (
                <span
                  className="absolute inset-x-4 bottom-0 h-[3px] rounded-t-full bg-yellow"
                  aria-hidden="true"
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <p className="border-b border-line bg-white px-7 pb-0 pt-5 text-[13.5px] leading-[1.6] text-muted max-b640:px-5 max-b640:pt-4 max-b640:text-[13px]">
        {activeTab.hint}
      </p>

      {/* `tab` is the frameless enquiry-form variant: this panel already
          draws the border, the radius and the yellow top edge. */}
      <div
        id={panelId("trip")}
        role="tabpanel"
        aria-labelledby={tabId("trip")}
        hidden={active !== "trip"}
      >
        <ContactEnquiry variant="tab" departures={departures} />
      </div>

      <div
        id={panelId("message")}
        role="tabpanel"
        aria-labelledby={tabId("message")}
        hidden={active !== "message"}
        className="p-10 max-b640:p-5"
      >
        <h2 className="font-display text-[28px] font-extrabold leading-[1.15] text-deep max-b640:text-[21px]">
          Send us a message
        </h2>
        <p className="mt-2.5 text-[14.5px] leading-[1.6] text-muted max-b640:mt-2 max-b640:text-[13.5px]">
          We read everything that arrives here and reply by email. For anything about a trip you are
          planning, the other tab will get you a faster, more useful answer.
        </p>

        <div className="mt-6">
          <MessageForm sourcePage="/contact" />
        </div>
      </div>
    </div>
  );
}
