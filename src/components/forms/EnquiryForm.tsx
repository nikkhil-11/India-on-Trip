"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import Icon from "@/components/ui/Icon";
import { Field, FieldError, INPUT_CLASS, TEXTAREA_CLASS } from "./fields";
import Select, { type SelectItem } from "@/components/ui/Select";
import DepartureCalendar, { type CalendarDeparture } from "@/components/ui/DepartureCalendar";
import {
  countryCodes,
  enquiryDefaults,
  enquirySchema,
  occupancyOptions,
  packageOptionGroups,
  travellerCounts,
  type EnquiryValues,
} from "./enquirySchema";
import type { DepartureChoice, DeparturesByPackage } from "@/data/departures";
import type { Lead, LeadResponse } from "@/types/lead";
import { shortDestination } from "@/lib/format";
import { track } from "@/lib/track";
import {
  buildEnquiryWhatsAppMessage,
  buildWhatsAppMessage,
  WHATSAPP_NUMBER,
  whatsappEnabled as envWhatsappEnabled,
} from "@/lib/whatsapp";
import { isTestDeploy } from "@/lib/deployEnv";
import { sendLeadToWeb3Forms, web3formsEnabled } from "@/lib/web3forms";
import ThankYouModal from "@/components/forms/ThankYouModal";
import EmailText from "@/components/ui/EmailText";
import { EMAIL } from "@/data/site";

export type EnquiryFormVariant = "sidebar" | "inline" | "page" | "modal" | "tab";

export type EnquiryFormProps = {
  variant?: EnquiryFormVariant;
  destination?: string;
  packageName?: string;
  selectedBatch?: string;
  selectedOccupancy?: "Triple Sharing" | "Double Sharing" | "";
  travellerCount?: string;
  sourcePage?: string;
  submitLabel?: string;
  whatsappEnabled?: boolean;
  /** The open departures of one known trip — the trip pages pass their own. */
  departureOptions?: DepartureChoice[];
  /**
   * Open departures for every package that has them, for the forms that are
   * not on a trip page and so have no `departureOptions` of their own. Built on
   * the server by `data/departures.ts` and handed in as a prop, which keeps
   * the trip data itself out of the browser bundle.
   */
  departures?: DeparturesByPackage;
  heading?: string;
  uid?: string;
};

type Status = "idle" | "loading" | "success" | "error" | "demo";

/** Destinations where the Himalayan wording is accurate. */
const HIMALAYAN = ["spiti", "himachal", "ladakh", "kashmir", "uttarakhand"];

/**
 * `frame` is the card the form sits in. `tab` is the one variant with none: it
 * is rendered inside a panel that already draws the border, the radius, the
 * shadow and the yellow top edge, so repeating them would double every line.
 */
const variantStyles: Record<
  EnquiryFormVariant,
  { frame: string; pad: string; heading: string }
> = {
  sidebar: {
    frame: "rounded-panel border border-line border-t-4 border-t-yellow shadow-card",
    pad: "p-[22px] max-b640:p-4",
    heading: "text-[22px] max-b640:text-[19px]",
  },
  inline: {
    frame: "rounded-panel border border-line border-t-[5px] border-t-yellow shadow-card",
    pad: "p-9 max-b640:p-5",
    heading: "text-[30px] max-b640:text-[21px]",
  },
  page: {
    frame: "rounded-panel border border-line border-t-[5px] border-t-yellow shadow-hover",
    pad: "p-10 max-b640:p-5",
    heading: "text-[32px] max-b640:text-[22px]",
  },
  modal: {
    frame: "rounded-panel border border-line shadow-card",
    pad: "p-8 max-b640:p-4",
    heading: "text-[26px] max-b640:text-[19px]",
  },
  tab: {
    frame: "",
    pad: "p-10 max-b640:p-5",
    heading: "text-[28px] max-b640:text-[21px]",
  },
};

/* Dropdown option lists, shaped once at module level because none of them
   depend on props. `Select` renders the open list itself, so these replace the
   <option> / <optgroup> markup the browser used to draw in its own styling. */

const countryCodeOptions: SelectItem[] = countryCodes.map((option) => ({
  value: option.value,
  label: option.label,
  short: option.short,
}));

const packageOptions: SelectItem[] = packageOptionGroups.map((group) => ({
  label: group.label,
  options: group.options.map((option) => ({ value: option, label: option })),
}));

const travellerCountOptions: SelectItem[] = travellerCounts.map((option) => ({
  value: option,
  label: option === "1" ? "1 traveller" : `${option} travellers`,
}));

const occupancySelectOptions: SelectItem[] = occupancyOptions.map((option) => ({
  value: option,
  label: option,
}));

/** The way out of a fixed departure list, for dates that are not on it. */
const OTHER_DATES = "Other dates — I'll explain below";

export default function EnquiryForm({
  variant = "inline",
  destination,
  packageName,
  selectedBatch,
  selectedOccupancy,
  travellerCount,
  sourcePage,
  submitLabel = "Send My Trip Enquiry",
  whatsappEnabled = envWhatsappEnabled,
  departureOptions,
  departures,
  heading,
  uid,
}: EnquiryFormProps) {
  const reactId = useId();
  const scope = (uid ?? reactId).replace(/[^a-zA-Z0-9_-]/g, "");
  const fieldId = (name: string) => `${scope}-${name}`;
  const errorId = (name: string) => `${scope}-${name}-error`;

  const styles = variantStyles[variant];
  const [status, setStatus] = useState<Status>("idle");
  const [leadId, setLeadId] = useState<string | null>(null);
  const [demoLead, setDemoLead] = useState<Lead | null>(null);
  /** wa.me link holding the submitted enquiry, for the traveller to send. */
  /**
   * Only used when nothing could be delivered: the enquiry prefilled into the
   * traveller's WhatsApp, offered by the error panel so a failed submit is not
   * a dead end. A successful submit never sends anyone to WhatsApp — the page
   * has its own WhatsApp buttons for that.
   */
  const [whatsappFallbackHref, setWhatsappFallbackHref] = useState<string | null>(null);
  /** The thank-you dialog, shown once the enquiry is actually delivered. */
  const [thanksOpen, setThanksOpen] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  /**
   * The outcome panel sits above the fields, so bring it into view — otherwise
   * someone submitting from the bottom of a long form sees nothing happen.
   * Looked up by id rather than held in a ref, so the submit handler never
   * closes over a ref React could read during render.
   */
  function revealStatus() {
    requestAnimationFrame(() =>
      document.getElementById(`${scope}-status`)?.scrollIntoView({ block: "nearest" }),
    );
  }

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, submitCount },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      ...enquiryDefaults,
      packageName: packageName ?? "",
      departureBatch: selectedBatch ?? "",
      occupancy: selectedOccupancy ?? "",
      travellerCount: travellerCount ?? "",
      destination: destination ?? "",
      sourcePage: sourcePage ?? "",
    },
    mode: "onTouched",
  });

  // Keep the form in step with the trip page's shared batch / occupancy state.
  useEffect(() => {
    if (packageName !== undefined) setValue("packageName", packageName);
  }, [packageName, setValue]);

  useEffect(() => {
    if (selectedBatch !== undefined) setValue("departureBatch", selectedBatch);
  }, [selectedBatch, setValue]);

  useEffect(() => {
    if (selectedOccupancy !== undefined)
      setValue("occupancy", selectedOccupancy);
  }, [selectedOccupancy, setValue]);

  useEffect(() => {
    if (travellerCount !== undefined)
      setValue("travellerCount", travellerCount);
  }, [travellerCount, setValue]);

  const errorCount = Object.keys(errors).length;
  const loading = status === "loading";

  const computedHeading =
    heading ??
    (destination
      ? `Let's Plan Your ${shortDestination(destination)} Adventure!`
      : "Plan Your Next Trip");

  const isHimalayan = destination
    ? HIMALAYAN.some((key) => destination.toLowerCase().includes(key))
    : false;
  const subtext = destination
    ? `Share a few details about your trip. Our travel expert will help you plan the perfect ${
        isHimalayan ? "Himalayan experience" : "trip"
      }.`
    : "Tell us your travel plan and our team will get in touch with the best options.";

  // Watched for the WhatsApp hand-off message and the success confirmation.
  const [
    waName,
    waPackage,
    waBatch,
    waTravellers,
    mobileValue,
    countryCodeValue,
  ] = useWatch({
    control,
    name: [
      "fullName",
      "packageName",
      "departureBatch",
      "travellerCount",
      "mobile",
      "countryCode",
    ],
  });

  /**
   * Which departures this form can offer. A trip page passes its own and
   * they win — nothing the package select says can be more specific than the
   * page the traveller is standing on. Otherwise it is whatever the chosen
   * package has. Empty means an open calendar: no package picked yet, a
   * package with no trip data behind it, or a private trip that runs on the
   * traveller's own dates.
   */
  const choices: DepartureChoice[] =
    departureOptions && departureOptions.length > 0
      ? departureOptions
      : (departures?.[waPackage ?? ""] ?? []);

  /*
    Both lists below are derived on every render rather than memoised: a
    trip's departures are rebuilt upstream each render anyway, so a memo
    keyed on them would never hit, and thirty dates cost nothing to shape.
  */

  /** The same departures as calendar days, once every date is a real one. */
  const calendarDepartures: CalendarDeparture[] | null =
    choices.length > 0 && choices.every((choice) => choice.start && choice.end)
      ? choices.map((choice) => ({
          value: choice.value,
          label: choice.label,
          start: choice.start as string,
          end: choice.end as string,
          hint: choice.hint,
        }))
      : null;

  /**
   * The fallback for a trip whose departure dates are still `[DD]`
   * placeholders: they cannot be put on a calendar, but they can still be
   * listed, grouped under their months the way the batches section lists
   * them.
   */
  const listDepartures: SelectItem[] | null = (() => {
    if (choices.length === 0 || calendarDepartures) return null;

    const groups: { label: string; options: { value: string; label: string }[] }[] = [];
    for (const choice of choices) {
      const last = groups[groups.length - 1];
      const option = { value: choice.value, label: choice.label };
      if (last && last.label === choice.month) last.options.push(option);
      else groups.push({ label: choice.month, options: [option] });
    }

    return [...groups, { value: OTHER_DATES, label: OTHER_DATES }];
  })();

  /*
    A departure belongs to the trip it was chosen for. Changing the package
    clears it, so an enquiry can never reach the team carrying one trip's
    dates against another trip's name. Only for the forms driven by the
    package select — on a trip page the batch is the page's own state.
  */
  const lastPackage = useRef<string | null>(null);
  useEffect(() => {
    if (!departures) return;

    const current = waPackage ?? "";
    const previous = lastPackage.current;
    lastPackage.current = current;

    if (previous !== null && previous !== current) setValue("departureBatch", "");
  }, [departures, waPackage, setValue]);

  const waHref =
    whatsappEnabled && WHATSAPP_NUMBER
      ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          buildWhatsAppMessage({
            name: waName,
            packageName: waPackage,
            destination,
            batch: waBatch,
            travellers: waTravellers,
          }),
        )}`
      : undefined;

  /**
   * The enquiry prefilled into the traveller's own WhatsApp. Null when no
   * business number is configured, in which case the form keeps its original
   * API-only behaviour.
   */
  function enquiryHandoffHref(values: EnquiryValues): string | null {
    if (!whatsappEnabled || !WHATSAPP_NUMBER) return null;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      buildEnquiryWhatsAppMessage({
        name: values.fullName,
        mobile: `${values.countryCode} ${values.mobile}`,
        packageName: values.packageName,
        destination: destination ?? values.destination,
        batch: values.departureBatch,
        occupancy: values.occupancy,
        travellers: values.travellerCount,
        requirements: values.requirements,
        sourcePage: sourcePage ?? values.sourcePage,
      }),
    )}`;
  }

  /**
   * A lead shaped like the one `/api/leads` stamps, for when the route never
   * answered. `lead_id` and the server clock are the only things missing, and
   * the email simply drops the reference line when they are absent.
   */
  function buildLead(values: EnquiryValues): Lead {
    return {
      lead_id: null,
      customer_name: values.fullName,
      mobile_number: values.mobile.replace(/\D/g, ""),
      country_code: values.countryCode,
      destination: destination ?? values.destination ?? "",
      package_name: values.packageName,
      departure_batch: values.departureBatch ?? "",
      occupancy: values.occupancy ?? "",
      traveller_count: values.travellerCount ?? "",
      additional_requirements: values.requirements ?? "",
      source_page: sourcePage ?? values.sourcePage ?? "",
      enquiry_channel: "web_form",
      created_at: new Date().toISOString(),
    };
  }

  async function onSubmit(values: EnquiryValues) {
    setStatus("loading");
    setServerError(null);
    track("enquiry_submit_attempt", {
      source_page: sourcePage,
      variant,
      package_name: values.packageName,
    });

    /** Held back for the error panel; a delivered enquiry never uses it. */
    const handoff = enquiryHandoffHref(values);

    /**
     * The record of the enquiry. A failure here is not the end of it — the
     * Web3Forms relay below runs either way — so the response is read but
     * never thrown on.
     */
    let payload: LeadResponse | null = null;
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          destination: destination ?? "",
          sourcePage: sourcePage ?? "",
        }),
      });

      payload = (await response.json()) as LeadResponse;
    } catch {
      payload = null;
    }

    /** Narrowed to the success member so `lead_id` is reachable. */
    const sent = payload !== null && payload.ok ? payload : null;
    if (sent) setLeadId(sent.lead_id);

    /**
     * The email alert, posted from here rather than from `/api/leads`.
     * Web3Forms' free plan refuses server-to-server calls, so the browser is
     * the only place this can run — see `src/lib/web3forms.ts`.
     *
     * The route echoes back the lead it stamped, but a request that never
     * arrived has none, so one is rebuilt from the values in hand. That is the
     * point of doing it here: the enquiry still reaches the inbox when our own
     * API is down.
     */
    const relayed = web3formsEnabled()
      ? await sendLeadToWeb3Forms(
          (payload !== null && "lead" in payload && payload.lead) || buildLead(values),
        )
      : { ok: false as const, skipped: true as const, reason: "not configured" };

    if (!relayed.ok && !relayed.skipped) {
      console.error(`[web3forms] enquiry relay failed: ${relayed.error}`);
    }

    /** Anything that actually reached a human counts as delivered. */
    const delivered = sent !== null || relayed.ok;

    if (delivered) {
      setStatus("success");
      setThanksOpen(true);
      revealStatus();
      track("enquiry_submit_success", {
        source_page: sourcePage,
        variant,
        package_name: values.packageName,
        lead_id: sent ? sent.lead_id : null,
      });
      return;
    }

    /**
     * `skipped` means the relay never ran because its key was deliberately
     * blanked — as opposed to running and failing.
     */
    const relayUnconfigured = !relayed.ok && relayed.skipped === true;

    /**
     * DEMO MODE is only the truth when nothing is wired up *anywhere*: the
     * route found no channel of its own and the browser relay had no key
     * either. A configured relay that tried and failed is a delivery failure,
     * not an unconfigured site — telling a traveller "no delivery channel is
     * configured" there sends them away with a developer notice instead of the
     * WhatsApp fallback below, and hides a real outage behind a setup message.
     */
    if (relayUnconfigured && payload !== null && "demo" in payload && payload.demo) {
      setDemoLead(payload.lead);
      setStatus("demo");
      revealStatus();
      return;
    }

    setWhatsappFallbackHref(handoff);
    setServerError(
      payload !== null && "error" in payload
        ? payload.error
        : !relayed.ok && !relayed.skipped
          ? relayed.error
          : null,
    );
    setStatus("error");
    revealStatus();
    track("enquiry_submit_error", {
      source_page: sourcePage,
      variant,
      package_name: values.packageName,
    });
  }

  return (
    <section
      className={clsx("bg-white", styles.frame, styles.pad)}
      aria-labelledby={fieldId("heading")}
    >
      <h2
        id={fieldId("heading")}
        className={clsx(
          "font-display font-extrabold leading-[1.15] text-deep",
          styles.heading,
        )}
      >
        {computedHeading}
      </h2>
      <p className="mt-2.5 text-[14.5px] leading-[1.6] text-muted max-b640:mt-2 max-b640:text-[13.5px]">{subtext}</p>

      <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-tint px-3.5 py-2 text-[13px] font-semibold text-primary max-b640:mt-2.5 max-b640:px-3 max-b640:py-1.5 max-b640:text-[12.5px]">
        <Icon name="headset" size={17} strokeWidth={2} />
        Personalized trip assistance from our travel team.
      </p>

      <ThankYouModal
        open={thanksOpen}
        onClose={() => setThanksOpen(false)}
        name={waName}
        phone={`${countryCodeValue} ${mobileValue}`}
        packageName={waPackage}
        leadId={leadId}
      />

      <div id={`${scope}-status`}>
        {status === "success" ? (
          <SuccessPanel
            leadId={leadId}
            phone={`${countryCodeValue} ${mobileValue}`}
            packageName={waPackage}
          />
        ) : null}

        {status === "demo" && demoLead ? <DemoPanel lead={demoLead} /> : null}

        {status === "error" ? (
          <div
            role="alert"
            className="mt-5 rounded-btn border border-danger/35 bg-[#FDF3F2] p-4"
          >
            <p className="flex items-start gap-2 text-[14px] font-semibold text-danger">
              <Icon name="alert" size={18} className="mt-0.5 shrink-0" />
              <span>
                We couldn&apos;t send your enquiry. Please check your connection
                and try again — your details are still here. You can also
                continue on WhatsApp.
                {serverError ? (
                  <span className="mt-1 block font-normal">
                    ({serverError})
                  </span>
                ) : null}
              </span>
            </p>

            {/* Only offered here: the enquiry is written out already, so a
                failed send does not mean typing it all again. */}
            {whatsappFallbackHref ? (
              <a
                href={whatsappFallbackHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-btn bg-success font-sans text-[15px] font-bold text-white transition-opacity hover:opacity-90"
              >
                <Icon name="whatsapp" size={18} strokeWidth={2} />
                Send it on WhatsApp instead
              </a>
            ) : null}

            {EMAIL ? (
              <p className="mt-3 text-[13.5px] leading-[1.6] text-body">
                Or email it to{" "}
                <a
                  href={`mailto:${EMAIL}`}
                  className="font-semibold text-primary underline-offset-2 hover:underline"
                >
                  <EmailText email={EMAIL} />
                </a>
                .
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      {submitCount > 0 && errorCount > 0 ? (
        <div
          role="alert"
          className="mt-5 rounded-btn border border-danger/35 bg-[#FDF3F2] p-4"
        >
          <p className="flex items-center gap-2 text-[14px] font-bold text-danger">
            <Icon name="alert" size={18} className="shrink-0" />
            Please fix {errorCount} highlighted{" "}
            {errorCount === 1 ? "field" : "fields"}
          </p>
        </div>
      ) : null}

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        aria-busy={loading}
        className="mt-6 max-b640:mt-4"
      >
        <div
          className="grid gap-4 max-b640:gap-3"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          }}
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
              aria-describedby={
                errors.fullName ? errorId("fullName") : undefined
              }
              {...register("fullName")}
            />
          </Field>

          <Field
            label="Mobile Number"
            icon="phone"
            htmlFor={fieldId("mobile")}
            required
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
                    options={countryCodeOptions}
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
            label="Interested Trip / Package"
            icon="compass"
            htmlFor={fieldId("packageName")}
            required
            error={errors.packageName?.message}
            errorId={errorId("packageName")}
          >
            <Controller
              control={control}
              name="packageName"
              render={({ field }) => (
                <Select
                  id={fieldId("packageName")}
                  options={packageOptions}
                  placeholder="Select a trip"
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  invalid={Boolean(errors.packageName)}
                  aria-describedby={
                    errors.packageName ? errorId("packageName") : undefined
                  }
                />
              )}
            />
          </Field>

          <Field
            label="Departure Batch"
            icon="calendar"
            htmlFor={fieldId("departureBatch")}
            optional
          >
            <Controller
              control={control}
              name="departureBatch"
              render={({ field }) =>
                listDepartures ? (
                  <Select
                    id={fieldId("departureBatch")}
                    options={listDepartures}
                    placeholder="Not decided yet"
                    value={field.value ?? ""}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                  />
                ) : (
                  <DepartureCalendar
                    id={fieldId("departureBatch")}
                    departures={calendarDepartures ?? undefined}
                    otherOption={calendarDepartures ? OTHER_DATES : undefined}
                    placeholder={
                      calendarDepartures ? "Pick a departure" : "Preferred travel date"
                    }
                    value={field.value ?? ""}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                  />
                )
              }
            />
          </Field>

          <Field
            label="Number of Travellers"
            icon="users"
            htmlFor={fieldId("travellerCount")}
            optional
          >
            <Controller
              control={control}
              name="travellerCount"
              render={({ field }) => (
                <Select
                  id={fieldId("travellerCount")}
                  options={travellerCountOptions}
                  placeholder="Select"
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                />
              )}
            />
          </Field>

          <Field
            label="Accommodation Preference"
            icon="bed"
            htmlFor={fieldId("occupancy")}
            optional
          >
            <Controller
              control={control}
              name="occupancy"
              render={({ field }) => (
                <Select
                  id={fieldId("occupancy")}
                  options={occupancySelectOptions}
                  placeholder="No preference"
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                />
              )}
            />
          </Field>

          <div className="col-span-full">
            <Field
              label="Additional Requirements"
              icon="chat"
              htmlFor={fieldId("requirements")}
              optional
              error={errors.requirements?.message}
              errorId={errorId("requirements")}
            >
              <textarea
                id={fieldId("requirements")}
                rows={3}
                placeholder="Anything we should know — group type, pace, food preferences, add-ons."
                className={TEXTAREA_CLASS}
                aria-invalid={errors.requirements ? true : undefined}
                aria-describedby={
                  errors.requirements ? errorId("requirements") : undefined
                }
                {...register("requirements")}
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
                aria-describedby={
                  errors.consent ? errorId("consent") : undefined
                }
                {...register("consent")}
              />
              <span>
                I agree to be contacted by IndiaOnTrip about this enquiry and
                accept the Privacy Policy.
                <span className="ml-1 text-danger" aria-hidden="true">
                  *
                </span>
                <span className="sr-only">(required)</span>
              </span>
            </label>
            {errors.consent?.message ? (
              <FieldError
                id={errorId("consent")}
                message={errors.consent.message}
              />
            ) : null}
          </div>

          <div className="col-span-full mt-1 flex flex-col gap-3">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-btn bg-yellow font-sans text-[16px] font-bold text-deep transition-colors hover:bg-[#F0C800] disabled:opacity-60 max-b640:h-12 max-b640:text-[15px]"
            >
              {loading ? (
                <>
                  <Icon
                    name="loader"
                    size={19}
                    strokeWidth={2}
                    className="animate-spin"
                  />
                  Sending…
                </>
              ) : (
                <>
                  <Icon name="send" size={19} strokeWidth={2} />
                  {submitLabel}
                </>
              )}
            </button>

            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  track("whatsapp_click", {
                    source_page: sourcePage,
                    variant,
                    package_name: waPackage,
                  })
                }
                className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-btn border border-primary bg-white font-sans text-[16px] font-bold text-primary transition-colors hover:bg-tint max-b640:h-12 max-b640:text-[15px]"
              >
                <Icon name="whatsapp" size={19} strokeWidth={2} />
                Continue on WhatsApp
              </a>
            ) : (
              <div>
                <button
                  type="button"
                  disabled
                  className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-btn border border-field bg-white font-sans text-[16px] font-bold text-muted opacity-60 max-b640:h-12 max-b640:text-[15px]"
                >
                  <Icon name="whatsapp" size={19} strokeWidth={2} />
                  Continue on WhatsApp
                </button>
                <p className="mt-2 text-center text-[12.5px] text-muted">
                  WhatsApp number not configured yet
                </p>
              </div>
            )}
          </div>
        </div>

        <p className="mt-5 flex items-start gap-2 border-t border-line pt-4 text-[12.5px] leading-[1.6] text-muted max-b640:mt-3.5 max-b640:pt-3">
          <Icon
            name="lock"
            size={15}
            className="mt-0.5 shrink-0 text-primary"
          />
          No ID, address or payment details needed. We only use your details to
          respond to this enquiry.
        </p>
      </form>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

function SuccessPanel({
  leadId,
  phone,
  packageName,
}: {
  leadId: string | null;
  phone: string;
  packageName?: string;
}) {
  /**
   * The quiet version of the thank-you dialog, left behind on the page after
   * it is dismissed — so the confirmation survives a reload of the view and is
   * still announced to a screen reader that missed the dialog.
   */
  return (
    <div
      role="status"
      className="mt-5 rounded-btn border border-success/35 bg-[#EEF8F2] p-4"
    >
      <p className="flex items-start gap-2 text-[15px] font-bold text-success">
        <Icon name="checkcircle" size={19} className="mt-0.5 shrink-0" />
        Thank you! Your trip enquiry has been received.
      </p>
      <p className="mt-2 pl-7 text-[14px] leading-[1.6] text-body">
        Our travel team will contact you on {phone}
        {packageName ? ` with options for ${packageName}` : ""}.
      </p>
      {leadId ? (
        <p className="mt-2 pl-7 text-[12px] text-muted">Reference: {leadId}</p>
      ) : null}
      {EMAIL ? (
        <p className="mt-2 pl-7 text-[13px] leading-[1.6] text-muted">
          Anything to add? Email{" "}
          <a
            href={`mailto:${EMAIL}`}
            className="font-semibold text-primary underline-offset-2 hover:underline"
          >
            <EmailText email={EMAIL} />
          </a>
          {leadId ? " and quote your reference" : ""}.
        </p>
      ) : null}
    </div>
  );
}

function DemoPanel({ lead }: { lead: Lead }) {
  return (
    <div className="mt-5 rounded-btn border-2 border-dashed border-[#E0C64B] bg-[#FFF8D6] p-4">
      <p className="inline-flex items-center gap-2 rounded-full bg-[#5C4600] px-2.5 py-1 text-[11.5px] font-extrabold tracking-[0.06em] text-[#FFF8D6]">
        <Icon name="alert" size={14} strokeWidth={2} />
        DEMO MODE — NOT SENT
      </p>
      <p className="mt-3 text-[14px] leading-[1.65] text-[#5C4600]">
        No delivery channel is configured yet, so nothing was sent to anyone.
        Set{" "}
        <code className="rounded bg-white/70 px-1 py-0.5 text-[13px]">
          {isTestDeploy
            ? "NEXT_PUBLIC_WEB3FORMS_TEST_ACCESS_KEY"
            : "NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY"}
        </code>{" "}
        in the environment and rebuild to start emailing real enquiries — see{" "}
        <code className="rounded bg-white/70 px-1 py-0.5 text-[13px]">
          .env.example
        </code>{" "}
        for the WhatsApp and webhook channels too. Your details below have been
        kept in the form.
      </p>
      <details className="mt-3">
        <summary className="cursor-pointer text-[13px] font-bold text-[#5C4600]">
          View the payload that would have been sent
        </summary>
        <pre className="mt-2 max-h-64 overflow-auto rounded-btn bg-white/80 p-3 text-[12px] leading-[1.6] text-deep">
          {JSON.stringify(lead, null, 2)}
        </pre>
      </details>
    </div>
  );
}
