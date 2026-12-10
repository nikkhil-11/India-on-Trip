import { z } from "zod";
import { countryCodes } from "./enquirySchema";

/**
 * The general contact message.
 *
 * The trip enquiry form next to it asks which package you want and replies on
 * WhatsApp; this one is for everything that is not a trip — careers, feedback,
 * an invoice question, a press enquiry. So it asks for an email address, which
 * the enquiry form deliberately does not, makes the phone number optional, and
 * replaces the package select with a subject.
 *
 * Validated by react-hook-form in the browser and again inside `/api/contact`
 * on the server. Never trust the client copy alone.
 */

export const messageSubjects = [
  "General enquiry",
  "Booking information",
  "Custom trip planning",
  "Group or corporate booking",
  "Existing booking or support",
  "Cancellation or refund",
  "Careers",
  "Feedback or complaint",
  "Partnership or press",
  "Other",
] as const;

export type MessageSubject = (typeof messageSubjects)[number];

const countryCodeValues = countryCodes.map((item) => item.value) as [string, ...string[]];

/* Short for the same reason as the enquiry schema's: see the note there. */
export const messageSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Enter your full name.")
      .max(80, "Use 80 characters or fewer."),

    /**
     * `z.email()` is stricter than the browser's own `type="email"` check and
     * is the only validation that matters, since the form is submitted with
     * `noValidate`. The lowercase normalisation means two messages from the
     * same person do not look like two different senders in the inbox.
     */
    email: z
      .string()
      .trim()
      .min(1, "Enter your email address.")
      .max(160, "Use 160 characters or fewer.")
      .pipe(z.email("Enter a valid email address."))
      .transform((value) => value.toLowerCase()),

    countryCode: z.enum(countryCodeValues, { message: "Select a country code." }),

    /**
     * Optional, unlike the trip enquiry form: someone writing about a job or a
     * piece of feedback has no reason to hand over a phone number. An empty
     * string passes; anything else has to be a plausible number, and `+91`
     * gets the Indian mobile rule the enquiry form uses.
     */
    mobile: z
      .string()
      .trim()
      .max(20, "Use 20 characters or fewer.")
      .optional()
      .default(""),

    subject: z.enum(messageSubjects, { message: "Choose a subject." }),

    message: z
      .string()
      .trim()
      .min(10, "Write at least 10 characters.")
      .max(2000, "Use 2000 characters or fewer."),

    consent: z.literal(true, {
      message: "Please tick this to continue.",
    }),

    sourcePage: z.string().trim().max(200).optional().default(""),

    /** Honeypot — real people leave this untouched. */
    company: z.string().max(0).optional().default(""),
  })
  .superRefine((value, ctx) => {
    const digits = (value.mobile ?? "").replace(/\D/g, "");

    // Left blank on purpose: nothing to validate.
    if (digits.length === 0) return;

    if (value.countryCode === "+91") {
      if (!/^[6-9]\d{9}$/.test(digits)) {
        ctx.addIssue({
          code: "custom",
          path: ["mobile"],
          message: "Enter a valid 10-digit number.",
        });
      }
      return;
    }

    if (digits.length < 6 || digits.length > 14) {
      ctx.addIssue({
        code: "custom",
        path: ["mobile"],
        message: "Enter 6 to 14 digits.",
      });
    }
  });

export type MessageValues = z.input<typeof messageSchema>;
export type MessageParsed = z.output<typeof messageSchema>;

export const messageDefaults: MessageValues = {
  fullName: "",
  email: "",
  countryCode: "+91",
  mobile: "",
  subject: "" as unknown as MessageSubject,
  message: "",
  consent: false as unknown as true,
  sourcePage: "",
  company: "",
};
