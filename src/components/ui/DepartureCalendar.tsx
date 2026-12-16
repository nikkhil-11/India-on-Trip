"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import Icon from "./Icon";
import { fixedBox, portalHost } from "@/lib/popover";
import {
  dayMonthYear,
  isoAddDays,
  isoAddMonths,
  isoFromDayMonthYear,
  isoMonthIndex,
  isoParts,
  isoToday,
  monthGrid,
  monthTitle,
  WEEKDAY_LONG,
  WEEKDAY_SHORT,
} from "@/lib/date";

/**
 * The Departure Batch field: a month calendar with the open departures on it.
 *
 * A list of dates tells you what is on offer; a calendar tells you when it is
 * — which week of which month, how it sits against the dates you already had
 * in mind. The field had been a dropdown of labels, or on pages with no trip
 * behind them a free-text box that let someone ask for a day no group leaves
 * on. Both are replaced by this.
 *
 * Two modes, from one control:
 *
 * - **Departures.** Only the days a trip actually leaves on can be picked.
 *   Everything else is visibly closed, the chosen departure's whole span is
 *   shaded so the length of the trip reads at a glance, and the footer keeps
 *   the escape hatches the dropdown had — clear it, or ask for other dates.
 * - **Open dates.** No trip picked yet, or a private trip that runs whenever
 *   the traveller likes: every day from today on is open, and the value is a
 *   single preferred start date.
 *
 * Styling and popup behaviour follow `Select`, deliberately: same trigger
 * height and border, same portalled fixed panel so the sticky header and the
 * enquiry dialog cannot clip it, same dismissal rules. Keyboard follows the
 * APG date-picker dialog — focus moves into the grid, arrows walk the days,
 * Escape closes and hands focus back.
 */

export type CalendarDeparture = {
  /** What the enquiry carries, e.g. "28 Nov 2026 → 06 Dec 2026". */
  value: string;
  /** What the field shows once it is chosen, e.g. "28 Nov → 06 Dec 2026". */
  label: string;
  /** First and last day, as `YYYY-MM-DD`. */
  start: string;
  end: string;
  /** Muted note on the day, e.g. a departure that is filling fast. */
  hint?: string;
};

export type DepartureCalendarProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  /** The open departures. Omit — or pass none — for the open-dates mode. */
  departures?: CalendarDeparture[];
  /** Footer choice for dates the list does not hold. */
  otherOption?: string;
  placeholder?: string;
  invalid?: boolean;
  className?: string;
  "aria-describedby"?: string;
};

const PANEL_WIDTH = 304;
const PANEL_GAP = 8;
/** How far ahead the open-dates mode will page. */
const OPEN_MONTHS_AHEAD = 24;

type PanelPosition = { left: number; top?: number; bottom?: number };

export default function DepartureCalendar({
  id,
  value,
  onChange,
  onBlur,
  departures,
  otherOption,
  placeholder = "Select a date",
  invalid = false,
  className,
  "aria-describedby": describedBy,
}: DepartureCalendarProps) {
  const today = useMemo(() => isoToday(), []);
  const open_ = departures && departures.length > 0 ? departures : null;

  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<PanelPosition | null>(null);
  const [container, setContainer] = useState<HTMLElement | null>(null);

  /** Departure start day → the departure, for painting and picking. */
  const byStart = useMemo(() => {
    const map = new Map<string, CalendarDeparture>();
    for (const departure of open_ ?? []) map.set(departure.start, departure);
    return map;
  }, [open_]);

  const selected = open_?.find((departure) => departure.value === value) ?? null;
  /** In open-dates mode the value is the day itself, written out. */
  const freeDay = open_ === null && value ? isoFromDayMonthYear(value) : null;
  const selectedDay = selected?.start ?? freeDay;

  /** The months the calendar will page between, inclusive. */
  const [firstMonth, lastMonth] = useMemo(() => {
    if (open_) {
      const starts = open_.map((departure) => departure.start).sort();
      return [starts[0], starts[starts.length - 1]];
    }
    return [today, isoAddMonths(today, OPEN_MONTHS_AHEAD)];
  }, [open_, today]);

  const clampMonth = useCallback(
    (iso: string) => {
      if (isoMonthIndex(iso) < isoMonthIndex(firstMonth)) return firstMonth;
      if (isoMonthIndex(iso) > isoMonthIndex(lastMonth)) return lastMonth;
      return iso;
    },
    [firstMonth, lastMonth],
  );

  /** The month on show, and the day the arrow keys are sitting on. */
  const [month, setMonth] = useState(() => clampMonth(selectedDay ?? firstMonth));
  const [focusDay, setFocusDay] = useState<string | null>(null);

  const canSelect = useCallback(
    (iso: string) => (open_ ? byStart.has(iso) : iso >= today),
    [open_, byStart, today],
  );

  const measure = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const below = window.innerHeight - rect.bottom - PANEL_GAP;
    const above = rect.top - PANEL_GAP;
    /** Flip upwards only when the grid genuinely fits better up there. */
    const flip = below < 360 && above > below;
    // Pulled back inside the viewport: the panel is wider than the field.
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - PANEL_WIDTH - 8));
    /* Viewport coordinates are not what `fixed` offsets mean inside the
       enquiry dialog, which has a transform of its own. */
    const box = fixedBox(portalHost(trigger));

    setPosition({
      left: left - box.left,
      top: flip ? undefined : rect.bottom + PANEL_GAP - box.top,
      bottom: flip ? box.bottom - (rect.top - PANEL_GAP) : undefined,
    });
  }, []);

  function openPanel() {
    const landing = clampMonth(selectedDay ?? firstMonth);
    setMonth(landing);
    setFocusDay(selectedDay ?? firstSelectableIn(landing) ?? landing);
    measure();
    setContainer(portalHost(triggerRef.current));
    setOpen(true);
  }

  function closePanel({ refocus = true }: { refocus?: boolean } = {}) {
    setOpen(false);
    setFocusDay(null);
    if (refocus) triggerRef.current?.focus();
    else onBlur?.();
  }

  /** The day the keyboard should land on when a month comes into view. */
  function firstSelectableIn(monthIso: string): string | null {
    return monthGrid(monthIso).find(
      (day) => isoParts(day).month === isoParts(monthIso).month && canSelect(day),
    ) ?? null;
  }

  function commit(iso: string) {
    const departure = byStart.get(iso);
    onChange(departure ? departure.value : dayMonthYear(iso));
    closePanel();
  }

  /** Moves the keyboard's day, bringing the month with it when it crosses. */
  function moveFocus(days: number) {
    const from = focusDay ?? selectedDay ?? firstMonth;
    const next = isoAddDays(from, days);
    if (isoMonthIndex(next) < isoMonthIndex(firstMonth)) return;
    if (isoMonthIndex(next) > isoMonthIndex(lastMonth)) return;

    setFocusDay(next);
    if (isoMonthIndex(next) !== isoMonthIndex(month)) setMonth(next);
  }

  function stepMonth(months: number) {
    const next = clampMonth(isoAddMonths(month, months));
    if (next === month) return;
    setMonth(next);
    setFocusDay(firstSelectableIn(next) ?? next);
  }

  // Reposition rather than close: the sticky header, the trip sidebar and the
  // enquiry dialog can all scroll under an open panel.
  useEffect(() => {
    if (!open) return;

    const onReflow = () => measure();
    window.addEventListener("scroll", onReflow, true);
    window.addEventListener("resize", onReflow);
    return () => {
      window.removeEventListener("scroll", onReflow, true);
      window.removeEventListener("resize", onReflow);
    };
  }, [open, measure]);

  // Dismiss on an outside press, the way a native picker does.
  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (panelRef.current?.contains(target)) return;
      if (triggerRef.current?.contains(target)) return;

      setOpen(false);
      setFocusDay(null);
      onBlur?.();
    }

    document.addEventListener("pointerdown", onPointerDown, true);
    return () => document.removeEventListener("pointerdown", onPointerDown, true);
  }, [open, onBlur]);

  // Roving focus: the one day carrying tabIndex 0 is the one to focus.
  useEffect(() => {
    if (!open || !focusDay) return;
    const cell = gridRef.current?.querySelector<HTMLElement>(`[data-day="${focusDay}"]`);
    cell?.focus({ preventScroll: true });
  }, [open, focusDay, month]);

  function onGridKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        return moveFocus(-1);
      case "ArrowRight":
        event.preventDefault();
        return moveFocus(1);
      case "ArrowUp":
        event.preventDefault();
        return moveFocus(-7);
      case "ArrowDown":
        event.preventDefault();
        return moveFocus(7);
      case "Home":
        event.preventDefault();
        return moveFocus(-((focusDay ? new Date(`${focusDay}T00:00:00Z`).getUTCDay() : 0)));
      case "End":
        event.preventDefault();
        return moveFocus(6 - (focusDay ? new Date(`${focusDay}T00:00:00Z`).getUTCDay() : 0));
      case "PageUp":
        event.preventDefault();
        return stepMonth(-1);
      case "PageDown":
        event.preventDefault();
        return stepMonth(1);
      case "Escape":
        event.preventDefault();
        return closePanel();
      case "Enter":
      case " ":
        event.preventDefault();
        if (focusDay && canSelect(focusDay)) commit(focusDay);
        return;
      default:
        return;
    }
  }

  const triggerText = selected
    ? selected.label
    : otherOption && value === otherOption
      ? otherOption
      : open_ === null && value
        ? value
        : null;

  const shownMonth = isoParts(month).month;
  /*
    Six weeks cover any month, but most need five and one needs four rows of
    its own: a week with no day of this month in it is dropped rather than
    drawn as a blank row under the grid.
  */
  const weeks = Array.from({ length: 6 }, (_, week) => monthGrid(month).slice(week * 7, week * 7 + 7))
    .filter((week) => week.some((day) => isoParts(day).month === shownMonth));
  const atFirst = isoMonthIndex(month) <= isoMonthIndex(firstMonth);
  const atLast = isoMonthIndex(month) >= isoMonthIndex(lastMonth);

  return (
    <div className={clsx("relative", className)}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-describedby={describedBy}
        onClick={() => (open ? closePanel() : openPanel())}
        onKeyDown={(event) => {
          if (!open && ["Enter", " ", "ArrowDown"].includes(event.key)) {
            event.preventDefault();
            openPanel();
          }
        }}
        onBlur={() => {
          // While open, focus loss means it landed in the panel.
          if (!open) onBlur?.();
        }}
        className={clsx(
          "flex h-[50px] w-full items-center gap-2 rounded-btn border-[1.5px] bg-white px-3.5 text-left text-[15px] text-body outline-none transition-[border-color,box-shadow] max-b640:h-[46px] max-b640:text-[16px]",
          open && "shadow-ring",
          invalid ? "border-danger" : open ? "border-primary" : "border-field",
        )}
      >
        <span className={clsx("min-w-0 flex-1 truncate", triggerText ? undefined : "text-muted")}>
          {triggerText ?? placeholder}
        </span>
        <Icon name="calendar" size={16} strokeWidth={2} className="shrink-0 text-primary" />
      </button>

      {open && position && container
        ? createPortal(
            <div
              ref={panelRef}
              role="dialog"
              aria-label={open_ ? "Choose a departure" : "Choose a date"}
              style={{ left: position.left, top: position.top, bottom: position.bottom, width: PANEL_WIDTH }}
              className="fixed z-[200] rounded-card border border-line bg-white p-3 shadow-hover"
            >
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={atFirst}
                  onClick={() => stepMonth(-1)}
                  aria-label="Previous month"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] text-primary transition-colors hover:bg-light disabled:cursor-not-allowed disabled:text-muted/50 disabled:hover:bg-transparent"
                >
                  <Icon name="left" size={17} strokeWidth={2.2} />
                </button>
                <p aria-live="polite" className="font-display text-[14.5px] font-extrabold text-deep">
                  {monthTitle(month)}
                </p>
                <button
                  type="button"
                  disabled={atLast}
                  onClick={() => stepMonth(1)}
                  aria-label="Next month"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] text-primary transition-colors hover:bg-light disabled:cursor-not-allowed disabled:text-muted/50 disabled:hover:bg-transparent"
                >
                  <Icon name="right" size={17} strokeWidth={2.2} />
                </button>
              </div>

              <div
                ref={gridRef}
                role="grid"
                aria-label={monthTitle(month)}
                onKeyDown={onGridKeyDown}
                className="mt-2"
              >
                <div role="row" className="grid grid-cols-7">
                  {WEEKDAY_SHORT.map((initial, index) => (
                    <abbr
                      key={WEEKDAY_LONG[index]}
                      role="columnheader"
                      title={WEEKDAY_LONG[index]}
                      aria-label={WEEKDAY_LONG[index]}
                      className="flex h-7 items-center justify-center text-[11px] font-extrabold uppercase tracking-[0.04em] text-muted no-underline"
                    >
                      {initial}
                    </abbr>
                  ))}
                </div>

                {weeks.map((week) => (
                  <div role="row" key={week[0]} className="grid grid-cols-7">
                    {week.map((day) => {
                      const outside = isoParts(day).month !== shownMonth;
                      const departure = byStart.get(day);
                      const selectable = !outside && canSelect(day);
                      const isSelected = day === selectedDay;
                      const inSpan =
                        selected !== null && day >= selected.start && day <= selected.end;

                      return (
                        <div role="gridcell" key={day} className="p-[2px]">
                          <button
                            type="button"
                            data-day={day}
                            tabIndex={day === focusDay ? 0 : -1}
                            disabled={!selectable}
                            aria-current={day === today ? "date" : undefined}
                            aria-label={
                              departure
                                ? `${dayMonthYear(day)} — departs${departure.hint ? `, ${departure.hint}` : ""}`
                                : dayMonthYear(day)
                            }
                            onClick={() => commit(day)}
                            className={clsx(
                              "relative flex h-9 w-full items-center justify-center rounded-[8px] text-[13.5px] tabular-nums outline-none transition-colors",
                              "focus-visible:ring-2 focus-visible:ring-primary/45",
                              outside && "invisible",
                              !selectable && !outside && "cursor-not-allowed text-muted/45",
                              selectable && !isSelected && "cursor-pointer font-bold text-primary hover:bg-tint",
                              selectable && !isSelected && !inSpan && departure && "bg-tint/60",
                              inSpan && !isSelected && "bg-tint",
                              isSelected && "bg-primary font-bold text-white hover:bg-primary",
                            )}
                          >
                            {isoParts(day).day}
                            {/* The dot marks a day a trip leaves on, so an
                                open departure is findable without reading
                                every cell's styling. */}
                            {departure && !isSelected ? (
                              <span
                                aria-hidden="true"
                                className="absolute bottom-[5px] left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-primary"
                              />
                            ) : null}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              <p className="mt-1.5 border-t border-line pt-2 text-[11.5px] leading-[1.5] text-muted">
                {open_
                  ? selected
                    ? `${selected.label}${selected.hint ? ` · ${selected.hint}` : ""}`
                    : "Dotted days are departures still open."
                  : "Pick the day you would like to start."}
              </p>

              <div className="mt-2 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onChange("");
                    closePanel();
                  }}
                  className="rounded-full border border-line px-2.5 py-1.5 text-[12px] font-bold text-muted transition-colors hover:border-primary hover:text-primary"
                >
                  Not decided yet
                </button>
                {otherOption ? (
                  <button
                    type="button"
                    onClick={() => {
                      onChange(otherOption);
                      closePanel();
                    }}
                    className={clsx(
                      "rounded-full border px-2.5 py-1.5 text-[12px] font-bold transition-colors",
                      value === otherOption
                        ? "border-primary bg-tint text-primary"
                        : "border-line text-muted hover:border-primary hover:text-primary",
                    )}
                  >
                    Other dates
                  </button>
                ) : null}
              </div>
            </div>,
            container,
          )
        : null}
    </div>
  );
}
