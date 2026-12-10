"use client";

import { useSearchParams } from "next/navigation";
import EnquiryForm, { type EnquiryFormVariant } from "./EnquiryForm";
import { allPackageOptions } from "./enquirySchema";
import type { DeparturesByPackage } from "@/data/departures";

/**
 * Reads `?package=` so a card that has no trip page of its own still lands the
 * visitor on a prefilled enquiry. Only values that exist in the select are
 * accepted, so the query string cannot inject arbitrary text.
 */
export default function ContactEnquiry({
  variant = "page",
  departures,
}: {
  /** `tab` drops the card frame, for use inside the contact page's tab panel. */
  variant?: EnquiryFormVariant;
  /** Open departures per package, built on the server by the page. */
  departures?: DeparturesByPackage;
}) {
  const params = useSearchParams();
  const requested = params.get("package") ?? "";
  const packageName = allPackageOptions.includes(requested) ? requested : "";

  return (
    <EnquiryForm
      variant={variant}
      packageName={packageName}
      departures={departures}
      sourcePage="/contact"
      uid="contact-page"
      submitLabel="Send My Trip Enquiry"
    />
  );
}
