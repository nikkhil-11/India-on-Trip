"use client";

import { useEffect, useRef } from "react";
import Icon from "@/components/ui/Icon";

/**
 * The confirmation shown after an enquiry is sent.
 *
 * It replaces the old behaviour of opening WhatsApp for the traveller: the
 * header, the floating button and the booking panel all have their own
 * WhatsApp CTA, so the form no longer sends anyone out of the page it was
 * filled in on. The enquiry is already delivered by the time this appears —
 * nothing here is a step the traveller still has to take.
 *
 * Native <dialog> like `EnquiryModal`, so the browser provides the focus trap,
 * Escape handling and the backdrop. It stacks correctly above the enquiry
 * modal on trip pages, where this form is itself inside a dialog.
 */
export default function ThankYouModal({
  open,
  onClose,
  name,
  phone,
  packageName,
  leadId,
}: {
  open: boolean;
  onClose: () => void;
  /** Full name as typed; only the first word is used. */
  name?: string;
  phone: string;
  packageName?: string;
  leadId?: string | null;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const firstName = (name ?? "").trim().split(/\s+/)[0] ?? "";

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      aria-labelledby="thankyou-heading"
      className="sheet m-auto w-[min(440px,92vw)] overflow-hidden rounded-panel bg-white p-0 text-center backdrop:bg-deep/60 max-b640:bottom-0 max-b640:left-0 max-b640:right-0 max-b640:top-auto max-b640:m-0 max-b640:w-full max-b640:max-w-none max-b640:rounded-b-none"
    >
      <div className="p-7 max-b640:p-5">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#EEF8F2] text-success">
          <Icon name="checkcircle" size={34} strokeWidth={2} />
        </span>

        <h2
          id="thankyou-heading"
          className="mt-4 font-display text-[25px] font-extrabold leading-[1.2] text-deep max-b640:text-[21px]"
        >
          {firstName ? `Thank you, ${firstName}!` : "Thank you!"}
        </h2>

        <p className="mt-2.5 text-[14.5px] leading-[1.65] text-body max-b640:text-[13.5px]">
          Your enquiry has reached our travel team
          {packageName ? (
            <>
              {" "}
              for <span className="font-semibold text-deep">{packageName}</span>
            </>
          ) : null}
          . We will get back to you shortly on{" "}
          <span className="whitespace-nowrap font-semibold text-deep">{phone}</span> with
          the day-wise plan, availability and the complete cost.
        </p>

        <p className="mt-3 text-[13.5px] leading-[1.6] text-muted max-b640:text-[13px]">
          Do keep an eye on WhatsApp — that is usually where we reply first.
        </p>

        {leadId ? (
          <p className="mt-3 text-[12px] text-muted">Reference: {leadId}</p>
        ) : null}

        <button
          type="button"
          onClick={onClose}
          autoFocus
          className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-btn bg-primary font-sans text-[15px] font-bold text-white transition-opacity hover:opacity-90"
        >
          Done
        </button>
      </div>
    </dialog>
  );
}
