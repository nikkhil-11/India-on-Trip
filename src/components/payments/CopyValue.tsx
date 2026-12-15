"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import Icon from "@/components/ui/Icon";

/**
 * A payment detail with a copy button beside it.
 *
 * An account number and an IFSC are the two fields people most often mistype,
 * and on a phone a long-press selection usually grabs the label as well — so
 * every value here is one tap away from the clipboard instead.
 *
 * The confirmation is announced through a polite live region rather than only
 * swapping the icon, so it reaches a screen reader too. Where the Clipboard
 * API is unavailable or blocked (an insecure origin, a locked-down browser),
 * the button says so instead of silently doing nothing — the value is still on
 * screen to be selected by hand.
 */
export default function CopyValue({
  label,
  value,
  note,
  mono = false,
  tone = "light",
}: {
  label: string;
  value: string;
  note?: string;
  /** Tabular digits and wider tracking, for account numbers and IFSC codes. */
  mono?: boolean;
  /** `dark` is the variant used on the Deep Blue UPI card. */
  tone?: "light" | "dark";
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copy() {
    if (timer.current) clearTimeout(timer.current);

    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }

    timer.current = setTimeout(() => setState("idle"), 2400);
  }

  const dark = tone === "dark";

  return (
    <div
      className={clsx(
        "flex items-start gap-3 py-3.5 max-b640:gap-2.5",
        dark ? "border-white/15" : "border-line",
      )}
    >
      <div className="min-w-0 flex-1">
        <p
          className={clsx(
            "text-[12px] font-bold uppercase tracking-[0.08em]",
            dark ? "text-white/60" : "text-muted",
          )}
        >
          {label}
        </p>
        <p
          className={clsx(
            "mt-1 break-words font-display text-[17px] font-extrabold leading-[1.35] max-b640:text-[16px]",
            mono && "tabular-nums tracking-[0.04em]",
            dark ? "text-white" : "text-deep",
          )}
        >
          {value}
        </p>
        {note ? (
          <p className={clsx("mt-1.5 text-[13px] leading-[1.55]", dark ? "text-white/70" : "text-muted")}>
            {note}
          </p>
        ) : null}
      </div>

      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${label.toLowerCase()}`}
        className={clsx(
          "inline-flex h-11 shrink-0 items-center gap-1.5 rounded-btn border px-3 text-[13px] font-bold transition-colors",
          state === "failed"
            ? dark
              ? "border-white/45 text-white"
              : "border-danger text-danger"
            : state === "copied"
              ? dark
                ? "border-yellow bg-yellow text-deep"
                : "border-success bg-[#E7F5EC] text-success"
              : dark
                ? "border-white/40 text-white hover:bg-white/15"
                : "border-field text-primary hover:border-primary hover:bg-tint",
        )}
      >
        <Icon
          name={state === "copied" ? "check" : state === "failed" ? "alert" : "document"}
          size={16}
          strokeWidth={2}
        />
        <span>{state === "copied" ? "Copied" : state === "failed" ? "Select it" : "Copy"}</span>
      </button>

      <span aria-live="polite" className="sr-only">
        {state === "copied"
          ? `${label} copied to the clipboard`
          : state === "failed"
            ? `${label} could not be copied — select the value to copy it by hand`
            : ""}
      </span>
    </div>
  );
}
