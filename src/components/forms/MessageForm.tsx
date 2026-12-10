"use client";

import { useId, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Icon from "@/components/ui/Icon";
import Select, { type SelectItem } from "@/components/ui/Select";
import { Field, FieldError, INPUT_CLASS, TEXTAREA_CLASS } from "./fields";
import { countryCodes } from "./enquirySchema";
import {
  messageDefaults,
  messageSchema,
  messageSubjects,
  type MessageValues,
} from "./messageSchema";
import type { Lead, LeadResponse } from "@/types/lead";
import { sendLeadToWeb3Forms, web3formsEnabled } from "@/lib/web3forms";
import { isTestDeploy } from "@/lib/deployEnv";

/**
 * The general message form on the contact page.
 *
 * Everything that is not a trip enquiry: careers, feedback, a question about a
 * booking already made. It asks for an email address, which the trip enquiry
 * form deliberately does not, because this is correspondence rather than a
 * lead the team will ring back.
 *
 * Delivery is the same two-pronged submit the enquiry form uses, and for the
 * same reason: `/api/contact` runs the server-side channels, and the browser
 * posts to the Web3Forms relay itself because Web3Forms' free plan refuses
 * server-to-server calls (see `src/lib/web3forms.ts`). A message counts as
 * delivered if **either** reached a human, and the form says so only then — a
 * failed send never shows a thank-you.
 */

const subjectOptions: SelectItem[] = messageSubjects.map((subject) => ({
  value: subject,
  label: subject,
}));

/* The same country list the trip enquiry form offers, so the two cannot
   diverge on which codes are accepted. */
const messageCountryOptions: SelectItem[] = countryCodes.map((option) => ({
  value: option.value,
  label: option.label,
  short: option.short,
}));

type Status = "idle" | "loading" | "success" | "error" | "demo";

export default function MessageForm({ sourcePage = "/contact" }: { sourcePage?: string }) {
  const reactId = useId();
  const scope = reactId.replace(/[^a-zA-Z0-9_-]/g, "");
  const fieldId = (name: string) => `${scope}-${name}`;
  const errorId = (name: string) => `${scope}-${name}-error`;

  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const [demoLead, setDemoLead] = useState<Lead | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, submitCount },
  } = useForm<MessageValues>({
    resolver: zodResolver(messageSchema),
    defaultValues: { ...messageDefaults, sourcePage },
    mode: "onTouched",
  });

  const errorCount = Object.keys(errors).length;
  const loading = status === "loading";

  /** Brings the outcome panel into view, since it sits above the fields. */
  function revealStatus() {
    requestAnimationFrame(() =>
      document.getElementById(`${scope}-status`)?.scrollIntoView({ block: "nearest" }),
    );
  }

  /**
   * A lead shaped like the one `/api/contact` stamps, for when the route never
   * answered. Only `lead_id` and the server clock are missing, and every
   * consumer drops those rows when they are absent.
   */
  function buildLead(values: MessageValues): Lead {
    return {
      lead_id: null,
      customer_name: values.fullName,
      mobile_number: (values.mobile ?? "").replace(/\D/g, ""),
      country_code: values.countryCode,
      email: values.email,
      subject: values.subject,
      destination: "",
      package_name: "",
      departure_batch: "",
      occupancy: "",
      traveller_count: "",
      additional_requirements: values.message,
      source_page: sourcePage,
      enquiry_channel: "contact_form",
      created_at: new Date().toISOString(),
    };
  }

  async function onSubmit(values: MessageValues) {
    setStatus("loading");
    setServerError(null);
    setDemoLead(null);

    let payload: LeadResponse | null = null;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, sourcePage }),
      });
      payload = (await response.json()) as LeadResponse;
    } catch {
      payload = null;
    }

    const sent = payload !== null && payload.ok ? payload : null;

    const relayed = web3formsEnabled()
      ? await sendLeadToWeb3Forms(
          (payload !== null && "lead" in payload && payload.lead) || buildLead(values),
        )
      : { ok: false as const, skipped: true as const, reason: "not configured" };

    if (!relayed.ok && !relayed.skipped) {
      console.error(`[web3forms] contact message relay failed: ${relayed.error}`);
    }

    if (sent !== null || relayed.ok) {
      setReference(sent ? sent.lead_id : null);
      setStatus("success");
      // Only cleared on a delivered message: a failed send must leave every
      // word the sender typed exactly where it was.
      reset({ ...messageDefaults, sourcePage });
      revealStatus();
      return;
    }

    const relayUnconfigured = !relayed.ok && relayed.skipped === true;

    /**
     * DEMO MODE is the truth only when nothing is wired up anywhere — the
     * route found no channel of its own *and* the browser relay had no key.
     * A configured relay that tried and failed is a delivery failure, and
     * saying "not configured" there would hide a real outage behind a setup
     * notice. Same rule as the enquiry form.
     */
    if (relayUnconfigured && payload !== null && "demo" in payload && payload.demo) {
      setDemoLead(payload.lead);
      setStatus("demo");
      revealStatus();
      return;
    }

    setServerError(
      payload !== null && "error" in payload
        ? payload.error
        : !relayed.ok && !relayed.skipped
          ? relayed.error
          : null,
    );
    setStatus("error");
    revealStatus();
  }

  return (
    <div>
      <div id={`${scope}-status`}>
        {status === "success" ? (
          <div role="status" className="mb-5 rounded-btn border border-success/35 bg-[#EEF8F2] p-4">
            <p className="flex items-start gap-2 text-[15px] font-bold text-success">
              <Icon name="checkcircle" size={19} className="mt-0.5 shrink-0" />
              Thank you — your message has reached us.
            </p>
            <p className="mt-2 pl-7 text-[14px] leading-[1.6] text-body">
              We read everything that comes in and will reply to the email address you gave us.
            </p>
            {reference ? (
              <p className="mt-2 pl-7 text-[12px] text-muted">Reference: {reference}</p>
            ) : null}
          </div>
        ) : null}

        {status === "demo" && demoLead ? (
          <div className="mb-5 rounded-btn border-2 border-dashed border-[#E0C64B] bg-[#FFF8D6] p-4">
            <p className="inline-flex items-center gap-2 rounded-full bg-[#5C4600] px-2.5 py-1 text-[11.5px] font-extrabold tracking-[0.06em] text-[#FFF8D6]">
              <Icon name="alert" size={14} strokeWidth={2} />
              DEMO MODE — NOT SENT
            </p>
            <p className="mt-3 text-[14px] leading-[1.65] text-[#5C4600]">
              No delivery channel is configured yet, so nothing was sent to anyone. Set{" "}
              <code className="rounded bg-white/70 px-1 py-0.5 text-[13px]">
                {isTestDeploy
                  ? "NEXT_PUBLIC_WEB3FORMS_TEST_ACCESS_KEY"
                  : "NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY"}
              </code>{" "}
              in the environment and rebuild. Your message below has been kept in the form.
            </p>
            <details className="mt-3">
              <summary className="cursor-pointer text-[13px] font-bold text-[#5C4600]">
                View the payload that would have been sent
              </summary>
              <pre className="mt-2 max-h-64 overflow-auto rounded-btn bg-white/80 p-3 text-[12px] leading-[1.6] text-deep">
                {JSON.stringify(demoLead, null, 2)}
              </pre>
            </details>
          </div>
        ) : null}

        {status === "error" ? (
          <div role="alert" className="mb-5 rounded-btn border border-danger/35 bg-[#FDF3F2] p-4">
            <p className="flex items-start gap-2 text-[14px] font-semibold text-danger">
              <Icon name="alert" size={18} className="mt-0.5 shrink-0" />
              <span>
                We couldn&apos;t send your message. Please check your connection and try again —
                everything you typed is still here. You can also email or call us using the details
                beside this form.
                {serverError ? <span className="mt-1 block font-normal">({serverError})</span> : null}
              </span>
            </p>
          </div>
        ) : null}
      </div>

      {submitCount > 0 && errorCount > 0 ? (
        <div role="alert" className="mb-5 rounded-btn border border-danger/35 bg-[#FDF3F2] p-4">
          <p className="flex items-center gap-2 text-[14px] font-bold text-danger">
            <Icon name="alert" size={18} className="shrink-0" />
            Please fix {errorCount} highlighted {errorCount === 1 ? "field" : "fields"}
          </p>
        </div>
      ) : null}

      <form noValidate onSubmit={handleSubmit(onSubmit)} aria-busy={loading}>
        <div
          className="grid gap-4"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))" }}
        >
          {/* Honeypot — visually and programmatically hidden from real users. */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor={fieldId("company")}>Company</label>
            <input
              id={fieldId("company")}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("company")}
            />
          </div>

          <Field
            label="Full Name"
            icon="user"
            htmlFor={fieldId("fullName")}
            required
            error={errors.fullName?.message}
            errorId={errorId("fullName")}
          >
            <input
              id={fieldId("fullName")}
              type="text"
              autoComplete="name"
              placeholder="Your name"
              className={INPUT_CLASS}
              aria-invalid={errors.fullName ? true : undefined}
              aria-describedby={errors.fullName ? errorId("fullName") : undefined}
              {...register("fullName")}
            />
          </Field>

          <Field
            label="Email Address"
            icon="mail"
            htmlFor={fieldId("email")}
            required
            error={errors.email?.message}
            errorId={errorId("email")}
          >
            <input
              id={fieldId("email")}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="name@example.com"
              className={INPUT_CLASS}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? errorId("email") : undefined}
              {...register("email")}
            />
          </Field>

          <Field
            label="Phone Number"
            icon="phone"
            htmlFor={fieldId("mobile")}
            optional
            error={errors.mobile?.message ?? errors.countryCode?.message}
            errorId={errorId("mobile")}
          >
            <div className="flex gap-2">
              <Controller
                control={control}
                name="countryCode"
                render={({ field }) => (
                  <Select
                    id={fieldId("countryCode")}
                    aria-label="Country code"
                    /*
                      Only as wide as the longest dial code needs. The number
                      beside it is the field people actually read back, so the
                      country select gives up the width rather than clipping it.
                    */
                    className="w-[86px] shrink-0"
                    compact
                    options={messageCountryOptions}
                    hidePlaceholderOption
                    value={field.value ?? ""}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    invalid={Boolean(errors.countryCode)}
                  />
                )}
              />
              <input
                id={fieldId("mobile")}
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="Mobile number"
                /*
                  `min-w-0` overrides the intrinsic minimum width a text input
                  carries into a flex row (about 20 characters), which would
                  otherwise push the row past a narrow column and cut the last
                  digits off.
                */
                className={`${INPUT_CLASS} min-w-0`}
                aria-invalid={errors.mobile ? true : undefined}
                aria-describedby={errors.mobile ? errorId("mobile") : undefined}
                {...register("mobile")}
              />
            </div>
          </Field>

          <Field
            label="What is it about?"
            icon="tag"
            htmlFor={fieldId("subject")}
            required
            error={errors.subject?.message}
            errorId={errorId("subject")}
          >
            <Controller
              control={control}
              name="subject"
              render={({ field }) => (
                <Select
                  id={fieldId("subject")}
                  options={subjectOptions}
                  placeholder="Select a subject"
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? errorId("subject") : undefined}
                />
              )}
            />
          </Field>

          <div className="col-span-full">
            <Field
              label="Your Message"
              icon="chat"
              htmlFor={fieldId("message")}
              required
              error={errors.message?.message}
              errorId={errorId("message")}
            >
              <textarea
                id={fieldId("message")}
                rows={5}
                placeholder="Tell us what you need. The more detail you give, the more useful our reply will be."
                className={TEXTAREA_CLASS}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? errorId("message") : undefined}
                {...register("message")}
              />
            </Field>
          </div>

          <div className="col-span-full">
            <label
              htmlFor={fieldId("consent")}
              className="flex min-h-11 cursor-pointer items-start gap-3 py-1 text-[13.5px] leading-[1.6] text-body"
            >
              <input
                id={fieldId("consent")}
                type="checkbox"
                className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-primary"
                aria-invalid={errors.consent ? true : undefined}
                aria-describedby={errors.consent ? errorId("consent") : undefined}
                {...register("consent")}
              />
              <span>
                I agree to be contacted by IndiaOnTrip about this message and accept the Privacy
                Policy.
                <span className="ml-1 text-danger" aria-hidden="true">
                  *
                </span>
                <span className="sr-only">(required)</span>
              </span>
            </label>
            {errors.consent?.message ? (
              <FieldError id={errorId("consent")} message={errors.consent.message} />
            ) : null}
          </div>

          <div className="col-span-full mt-1">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-btn bg-yellow font-sans text-[16px] font-bold text-deep transition-colors hover:bg-[#F0C800] disabled:opacity-60 max-b640:h-12 max-b640:text-[15px]"
            >
              {loading ? (
                <>
                  <Icon name="loader" size={19} strokeWidth={2} className="animate-spin" />
                  Sending…
                </>
              ) : (
                <>
                  <Icon name="send" size={19} strokeWidth={2} />
                  Send Message
                </>
              )}
            </button>
          </div>
        </div>

        <p className="mt-5 flex items-start gap-2 border-t border-line pt-4 text-[12.5px] leading-[1.6] text-muted">
          <Icon name="lock" size={15} className="mt-0.5 shrink-0 text-primary" />
          No ID, address or payment details needed. We only use your details to reply to this
          message.
        </p>
      </form>
    </div>
  );
}
