import clsx from "clsx";
import Icon, { type IconName } from "@/components/ui/Icon";

/**
 * The field primitives both forms on the site share.
 *
 * Pulled out of `EnquiryForm` when the contact page gained a second form, so
 * the two cannot drift apart on label weight, error styling or the input
 * height — and so the iOS note below is stated once rather than rediscovered.
 */

/*
  `max-b640:text-[16px]` is not a sizing choice. iOS Safari zooms the whole
  page in when a focused field's text is under 16px, and the page is left
  scrolled sideways afterwards — so phones get exactly 16px here while the
  desktop form keeps its 15px.
*/
export const INPUT_CLASS =
  "h-[50px] w-full rounded-btn border-[1.5px] border-field bg-white px-3.5 text-[15px] text-body outline-none transition-[border-color,box-shadow] focus:border-primary focus:shadow-ring aria-invalid:border-danger max-b640:h-[46px] max-b640:text-[16px]";

/**
 * The same class with the fixed heights taken out rather than overridden —
 * a second `h-*` in the string only wins if Tailwind happens to emit it later,
 * which is not something to rely on. Phones get a shorter box: 104px is five
 * empty lines of a message nobody has typed yet, and the field grows as they
 * do.
 */
export const TEXTAREA_CLASS = clsx(
  INPUT_CLASS.replace("h-[50px] ", "").replace(" max-b640:h-[46px]", ""),
  "h-auto min-h-[104px] resize-y py-3 leading-[1.6] max-b640:min-h-[84px]",
);

export function Field({
  label,
  icon,
  htmlFor,
  required = false,
  optional = false,
  hint,
  hintId,
  error,
  errorId,
  children,
}: {
  label: string;
  icon: IconName;
  htmlFor: string;
  required?: boolean;
  optional?: boolean;
  /** Help text under the field, e.g. an expected format. */
  hint?: string;
  hintId?: string;
  error?: string;
  errorId?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={htmlFor}
        className="mb-1.5 flex items-center gap-1.5 text-[13px] font-bold text-deep max-b640:mb-1"
      >
        <Icon name={icon} size={15} strokeWidth={2} className="text-primary" />
        {label}
        {required ? (
          <>
            <span className="text-danger" aria-hidden="true">
              *
            </span>
            <span className="sr-only">(required)</span>
          </>
        ) : null}
        {optional ? <span className="font-medium text-muted">(optional)</span> : null}
      </label>
      {children}
      {hint && hintId ? (
        <p id={hintId} className="mt-1.5 text-[12.5px] leading-[1.5] text-muted">
          {hint}
        </p>
      ) : null}
      {error && errorId ? <FieldError id={errorId} message={error} /> : null}
    </div>
  );
}

export function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p
      id={id}
      className="mt-1.5 flex items-start gap-1.5 text-[12.5px] font-semibold text-danger"
    >
      <Icon name="alert" size={14} className="mt-0.5 shrink-0" />
      {message}
    </p>
  );
}
