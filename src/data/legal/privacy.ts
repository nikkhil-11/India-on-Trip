import { ADDRESS, EMAIL_LABEL, PHONE_LABEL, businessHours, site } from "@/data/site";
import type { LegalDocument } from "@/types/legal";

/**
 * Privacy Policy.
 *
 * Written against what this site actually does, not against a template. The
 * claims here were each checked in the code:
 *
 * - The fields listed under "What we collect" are exactly the fields in
 *   `components/forms/enquirySchema.ts` and `messageSchema.ts`.
 * - The processors named are the ones `lib/notify/*` and `lib/web3forms.ts`
 *   actually post to.
 * - The cookie section says we set none, because nothing in `src/` touches
 *   `document.cookie`, `localStorage` or `sessionStorage`, and no analytics
 *   script is loaded — `lib/track.ts` only pushes to an in-memory array.
 *
 * What is *not* established — the registered entity, the grievance officer,
 * retention periods and the chosen jurisdiction — stays a bracketed
 * placeholder, because a privacy policy is a document a traveller can hold us
 * to and a plausible invention is worse here than a visible gap.
 */
export const privacyPolicy: LegalDocument = {
  href: "/privacy-policy",
  title: "Privacy Policy",
  eyebrow: "Your details, and what we do with them",
  lede:
    "We collect the little we need to answer a trip enquiry, and nothing else. This page says exactly what that is, who else sees it, and how to have it removed.",
  metaTitle: "Privacy Policy",
  metaDescription:
    "How IndiaOnTrip collects, uses and protects the details you share in a trip enquiry — what we store, who processes it, and how to have your data removed.",
  updated: "[Effective date — confirm]",
  intro: [
    `This policy explains how ${site.name} ("we", "us") handles the personal information you give us through this website, on WhatsApp, or over the phone. It applies to ${site.url} and to the enquiry and contact forms on it.`,
    "It is written to be read rather than skimmed past, so each section says what we actually do instead of reserving every right a travel company could theoretically want.",
  ],
  sections: [
    {
      id: "introduction",
      title: "Introduction and scope",
      blocks: [
        {
          kind: "text",
          text: `${site.name} is a travel business operating from ${ADDRESS}. We sell group trips, self-drive expeditions and private journeys within India. This website is an enquiry channel: it takes no payment, holds no traveller account and asks for no identity document.`,
        },
        {
          kind: "note",
          tone: "confirm",
          text:
            "To confirm before launch: the registered legal entity behind IndiaOnTrip, and whether this policy should be issued in that entity's name rather than the brand name.",
        },
        {
          kind: "text",
          text:
            "We handle personal information in line with the Information Technology Act, 2000 and its rules, and with the Digital Personal Data Protection Act, 2023 as it comes into force. Where those two differ, we follow whichever gives you the stronger protection.",
        },
      ],
    },
    {
      id: "information-we-collect",
      title: "Information we collect",
      blocks: [
        {
          kind: "text",
          text:
            "Only what a form asks for, and only when you choose to send it. There is no hidden field, no tracking pixel and no third-party script collecting anything in the background.",
        },
        {
          kind: "list",
          intro: "From the trip enquiry form:",
          items: [
            "Your name.",
            "Your mobile number, with the country code you select.",
            "The trip or package you are asking about.",
            "Optionally: a preferred departure or set of dates, how many of you are travelling, your room-sharing preference, and anything you type into the requirements box.",
            "Which page on this site you sent the enquiry from.",
          ],
        },
        {
          kind: "list",
          intro: "From the general message form on the contact page:",
          items: [
            "Your name and email address.",
            "The subject you select.",
            "Your message.",
            "Optionally, your phone number.",
          ],
        },
        {
          kind: "list",
          intro: "Generated automatically when an enquiry is submitted:",
          items: [
            "A reference id for the enquiry, and the time it was received.",
            "Your IP address, held briefly in memory to rate-limit repeated submissions from one connection. It is not written to a database and is not part of the enquiry we receive.",
          ],
        },
        {
          kind: "note",
          tone: "info",
          text:
            "We never ask for a payment card, bank detail, Aadhaar, PAN, passport number or password through this website. If a page claiming to be ours asks you for any of those, it is not us — tell us at the address below.",
        },
      ],
    },
    {
      id: "personal-information",
      title: "What counts as personal information here",
      blocks: [
        {
          kind: "pairs",
          intro:
            "Three of the fields above identify you directly; the rest only describe a trip. We treat the first three as personal information and the others as ordinary booking detail.",
          items: [
            {
              label: "Identifying",
              text: "Your name, mobile number and email address — the three things we use to get back to you.",
            },
            {
              label: "Trip detail",
              text: "Package, dates, group size, occupancy and your requirements note. Not personal information on its own, but we keep it with your enquiry, so it is covered by this policy too.",
            },
            {
              label: "Sensitive categories",
              text: "We do not ask for health, financial, biometric or identity-document data on this website. If a trip needs a medical declaration or a permit ID, that is collected separately, after you have decided to book, and only for that purpose.",
            },
          ],
        },
      ],
    },
    {
      id: "how-we-use-information",
      title: "How we use your information",
      blocks: [
        {
          kind: "list",
          intro: "For these purposes only:",
          items: [
            "To answer your enquiry — by phone, WhatsApp or email, using the number or address you gave us.",
            "To put together the itinerary, availability and cost you asked about.",
            "To arrange the trip if you go ahead: stays, transport and permits.",
            "To reach you about a trip you have booked, including a change of plan, road conditions or a cancellation.",
            "To keep a record of the enquiry, so a conversation picked up weeks later starts from what you already told us.",
          ],
        },
        {
          kind: "list",
          tone: "cross",
          intro: "And not for these:",
          items: [
            "We do not sell, rent or trade your details to anyone.",
            "We do not add you to a marketing list because you sent an enquiry. Promotional messages go only to people who have asked for them, and every one of them can be stopped with a single reply.",
            "We do not build an advertising profile from your visit, or share your details with an ad network.",
          ],
        },
      ],
    },
    {
      id: "data-storage-and-protection",
      title: "Where it is stored, and how it is protected",
      blocks: [
        {
          kind: "list",
          items: [
            "The site is served over HTTPS, so everything you type into a form is encrypted in transit.",
            "An enquiry is delivered to our own team inbox and WhatsApp. It is not published, indexed or exposed on any page of this site.",
            "Access to the enquiry inbox is limited to the people who answer enquiries.",
            "Repeated submissions from one connection are rate-limited, which is the only use we make of an IP address.",
          ],
        },
        {
          kind: "note",
          tone: "confirm",
          text:
            "To confirm before launch: where enquiry records are kept once they leave the inbox (a CRM, a spreadsheet, or nowhere), and who in the business has access to them.",
        },
        {
          kind: "text",
          text:
            "No system is perfectly secure, and we will not pretend otherwise. What we can say is that this site asks for the minimum, holds no payment data at all, and has nothing worth stealing beyond a name and a phone number.",
        },
      ],
    },
    {
      id: "cookies-and-tracking",
      title: "Cookies and tracking technologies",
      blocks: [
        {
          kind: "text",
          text:
            "This website sets no cookies of its own. It stores nothing in your browser between visits, runs no analytics or advertising script, and has no consent banner because there is nothing to consent to.",
        },
        {
          kind: "list",
          intro: "Two things worth naming anyway:",
          items: [
            "Our hosting provider may set a strictly functional cookie or keep a short-lived server log (IP address, page requested, time) for security and to keep the site running. That is infrastructure, not tracking, and we cannot read a visitor's identity from it.",
            "Fonts are served from this domain. They are downloaded when the site is built, not fetched from a font provider while you browse, so your visit is not reported to one.",
          ],
        },
        {
          kind: "note",
          tone: "info",
          text:
            "If analytics are added later, this section will be updated before they go live, and anything that needs your consent will ask for it.",
        },
      ],
    },
    {
      id: "third-party-services",
      title: "Third-party services we use",
      blocks: [
        {
          kind: "pairs",
          intro:
            "Four services touch an enquiry on its way to us. Each is named here with what it sees, so the list is checkable rather than a blanket \"trusted partners\" clause.",
          items: [
            {
              label: "Hosting",
              text: "Serves this website and runs the enquiry endpoint. Sees the request, including your IP address, as any web host must.",
            },
            {
              label: "Form-to-email relay",
              text: "Turns a submitted enquiry into the email our team reads. Sees the contents of that enquiry.",
            },
            {
              label: "Transactional email",
              text: "An alternative route for the same notification. Sees the contents of the enquiry when it is the channel in use.",
            },
            {
              label: "WhatsApp",
              text: "If you continue a conversation on WhatsApp, or we alert our own team there, the message passes through WhatsApp and is subject to its privacy terms as well as ours.",
            },
          ],
        },
        {
          kind: "text",
          text:
            "These are processors: they handle the enquiry on our instruction and have no right to use it for their own purposes. Some are based outside India, so an enquiry may be processed abroad before it reaches us.",
        },
        {
          kind: "note",
          tone: "confirm",
          text:
            "To confirm before launch: whether to name each provider explicitly here. Naming them is the clearer disclosure; it also means updating this page whenever one is switched.",
        },
      ],
    },
    {
      id: "information-sharing",
      title: "When we share your information",
      blocks: [
        {
          kind: "list",
          intro: "Only in these situations:",
          items: [
            "With the suppliers needed to run a trip you have booked — the hotel or homestay, the transport operator, and the authority issuing an Inner Line Permit. They get only what that booking requires, typically a name and the dates.",
            "With the processors listed above, so the enquiry reaches us at all.",
            "Where a law, a regulator, or a court order requires it; or where it is genuinely needed to investigate fraud, protect someone's safety, or defend a legal claim.",
          ],
        },
        {
          kind: "text",
          text:
            "We share nothing with anyone else, for any price. If the business is ever sold or restructured, enquiry records may transfer with it, and this policy would continue to apply to them.",
        },
      ],
    },
    {
      id: "your-rights",
      title: "Your rights over your information",
      blocks: [
        {
          kind: "list",
          intro: "Write to us at the address below and you can:",
          items: [
            "Ask what we hold about you, and get a copy of it.",
            "Have a mistake corrected.",
            "Have your enquiry deleted, unless we need to keep it for an active booking or because a law requires us to.",
            "Withdraw your consent to be contacted, at any time. The quickest way is to reply \"STOP\" to any message from us.",
            "Ask us to stop sending you promotional messages while keeping the thread about a trip you have booked.",
          ],
        },
        {
          kind: "text",
          text:
            "We will acknowledge a request and tell you what we have done about it. You do not need a reason, and asking costs nothing.",
        },
        {
          kind: "note",
          tone: "confirm",
          text:
            "To confirm before launch: the response time we commit to for a data request, and the named grievance officer the IT Rules require.",
        },
      ],
    },
    {
      id: "data-retention",
      title: "How long we keep it",
      blocks: [
        {
          kind: "list",
          items: [
            "An enquiry that does not turn into a booking: kept while there is a realistic chance of helping you with it, then deleted. [Retention period — confirm]",
            "A booked trip: kept as long as the booking and any accounting or tax obligation requires. [Retention period — confirm]",
            "A request to be deleted: acted on when it arrives, except for anything a law obliges us to retain.",
          ],
        },
        {
          kind: "note",
          tone: "confirm",
          text:
            "The two retention periods above are the only numbers this policy needs and neither is settled yet. They are left bracketed rather than filled with a plausible figure.",
        },
      ],
    },
    {
      id: "policy-updates",
      title: "Changes to this policy",
      blocks: [
        {
          kind: "text",
          text:
            "We may revise this page as the business changes — a new processor, a different retention period, analytics being switched on. The current version always sits at this address, with the date it took effect at the top.",
        },
        {
          kind: "text",
          text:
            "If a change materially affects how we use information we already hold about you, we will tell you directly rather than relying on you to re-read the page.",
        },
      ],
    },
    {
      id: "contact-us",
      title: "Contact and grievances",
      blocks: [
        {
          kind: "pairs",
          intro: "For anything on this page — a question, a correction, or a request to be deleted:",
          items: [
            { label: "Email", text: EMAIL_LABEL },
            { label: "Phone", text: PHONE_LABEL },
            { label: "Post", text: ADDRESS },
            { label: "Hours", text: `${businessHours.short} (email any time)` },
          ],
        },
        {
          kind: "note",
          tone: "confirm",
          text:
            "To confirm before launch: the name and designation of the grievance officer, and whether a separate address should be published for privacy requests.",
        },
      ],
    },
  ],
  closing: {
    title: "Questions about your privacy?",
    text:
      "If anything here is unclear, or you want to know what we hold about you, ask. We would rather answer a question than have you guess.",
  },
};
