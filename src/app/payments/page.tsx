import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import EmailText from "@/components/ui/EmailText";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import PageBanner from "@/components/layout/PageBanner";
import CopyValue from "@/components/payments/CopyValue";
import FaqItem from "@/components/trip/FaqItem";
import {
  bankFields,
  paymentFaqs,
  paymentPromises,
  paymentSafety,
  paymentSteps,
  paymentsPage,
  receiptChecklist,
  transferModes,
  upi,
  upiIntentHref,
} from "@/data/payments";
import { EMAIL, EMAIL_LABEL, PHONE, PHONE_LABEL, businessHours, legalLinks, site } from "@/data/site";
import { whatsappEnabled, whatsappHrefOrFallback } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Payment Modes — UPI & Bank Transfer",
  description:
    "Pay for your IndiaOnTrip booking by UPI or bank transfer. Our Canara Bank account details, UPI ID and QR code, how payment works, and how to tell a genuine payment request from a fraudulent one.",
  alternates: { canonical: "/payments" },
  openGraph: {
    url: "/payments",
    title: `Payment Modes | ${site.name}`,
    description:
      "UPI and bank transfer details for IndiaOnTrip bookings, plus what we will never ask you for.",
  },
};

/**
 * The same questions offered to search engines, derived from `paymentFaqs` so
 * a rich result can never quote an answer the page no longer shows.
 */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: paymentFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function PaymentsPage() {
  const waHref = whatsappHrefOrFallback({}, "/contact#enquiry");
  const telHref = PHONE ? `tel:${PHONE.replace(/\s/g, "")}` : "/contact";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <PageBanner
        current="Payments"
        eyebrow={paymentsPage.eyebrow}
        title={paymentsPage.title}
        lede={paymentsPage.lede}
      >
        <ul className="grid gap-x-8 gap-y-3 b760:grid-cols-3">
          {paymentPromises.map((promise) => (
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

      {/* How a payment comes about — so nobody pays before there is anything to pay for. */}
      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Before you pay"
            title="How payment works"
            subtitle="Four steps, in this order. You will never be asked for money before you have the plan and the cost in writing."
          />

          <ol className="mt-10 grid grid-cols-4 gap-6 max-b760:grid-cols-2 max-b760:gap-4 max-b640:mt-7 max-b640:gap-3">
            {paymentSteps.map((step, index) => (
              <li key={step.title} className="relative">
                <div className="h-full rounded-card border border-line bg-white p-5 shadow-card max-b640:p-4">
                  <span
                    className="float-right font-display text-[30px] font-extrabold leading-none text-tint max-b640:text-[24px]"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <span
                    className="grid h-10 w-10 place-items-center rounded-btn bg-tint text-primary"
                    aria-hidden="true"
                  >
                    <Icon name={step.icon} size={20} />
                  </span>
                  <h3 className="mt-3.5 font-display text-[15.5px] font-extrabold leading-[1.3] text-deep">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-muted">{step.text}</p>
                </div>

                {index < paymentSteps.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute -right-7 top-1/2 z-10 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-yellow text-deep max-b760:hidden"
                  >
                    <Icon name="arrow" size={16} strokeWidth={2.2} />
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The two channels. */}
      <section id="details" className="section-y scroll-mt-[calc(var(--chrome-h)+24px)] bg-light">
        <div className="container-page">
          <SectionHeading
            eyebrow="Two ways to pay"
            title="UPI or bank transfer"
            subtitle="Pay the amount named on your written confirmation. Tap any value to copy it rather than typing it out."
          />

          <div className="mt-10 grid items-start gap-6 max-b640:mt-7 max-b640:gap-4 b1000:grid-cols-[minmax(0,430px)_minmax(0,1fr)]">
            {/* UPI — the Deep Blue card, because the QR is what most people came for. */}
            <div className="overflow-hidden rounded-panel bg-deep shadow-card">
              <div className="flex items-center justify-between gap-3 border-b border-white/15 px-6 py-5 max-b640:px-4 max-b640:py-4">
                <h3 className="font-display text-[19px] font-extrabold leading-[1.3] text-white max-b640:text-[17px]">
                  Pay by UPI
                </h3>
                <Badge tone="yellow" size="sm" icon="check">
                  Instant
                </Badge>
              </div>

              <div className="px-6 py-6 max-b640:px-4 max-b640:py-5">
                <figure className="mx-auto w-full max-w-[290px]">
                  <div className="rounded-card bg-white p-4 shadow-card max-b640:p-3">
                    <Image
                      src={upi.qr}
                      alt={`UPI QR code for ${upi.payeeName} — UPI ID ${upi.id}`}
                      width={976}
                      height={976}
                      sizes="(max-width: 640px) 70vw, 290px"
                      className="h-auto w-full"
                    />
                  </div>
                  <figcaption className="mt-3 text-center text-[13px] leading-[1.55] text-white/70">
                    Scan with Google Pay, PhonePe, Paytm, BHIM or any UPI app.
                  </figcaption>
                </figure>

                <div className="mt-6 border-t border-white/15 max-b640:mt-5">
                  <CopyValue label="UPI ID" value={upi.id} tone="dark" mono />
                </div>

                <div className="mt-2 border-t border-white/15 pt-5">
                  <Button href={upiIntentHref} variant="primary" size="md" full iconRight="arrow">
                    Open in a UPI app
                  </Button>
                  <p className="mt-3 text-[13px] leading-[1.55] text-white/70">
                    Works on a phone with a UPI app installed. On a laptop, scan the QR instead. Enter
                    the amount from your confirmation — we never prefill one.
                  </p>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Supported UPI apps">
                  {upi.apps.map((app) => (
                    <li
                      key={app}
                      className="rounded-full border border-white/25 px-3 py-1 text-[12px] font-semibold text-white/85"
                    >
                      {app}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bank transfer. */}
            <div className="overflow-hidden rounded-panel border border-line bg-white shadow-card">
              <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-5 max-b640:px-4 max-b640:py-4">
                <h3 className="font-display text-[19px] font-extrabold leading-[1.3] text-deep max-b640:text-[17px]">
                  Pay by bank transfer
                </h3>
                <Badge tone="tint" size="sm" icon="shield">
                  NEFT · IMPS · RTGS
                </Badge>
              </div>

              <div className="divide-y divide-line px-6 max-b640:px-4">
                {bankFields.map((field) => (
                  <CopyValue
                    key={field.label}
                    label={field.label}
                    value={field.value}
                    note={field.note}
                    mono={field.mono}
                  />
                ))}
              </div>

              <div className="border-t border-line bg-light px-6 py-5 max-b640:px-4 max-b640:py-4">
                <h4 className="font-display text-[13px] font-extrabold uppercase tracking-[0.1em] text-muted">
                  How long each mode takes
                </h4>
                <dl className="mt-3 grid gap-x-8 gap-y-2.5 b640:grid-cols-2">
                  {transferModes.map((mode) => (
                    <div key={mode.label}>
                      <dt className="font-display text-[14px] font-extrabold text-deep">{mode.label}</dt>
                      <dd className="mt-0.5 text-[13px] leading-[1.55] text-muted">{mode.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* After the money leaves. */}
      <section className="section-y">
        <div className="container-page grid gap-10 max-b640:gap-5 b1000:grid-cols-[minmax(0,1fr)_minmax(0,460px)] b1000:gap-12">
          <div className="min-w-0">
            <h2 className="t-h2">After you pay, send us the receipt</h2>
            <p className="mt-3 max-w-[560px] text-[16px] leading-[1.65] text-muted max-b640:text-[14.5px]">
              A transfer arrives as a line in a bank statement with no booking attached to it. Send us
              the screenshot or the UTR number and we match it to your trip, then acknowledge it the
              same working day with a receipt. If you have not heard back within one working day,
              chase us rather than assuming it landed.
            </p>

            <h3 className="mt-7 font-display text-[13px] font-extrabold uppercase tracking-[0.1em] text-muted max-b640:mt-6">
              Please include
            </h3>
            <ul className="mt-3.5 space-y-2.5">
              {receiptChecklist.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 text-success" aria-hidden="true">
                    <Icon name="checkcircle" size={19} />
                  </span>
                  <span className="text-[15px] leading-[1.6] text-body">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3 max-b640:mt-6">
              <Button href={waHref} variant="secondary" size="md" iconLeft="whatsapp">
                {whatsappEnabled ? "Send it on WhatsApp" : "Send it through the form"}
              </Button>
              <Button href={EMAIL ? `mailto:${EMAIL}` : "/contact"} variant="outline" size="md" iconLeft="mail">
                Email the receipt
              </Button>
            </div>

            <p className="mt-4 text-[13px] leading-[1.55] text-muted">
              <Icon name="clock" size={15} className="mr-1.5 inline-block align-[-2px] text-primary" />
              We reply within business hours — {businessHours.short}. Call{" "}
              <a href={telHref} className="font-semibold text-primary hover:text-deep">
                {PHONE_LABEL}
              </a>{" "}
              or write to{" "}
              <a
                href={EMAIL ? `mailto:${EMAIL}` : "/contact"}
                className="font-semibold text-primary hover:text-deep"
              >
                <EmailText email={EMAIL_LABEL} />
              </a>
              .
            </p>
          </div>

          {/* What a refund and a cancellation are governed by — not restated here. */}
          <aside className="min-w-0">
            <div className="rounded-panel border border-line bg-light p-6 shadow-card max-b640:p-5">
              <h3 className="t-h3">The terms your payment sits under</h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-muted">
                What a payment commits you to, and what happens to it if the plan changes, is set out
                in these — not on this page.
              </p>
              <ul className="mt-5 space-y-2.5">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="card-lift flex items-start gap-3.5 rounded-card border border-line bg-white p-4 transition-colors hover:border-primary/40"
                    >
                      <span
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-btn bg-tint text-primary"
                        aria-hidden="true"
                      >
                        <Icon name={link.icon} size={19} />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-[15px] font-extrabold leading-[1.35] text-deep">
                          {link.label}
                        </span>
                        <span className="mt-1 block text-[13px] leading-[1.55] text-muted">
                          {link.summary}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[13px] leading-[1.55] text-muted">
                Cancellation requests must come by email so there is a dated record of them. A
                WhatsApp message is not a cancellation.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Fraud band. Deep Blue, because it should read as the page's warning. */}
      <section className="section-y bg-deep">
        <div className="container-page">
          <SectionHeading
            eyebrow="Pay safely"
            title="What we will never ask you for"
            subtitle="Travel bookings attract impersonation. These four rules do not change, so anything that breaks one of them is not us."
            tone="dark"
          />

          <ul className="mt-10 grid gap-5 max-b640:mt-7 max-b640:gap-3.5 b760:grid-cols-2">
            {paymentSafety.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-4 rounded-card border border-white/15 bg-white/5 p-5 max-b640:gap-3 max-b640:p-4"
              >
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-btn border border-yellow/60 text-yellow"
                  aria-hidden="true"
                >
                  <Icon name={item.icon} size={21} />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[16px] font-extrabold leading-[1.35] text-white">
                    {item.title}
                  </span>
                  <span className="mt-1.5 block text-[13.5px] leading-[1.6] text-white/75">
                    {item.text}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4 rounded-card border border-yellow/45 bg-yellow/10 p-5 max-b640:mt-6 max-b640:p-4">
            <span className="text-yellow" aria-hidden="true">
              <Icon name="phone" size={22} />
            </span>
            <p className="min-w-0 flex-1 text-[14.5px] leading-[1.6] text-white max-b640:text-[13.5px]">
              Not sure a payment request is genuine? Do not transfer. Call{" "}
              <a href={telHref} className="font-bold text-yellow underline underline-offset-2">
                {PHONE_LABEL}
              </a>{" "}
              and we will confirm it with you.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs. */}
      <section id="faqs" className="section-y scroll-mt-[calc(var(--chrome-h)+24px)] bg-light">
        <div className="container-page">
          <SectionHeading
            eyebrow="Payment questions"
            title="Frequently asked questions"
            subtitle="Anything not answered here, ask us before you pay rather than after."
            align="center"
          />

          <ul className="mx-auto mt-10 max-w-[840px] space-y-3 max-b640:mt-7">
            {paymentFaqs.map((faq, index) => (
              <FaqItem key={faq.q} question={faq.q} answer={faq.a} uid={`payment-faq-${index}`} />
            ))}
          </ul>

          <p className="mx-auto mt-8 max-w-[840px] text-center text-[14px] leading-[1.6] text-muted max-b640:mt-6">
            Still have a question about paying?{" "}
            <Link href="/contact#enquiry" className="font-semibold text-primary hover:text-deep">
              Send it to the travel team
            </Link>{" "}
            — we would rather answer it than have you guess.
          </p>
        </div>
      </section>
    </>
  );
}
