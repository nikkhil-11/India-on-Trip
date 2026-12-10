import { Suspense } from "react";
import type { Metadata } from "next";
import Icon, { type IconName } from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import BrandIcon from "@/components/ui/BrandIcon";
import EmailText from "@/components/ui/EmailText";
import PhotoSlot from "@/components/ui/PhotoSlot";
import SectionHeading from "@/components/ui/SectionHeading";
import PageBanner from "@/components/layout/PageBanner";
import ContactForms from "@/components/forms/ContactForms";
import { departuresByPackage } from "@/data/departures";
import FaqItem from "@/components/trip/FaqItem";
import { contactFaqs, contactPage, contactPromises } from "@/data/contact";
import {
  ADDRESS,
  ADDRESS_LABEL,
  EMAIL,
  EMAIL_LABEL,
  PHONE,
  PHONE_LABEL,
  businessHours,
  legalLinks,
  site,
  socialLinks,
} from "@/data/site";
import { whatsappEnabled, whatsappHrefOrFallback } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Us — Plan Your Trip",
  description:
    "Send an enquiry to the IndiaOnTrip team. Share your dates and group details and we will come back with options, costs and availability — or send us a general message.",
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
    title: `Contact Us | ${site.name}`,
    description: "Tell us your travel plan and our team will get in touch with the best options.",
  },
};

type DetailItem = {
  icon: IconName;
  label: string;
  value: React.ReactNode;
  href?: string;
  external?: boolean;
  note?: string;
};

/**
 * `maps.google.com/?q=` rather than an embedded map. An iframe would load a
 * third-party frame that sets its own cookies on every visit, which would make
 * the Privacy Policy's "this site sets no cookies" claim untrue — so the map is
 * a link the visitor chooses to follow instead.
 */
const DIRECTIONS_HREF = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

/**
 * The same ten questions, offered to search engines. Derived from
 * `contactFaqs` rather than written again, so the rich result can never quote
 * an answer the page no longer shows.
 */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: contactFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function ContactPage() {
  const waHref = whatsappHrefOrFallback();

  const detailItems: DetailItem[] = [
    {
      icon: "phone",
      label: "Call us",
      value: PHONE_LABEL,
      href: PHONE ? `tel:${PHONE.replace(/\s/g, "")}` : undefined,
    },
    {
      icon: "whatsapp",
      label: "WhatsApp",
      value: whatsappEnabled ? "Start a chat" : "Not configured yet",
      href: whatsappEnabled ? waHref : undefined,
      external: whatsappEnabled && waHref.startsWith("http"),
      note: "Usually the fastest way to reach the travel team.",
    },
    {
      icon: "mail",
      label: "Email us",
      value: <EmailText email={EMAIL_LABEL} />,
      href: EMAIL ? `mailto:${EMAIL}` : undefined,
      note: "Cancellation requests must come by email — see the refund policy.",
    },
    {
      icon: "pin",
      label: "Visit us",
      value: ADDRESS_LABEL,
      href: DIRECTIONS_HREF,
      external: true,
    },
    {
      icon: "clock",
      label: "Business hours",
      value: businessHours.value,
      note: businessHours.note,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <PageBanner
        current="Contact Us"
        eyebrow={contactPage.eyebrow}
        title={contactPage.title}
        lede={contactPage.lede}
      >
        <ul className="grid gap-x-8 gap-y-3 b760:grid-cols-3">
          {contactPromises.map((promise) => (
            <li key={promise.title} className="flex items-start gap-3">
              <span
                className="grid h-9 w-9 shrink-0 place-items-center rounded-btn border border-yellow/60 text-yellow"
                aria-hidden="true"
              >
                <Icon name={promise.icon} size={18} />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[14.5px] font-extrabold leading-[1.3] text-white">
                  {promise.title}
                </span>
                <span className="mt-1 block text-[13px] leading-[1.55] text-white/70">
                  {promise.text}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </PageBanner>

      {/* Contact details beside the forms. */}
      <section className="section-y">
        <div className="container-page grid gap-10 max-b640:gap-7 b1100:grid-cols-[minmax(0,1fr)_minmax(0,560px)] b1100:gap-12">
          <div className="min-w-0">
            <h2 className="t-h2">Reach the travel team</h2>
            <p className="mt-3 max-w-[560px] text-[16px] leading-[1.65] text-muted max-b640:text-[14.5px]">
              Share your dates, group size and the kind of trip you have in mind. We reply with a
              plan, what is included and what it costs — before anything is confirmed.
            </p>

            <ul className="mt-8 space-y-4 max-b640:mt-6 max-b640:space-y-3">
              {detailItems.map((item) => {
                const inner = (
                  <>
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-btn bg-tint text-primary"
                      aria-hidden="true"
                    >
                      <Icon name={item.icon} size={21} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[12px] font-bold uppercase tracking-[0.08em] text-muted">
                        {item.label}
                      </span>
                      <span className="mt-1 block break-words font-display text-[17px] font-extrabold leading-[1.35] text-deep max-b640:text-[16px]">
                        {item.value}
                      </span>
                      {item.note ? (
                        <span className="mt-1.5 block text-[13px] leading-[1.55] text-muted">
                          {item.note}
                        </span>
                      ) : null}
                    </span>
                  </>
                );

                const cardClass =
                  "flex items-start gap-4 rounded-card border border-line bg-white p-5 shadow-card max-b640:gap-3 max-b640:p-4";

                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        {...(item.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className={`${cardClass} card-lift transition-colors hover:border-primary/40`}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className={cardClass}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Where we are. A link out rather than an embedded map, for the
                reason given at DIRECTIONS_HREF above. */}
            <div className="mt-8 overflow-hidden rounded-panel border border-line bg-white shadow-card max-b640:mt-6">
              <div className="relative h-[290px] max-b640:h-[200px]">
                <PhotoSlot
                  src="/images/office/office-mohali.webp"
                  alt="The IndiaOnTrip office in SAS Nagar, Mohali — meeting table and branded banner"
                  sizes="(max-width: 1100px) 100vw, 620px"
                  hideLabel
                />
                <span className="scrim-tb absolute inset-0" aria-hidden="true" />
                <div className="absolute inset-x-5 bottom-5 max-b640:inset-x-4 max-b640:bottom-4">
                  <p className="font-display text-[17px] font-extrabold leading-[1.3] text-white">
                    Our office
                  </p>
                  <p className="mt-1 text-[13.5px] leading-[1.55] text-white/85">{ADDRESS}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 border-t border-line p-5 max-b640:p-4">
                <Button href={DIRECTIONS_HREF} variant="outline" size="sm" iconRight="arrow">
                  Get directions
                </Button>
                <p className="text-[13px] leading-[1.55] text-muted">
                  Please call before visiting — the team is often on the road with a group.
                </p>
              </div>
            </div>

            {/* Social profiles. */}
            <div className="mt-8 max-b640:mt-6">
              <h3 className="font-display text-[13px] font-extrabold uppercase tracking-[0.1em] text-muted">
                Follow us
              </h3>
              <ul className="mt-3.5 flex flex-wrap gap-2.5">
                {socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} — opens in a new tab`}
                      className="grid h-11 w-11 place-items-center rounded-btn border border-line text-primary transition-colors hover:border-primary hover:bg-tint"
                    >
                      <BrandIcon name={social.icon} size={19} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Policy cross-links, in place of the old "these pages are still
                to be written" notice. */}
            <div className="mt-8 rounded-card border border-line bg-light p-5 max-b640:mt-6 max-b640:p-4">
              <h3 className="font-display text-[15px] font-extrabold leading-[1.3] text-deep">
                Before you book
              </h3>
              <ul className="mt-3 space-y-2.5">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="flex min-h-11 items-center gap-2.5 text-[14px] font-semibold text-primary transition-colors hover:text-deep"
                    >
                      <Icon name={link.icon} size={17} className="shrink-0" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div id="enquiry" className="min-w-0 scroll-mt-[calc(var(--chrome-h)+24px)]">
            <Suspense
              fallback={
                <div className="rounded-panel border border-line bg-white p-10 shadow-hover max-b640:p-5">
                  <p className="text-[15px] text-muted">Loading the enquiry form…</p>
                </div>
              }
            >
              <ContactForms departures={departuresByPackage} />
            </Suspense>
          </div>
        </div>
      </section>

      {/* FAQs. */}
      <section id="faqs" className="section-y scroll-mt-[calc(var(--chrome-h)+24px)] bg-light">
        <div className="container-page">
          <SectionHeading
            eyebrow="Before you ask"
            title="Frequently asked questions"
            subtitle="The ten questions we are asked most. Anything not here, send it over — we would rather answer it than have you guess."
            align="center"
          />

          <ul className="mx-auto mt-10 max-w-[840px] space-y-3 max-b640:mt-7">
            {contactFaqs.map((faq, index) => (
              <FaqItem key={faq.q} question={faq.q} answer={faq.a} uid={`contact-faq-${index}`} />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
