/**
 * Which deployment this build is, for the handful of things that must point
 * somewhere different on a preview link than on the live site.
 *
 * One source of truth, shared by the WhatsApp CTA number (`@/lib/whatsapp`)
 * and the Web3Forms enquiry relay (`@/lib/web3forms`), so the two can never
 * disagree about whether a build is live.
 */

/**
 * True on a Vercel preview deployment and on local `next dev`.
 *
 * `NEXT_PUBLIC_VERCEL_ENV` is a Vercel system variable ("production",
 * "preview" or "development"); it is read literally rather than through a
 * computed key because `NEXT_PUBLIC_*` is only inlined for literal lookups.
 * Vercel only injects it when "Enable access to System Environment Variables"
 * is ticked in the project settings — without that, a preview build looks
 * exactly like production here.
 *
 * The test is deliberately positive — anything unrecognised, including a build
 * run outside Vercel with the system variables switched off, is treated as
 * production, so a misconfigured live deploy can never quietly route real
 * enquiries to a personal handset or inbox.
 */
export const isTestDeploy =
  process.env.NEXT_PUBLIC_VERCEL_ENV === "preview" ||
  process.env.NEXT_PUBLIC_VERCEL_ENV === "development" ||
  (!process.env.NEXT_PUBLIC_VERCEL_ENV && process.env.NODE_ENV === "development");
