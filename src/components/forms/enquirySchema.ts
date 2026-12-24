import { z } from "zod";

/**
 * One schema, used by react-hook-form on the client and again inside
 * /api/leads on the server. Never trust the client copy alone.
 */

/**
 * `short` is what the closed field shows and `label` what the open list
 * shows. The dial code alone keeps the country field narrow enough that the
 * mobile number beside it is never clipped on a phone, and the open list —
 * which has its own minimum width — can afford to spell the country out.
 */
export const countryCodes = [
  { value: "+91", label: "India +91", short: "+91" },
  { value: "+971", label: "UAE +971", short: "+971" },
  { value: "+1", label: "USA +1", short: "+1" },
  { value: "+44", label: "UK +44", short: "+44" },
  { value: "+65", label: "Singapore +65", short: "+65" },
  { value: "+61", label: "Australia +61", short: "+61" },
  { value: "+977", label: "Nepal +977", short: "+977" },
] as const;

export const travellerCounts = ["1", "2", "3", "4", "5", "6–10", "11–20", "20+"] as const;

export const occupancyOptions = ["Triple Sharing", "Double Sharing"] as const;

/** Grouped <optgroup> options for the "Interested Trip / Package" select. */
export const packageOptionGroups: { label: string; options: string[] }[] = [
  {
    label: "Spiti Valley",
    options: [
      "Spiti Valley Winter Group Trip",
      "Spiti Valley 4x4 Winter Self-Drive Expedition",
      "Spiti Valley Winter Private Customized Trip",
      "Spiti Valley Summer Group Trip",
      "Spiti Valley 4x4 Summer Self-Drive Expedition",
      "Spiti Valley Summer Private Customized Trip",
    ],
  },
  {
    label: "Himachal",
    options: [
      "Shimla – Manali Honeymoon Package (5N / 6D)",
      "Shimla – Manali",
      "Grand Himachal",
      "Himachal Private Customized Trip",
    ],
  },
  {
    label: "Weekend Group Trips (2N/3D)",
    options: [
      "Manali – Sissu – Kasol (2N / 3D)",
      "McLeodganj – Triund (2N / 3D)",
      "Jibhi – Jalori Tirthan (2N / 3D)",
      "Kasol – Kheerganga (2N / 3D)",
      "Chopta – Tungnath (2N / 3D)",
      "Solan – Churdhar (2N / 3D)",
    ],
  },
  {
    label: "Weekend Group Trips (3N/4D)",
    options: [
      "Shimla – Kalpa – Chitkul (3N / 4D)",
      "Manali – Solang – Kasol (3N / 4D)",
      "Jibhi – Tirthan – Kasol (3N / 4D)",
      "McLeodganj – Triund – Bir (3N / 4D)",
    ],
  },
  {
    label: "Kerala",
    options: ["Explore Kerala with Houseboat (4N / 5D)", "Kerala Tour"],
  },
  {
    label: "Domestic Trips",
    options: ["Ladakh Tour", "Rajasthan Tour", "Kashmir Tour"],
  },
  {
    label: "Other",
    options: ["Customized Trip — help me choose"],
  },
];

export const CUSTOM_TRIP_OPTION = "Customized Trip — help me choose";

/** Flat list of every selectable package, used to validate an incoming value. */
export const allPackageOptions = packageOptionGroups.flatMap((group) => group.options);

const countryCodeValues = countryCodes.map((item) => item.value) as [string, ...string[]];

/*
  Every message below is kept short on purpose. A field error is rendered
  beside its icon under a form column that is only ~230px wide at the two-up
  breakpoint, and anything much over thirty characters wraps onto a second
  line there — which shifts the fields under it and reads as clutter. Detail
  that does not fit belongs in the field's label, placeholder or hint, not in
  the error.
*/
export const enquirySchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Enter your full name.")
      .max(80, "Use 80 characters or fewer."),

    countryCode: z.enum(countryCodeValues, { message: "Select a country code." }),

    /**
     * Field-level length check so the error still shows when another field is
     * also invalid — zod skips `superRefine` unless the whole object parses.
     * The country-specific rule below then narrows it further.
     */
    mobile: z
      .string()
      .trim()
      .min(1, "Enter your mobile number.")
      .refine((value) => {
        const digits = value.replace(/\D/g, "");
        return digits.length >= 6 && digits.length <= 14;
      }, "Enter 6 to 14 digits."),

    packageName: z.string().trim().min(1, "Choose a trip."),

    departureBatch: z.string().trim().max(120).optional().default(""),

    travellerCount: z.string().trim().max(20).optional().default(""),

    occupancy: z.string().trim().max(40).optional().default(""),

    requirements: z.string().trim().max(1200, "Use 1200 characters or fewer.").optional().default(""),

    consent: z.literal(true, {
      message: "Please tick this to continue.",
    }),

    destination: z.string().trim().max(80).optional().default(""),

    sourcePage: z.string().trim().max(200).optional().default(""),

    /** Honeypot — real people leave this untouched. */
    company: z.string().max(0).optional().default(""),
  })
  .superRefine((value, ctx) => {
    const digits = value.mobile.replace(/\D/g, "");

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

export type EnquiryValues = z.input<typeof enquirySchema>;
export type EnquiryParsed = z.output<typeof enquirySchema>;

export const enquiryDefaults: EnquiryValues = {
  fullName: "",
  countryCode: "+91",
  mobile: "",
  packageName: "",
  departureBatch: "",
  travellerCount: "",
  occupancy: "",
  requirements: "",
  consent: false as unknown as true,
  destination: "",
  sourcePage: "",
  company: "",
};
