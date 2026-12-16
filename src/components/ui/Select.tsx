"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import Icon from "./Icon";
import { fixedBox, portalHost } from "@/lib/popover";

/**
 * Brand dropdown.
 *
 * A native <select> can be styled shut but never open — the option list is
 * drawn by the operating system, so it arrives in platform grey however the
 * closed field is themed. Every dropdown on the site therefore uses this ARIA
 * combobox instead, which paints the open list in the brand palette: Deep Blue
 * text, tint highlight, Primary check, 14px radius, card shadow.
 *
 * Keyboard and screen-reader behaviour follows the APG combobox-with-listbox
 * pattern. Focus stays on the trigger and the active row is pointed at with
 * `aria-activedescendant`, so there is no focus to shuttle in and out of the
 * popup. Keys: Enter / Space / Up / Down to open, Up / Down / Home / End to
 * move, printable characters to jump, Enter to pick, Escape to dismiss.
 *
 * The popup is portalled and positioned `fixed`, which keeps it clear of the
 * `overflow` on the enquiry dialog and of the sticky header's stacking
 * context. Inside a modal it is portalled into the <dialog> itself, because
 * anything in document.body would sit under the top layer.
 */

export type SelectOption = {
  value: string;
  label: string;
  /** Shown on the closed field in place of `label`, for narrow fields. */
  short?: string;
  /** Muted trailing text, e.g. a departure's status. */
  hint?: string;
  disabled?: boolean;
};

export type SelectGroup = {
  label: string;
  options: SelectOption[];
};

/** A group is any item carrying `options`; everything else is a single row. */
export type SelectItem = SelectOption | SelectGroup;

export type SelectTone =
  /** White field on a white card — the default across the enquiry forms. */
  | "light"
  /** White field on the Deep Blue booking panel: yellow focus, bolder text. */
  | "deep";

export type SelectProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectItem[];
  /** Shown when `value` is empty, and offered as the first row to clear it. */
  placeholder?: string;
  /** Drops that first row when the field should always hold a value. */
  hidePlaceholderOption?: boolean;
  /** Mirrored into a hidden input so raw form data still carries the value. */
  name?: string;
  disabled?: boolean;
  invalid?: boolean;
  tone?: SelectTone;
  /**
   * Tightens the padding, gap and chevron so a field only as wide as a dial
   * code still shows its value in full. The popup is unaffected.
   */
  compact?: boolean;
  className?: string;
  /** Fires when focus leaves the field for good — drives validation on touch. */
  onBlur?: () => void;
  "aria-label"?: string;
  "aria-describedby"?: string;
};

const MAX_PANEL_HEIGHT = 300;
const MIN_PANEL_WIDTH = 176;
const PANEL_GAP = 8;
/** Type-ahead keystrokes more than this far apart start a fresh query. */
const TYPE_AHEAD_RESET = 700;

function isGroup(item: SelectItem): item is SelectGroup {
  return (item as SelectGroup).options !== undefined;
}

type Row = SelectOption & { placeholder?: true };

/** A group heading, or a row addressed by its index in the flat `rows` list. */
type Entry = { kind: "group"; label: string; first: boolean } | { kind: "row"; index: number };

type PanelPosition = {
  left: number;
  width: number;
  top?: number;
  bottom?: number;
  maxHeight: number;
};

/**
 * Flattens the item tree once into the keyboard-navigable row list and the
 * render order that goes with it, so group headings never have to be inferred
 * while rendering.
 */
function build(
  options: SelectItem[],
  placeholder: string,
  hidePlaceholderOption: boolean,
): { rows: Row[]; entries: Entry[] } {
  const rows: Row[] = [];
  const entries: Entry[] = [];

  function pushRow(option: SelectOption | Row) {
    entries.push({ kind: "row", index: rows.length });
    rows.push(option);
  }

  if (!hidePlaceholderOption) pushRow({ value: "", label: placeholder, placeholder: true });

  let seenGroup = false;
  for (const item of options) {
    if (isGroup(item)) {
      if (item.options.length === 0) continue;
      entries.push({ kind: "group", label: item.label, first: !seenGroup });
      seenGroup = true;
      for (const option of item.options) pushRow(option);
    } else {
      pushRow(item);
    }
  }

  return { rows, entries };
}

export default function Select({
  id,
  value,
  onChange,
  options,
  placeholder = "Select",
  hidePlaceholderOption = false,
  name,
  disabled = false,
  invalid = false,
  tone = "light",
  compact = false,
  className,
  onBlur,
  "aria-label": ariaLabel,
  "aria-describedby": describedBy,
}: SelectProps) {
  const listId = `${id}-listbox`;
  const optionId = (index: number) => `${id}-option-${index}`;

  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  /** Keystrokes collected for type-ahead, with the time of the last one. */
  const typedRef = useRef({ query: "", at: 0 });

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [position, setPosition] = useState<PanelPosition | null>(null);
  const [container, setContainer] = useState<HTMLElement | null>(null);

  const { rows, entries } = build(options, placeholder, hidePlaceholderOption);
  const selected = rows.find((row) => !row.placeholder && row.value === value) ?? null;

  const measure = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const below = window.innerHeight - rect.bottom - PANEL_GAP;
    const above = rect.top - PANEL_GAP;
    /** Flip upwards only when the list genuinely fits better up there. */
    const flip = below < Math.min(MAX_PANEL_HEIGHT, 220) && above > below;
    const room = Math.max((flip ? above : below) - 8, 140);
    /**
     * The panel tracks the field's width, but narrow fields such as the
     * country code would cut their own labels off, so it is floored and then
     * pulled back inside the viewport when that would overflow the right edge.
     */
    const width = Math.max(rect.width, MIN_PANEL_WIDTH);
    const left = Math.min(rect.left, Math.max(8, window.innerWidth - width - 8));
    /* Everything above is in viewport coordinates; these are the ones the
       panel's own `fixed` offsets are read against, which is not the same
       thing inside the enquiry dialog. */
    const box = fixedBox(portalHost(trigger));

    setPosition({
      left: left - box.left,
      width,
      top: flip ? undefined : rect.bottom + PANEL_GAP - box.top,
      bottom: flip ? box.bottom - (rect.top - PANEL_GAP) : undefined,
      maxHeight: Math.min(MAX_PANEL_HEIGHT, room),
    });
  }, []);

  function openPanel() {
    if (disabled) return;

    const firstEnabled = rows.findIndex((row) => !row.disabled);
    const atSelected = rows.findIndex((row) => !row.placeholder && row.value === value);
    setActive(atSelected === -1 ? firstEnabled : atSelected);
    measure();
    setContainer(portalHost(triggerRef.current));
    setOpen(true);
  }

  function closePanel({ refocus = true }: { refocus?: boolean } = {}) {
    setOpen(false);
    setActive(null);
    if (refocus) triggerRef.current?.focus();
  }

  function commit(index: number) {
    const row = rows[index];
    if (row.disabled) return;
    onChange(row.value);
    closePanel();
  }

  /** Steps to the next selectable row, skipping disabled ones, and wraps. */
  function move(from: number | null, step: number) {
    if (rows.length === 0) return;

    let index = from ?? (step > 0 ? -1 : 0);
    for (let i = 0; i < rows.length; i += 1) {
      index = (index + step + rows.length) % rows.length;
      if (!rows[index].disabled) {
        setActive(index);
        return;
      }
    }
  }

  // Reposition rather than close: the trip sidebar, the sticky header and the
  // enquiry dialog can all scroll under an open dropdown.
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

  // Dismiss on an outside press. `pointerdown` so the list closes on the way
  // down, the way a native select does.
  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (panelRef.current?.contains(target)) return;
      if (triggerRef.current?.contains(target)) return;

      setOpen(false);
      setActive(null);
      onBlur?.();
    }

    document.addEventListener("pointerdown", onPointerDown, true);
    return () => document.removeEventListener("pointerdown", onPointerDown, true);
  }, [open, onBlur]);

  // Keep the active row in view as the arrows walk past the panel edge.
  useEffect(() => {
    if (!open || active === null) return;
    panelRef.current
      ?.querySelector(`[data-row="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return;

    if (!open) {
      if (["Enter", " ", "ArrowDown", "ArrowUp"].includes(event.key)) {
        event.preventDefault();
        openPanel();
      }
      return;
    }

    switch (event.key) {
      case "Escape":
        event.preventDefault();
        closePanel();
        return;
      case "Tab":
        // Let focus move on, but take the list with it.
        setOpen(false);
        setActive(null);
        onBlur?.();
        return;
      case "Enter":
      case " ":
        event.preventDefault();
        if (active !== null) commit(active);
        return;
      case "ArrowDown":
        event.preventDefault();
        move(active, 1);
        return;
      case "ArrowUp":
        event.preventDefault();
        move(active, -1);
        return;
      case "Home":
        event.preventDefault();
        move(null, 1);
        return;
      case "End":
        event.preventDefault();
        move(null, -1);
        return;
      default:
        break;
    }

    // Type-ahead: "sum" lands on the Summer trips.
    if (event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
      /** The event's own timestamp, so the handler stays pure. */
      const now = event.timeStamp;
      const typed = typedRef.current;
      typed.query = (now - typed.at > TYPE_AHEAD_RESET ? "" : typed.query) + event.key.toLowerCase();
      typed.at = now;

      const match = rows.findIndex(
        (row) =>
          !row.disabled && !row.placeholder && row.label.toLowerCase().startsWith(typed.query),
      );
      if (match !== -1) {
        event.preventDefault();
        setActive(match);
      }
    }
  }

  const triggerTone =
    tone === "deep"
      ? clsx("font-semibold text-deep", open ? "border-yellow" : "border-white/25")
      : clsx(
          "text-body",
          open && "shadow-ring",
          // One border colour wins outright: two border utilities on the same
          // element would otherwise be settled by stylesheet order.
          invalid ? "border-danger" : open ? "border-primary" : "border-field",
        );

  return (
    <div className={clsx("relative", className)}>
      {/* Mirrors the chosen value for anything reading the raw form data. */}
      {name ? <input type="hidden" name={name} value={value} /> : null}

      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open && active !== null ? optionId(active) : undefined}
        aria-label={ariaLabel}
        aria-describedby={describedBy}
        aria-invalid={invalid ? true : undefined}
        disabled={disabled}
        onClick={() => (open ? closePanel() : openPanel())}
        onKeyDown={onKeyDown}
        onBlur={() => {
          // While open, focus loss means the pointer landed in the panel,
          // which the outside-press handler already covers.
          if (!open) onBlur?.();
        }}
        className={clsx(
          "flex h-[50px] w-full items-center rounded-btn border-[1.5px] bg-white text-left text-[15px] outline-none transition-[border-color,box-shadow] max-b640:h-[46px]",
          compact ? "gap-1 px-2.5" : "gap-2 px-3.5",
          // Matches the 16px the real inputs take on phones, so a select and
          // the field beside it do not read at two different sizes.
          "max-b640:text-[16px]",
          "disabled:cursor-not-allowed disabled:bg-light disabled:text-muted",
          triggerTone,
        )}
      >
        <span className={clsx("min-w-0 flex-1 truncate", selected ? undefined : "text-muted")}>
          {selected ? (selected.short ?? selected.label) : placeholder}
        </span>
        <Icon
          name="down"
          size={compact ? 14 : 16}
          strokeWidth={2}
          className={clsx(
            "shrink-0 text-primary transition-transform duration-200 ease-brand",
            open && "-rotate-180",
          )}
        />
      </button>

      {open && position && container
        ? createPortal(
            <div
              ref={panelRef}
              style={{
                left: position.left,
                width: position.width,
                top: position.top,
                bottom: position.bottom,
                maxHeight: position.maxHeight,
              }}
              className="fixed z-[200] overflow-y-auto overscroll-contain rounded-card border border-line bg-white p-1.5 shadow-hover"
            >
              <ul
                role="listbox"
                id={listId}
                aria-label={ariaLabel}
                // Falls back to the trigger, whose accessible name comes from
                // the field's own <label>.
                aria-labelledby={ariaLabel ? undefined : id}
                className="m-0 list-none p-0"
              >
                {entries.map((entry) => {
                  if (entry.kind === "group") {
                    return (
                      <li
                        key={`group-${entry.label}`}
                        role="presentation"
                        className={clsx(
                          "mx-1.5 mb-1 text-[11.5px] font-extrabold uppercase tracking-[0.08em] text-muted",
                          entry.first ? "mt-1" : "mt-2 border-t border-line pt-2.5",
                        )}
                      >
                        {entry.label}
                      </li>
                    );
                  }

                  const row = rows[entry.index];
                  const isSelected = row.value === value;
                  const isActive = entry.index === active;

                  return (
                    <li
                      key={`row-${entry.index}`}
                      id={optionId(entry.index)}
                      data-row={entry.index}
                      role="option"
                      aria-selected={isSelected}
                      aria-disabled={row.disabled ? true : undefined}
                      onClick={() => commit(entry.index)}
                      onPointerDown={(event) => {
                        // Keeps focus on the trigger, which is where
                        // `aria-activedescendant` points from. Only for mouse:
                        // on touch this would block scrolling the list.
                        if (event.pointerType === "mouse") event.preventDefault();
                      }}
                      onPointerEnter={() => {
                        if (!row.disabled) setActive(entry.index);
                      }}
                      className={clsx(
                        "flex min-h-11 items-center gap-2 rounded-[8px] px-2.5 py-2 text-[14.5px] leading-[1.4] transition-colors",
                        row.disabled
                          ? "cursor-not-allowed text-muted/60"
                          : "cursor-pointer text-body",
                        !row.disabled && row.placeholder && !isSelected && "text-muted",
                        !row.disabled && isSelected && "bg-tint font-bold text-primary",
                        !row.disabled && isActive && !isSelected && "bg-light text-primary",
                      )}
                    >
                      <span className="min-w-0 flex-1">
                        {row.label}
                        {row.hint ? (
                          <span className="ml-1.5 font-medium text-muted">· {row.hint}</span>
                        ) : null}
                      </span>
                      {isSelected ? (
                        <Icon
                          name="check"
                          size={16}
                          strokeWidth={2.4}
                          className="shrink-0 text-primary"
                        />
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </div>,
            container,
          )
        : null}
    </div>
  );
}
