/**
 * Plain-date helpers.
 *
 * A departure is a calendar day, not an instant: "28 Nov 2026" means that day
 * wherever the traveller is reading from. Putting those through `Date` and a
 * local timezone is how a date ends up a day out for someone, so every date
 * here is carried as an ISO `YYYY-MM-DD` string and the only arithmetic done
 * on it goes through `Date.UTC`, which has no offset to drift by.
 *
 * The site has no date library and does not need one for this.
 */

export const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export const MONTH_LONG = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

/** Sunday first, as an Indian wall calendar prints it. */
export const WEEKDAY_SHORT = ["S", "M", "T", "W", "T", "F", "S"] as const;
export const WEEKDAY_LONG = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

export function isoDate(year: number, month: number, day: number): string {
  return `${year}-${pad2(month + 1)}-${pad2(day)}`;
}

export function isoParts(iso: string): { year: number; month: number; day: number } {
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month: month - 1, day };
}

export function isoAddDays(iso: string, days: number): string {
  const { year, month, day } = isoParts(iso);
  const moved = new Date(Date.UTC(year, month, day + days));
  return isoDate(moved.getUTCFullYear(), moved.getUTCMonth(), moved.getUTCDate());
}

export function isoAddMonths(iso: string, months: number): string {
  const { year, month, day } = isoParts(iso);
  /* Clamped, so stepping a month from the 31st lands on the last day of the
     shorter month rather than skipping into the one after it. */
  const lastDay = new Date(Date.UTC(year, month + months + 1, 0)).getUTCDate();
  const moved = new Date(Date.UTC(year, month + months, Math.min(day, lastDay)));
  return isoDate(moved.getUTCFullYear(), moved.getUTCMonth(), moved.getUTCDate());
}

/** Months since year 0 — for comparing and clamping which month is on show. */
export function isoMonthIndex(iso: string): number {
  const { year, month } = isoParts(iso);
  return year * 12 + month;
}

export function isoWeekday(iso: string): number {
  const { year, month, day } = isoParts(iso);
  return new Date(Date.UTC(year, month, day)).getUTCDay();
}

/** Today where the reader is — the one place a local clock is the right one. */
export function isoToday(): string {
  const now = new Date();
  return isoDate(now.getFullYear(), now.getMonth(), now.getDate());
}

/** "2026-11-28" → "28 Nov 2026", the way the trip data writes a date. */
export function dayMonthYear(iso: string): string {
  const { year, month, day } = isoParts(iso);
  return `${pad2(day)} ${MONTH_SHORT[month]} ${year}`;
}

export function monthTitle(iso: string): string {
  const { year, month } = isoParts(iso);
  return `${MONTH_LONG[month]} ${year}`;
}

/**
 * "28 Nov 2026" → "2026-11-28". Null for anything that is not one real day,
 * which includes the `[DD] Nov 2026` placeholders the trip data carries while
 * a departure is still unconfirmed — the caller shows those as a list instead
 * of trying to put them on a calendar.
 */
export function isoFromDayMonthYear(value: string): string | null {
  const match = /^(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{4})$/.exec(value.trim());
  if (!match) return null;

  const day = Number(match[1]);
  const year = Number(match[3]);
  const month = MONTH_SHORT.findIndex(
    (name) => name.toLowerCase() === match[2].slice(0, 3).toLowerCase(),
  );
  if (month === -1) return null;

  // Rejects 31 Feb and friends: a real day survives the round trip.
  const date = new Date(Date.UTC(year, month, day));
  if (date.getUTCMonth() !== month || date.getUTCDate() !== day) return null;

  return isoDate(year, month, day);
}

/**
 * The 42 days a month grid shows — the month itself, padded out with the tail
 * of the one before and the head of the one after so every grid is six whole
 * weeks and the rows never jump as you page through.
 */
export function monthGrid(iso: string): string[] {
  const { year, month } = isoParts(iso);
  const first = isoDate(year, month, 1);
  const start = isoAddDays(first, -isoWeekday(first));

  return Array.from({ length: 42 }, (_, index) => isoAddDays(start, index));
}
