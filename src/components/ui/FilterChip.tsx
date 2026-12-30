import clsx from "clsx";

/**
 * A toggle chip for the listing filters (Spiti packages, weekend trips).
 * `aria-pressed` carries the state, so the chip reads as a toggle button.
 */
export default function FilterChip({
  label,
  pressed,
  onClick,
}: {
  label: React.ReactNode;
  pressed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      className={clsx(
        "inline-flex h-11 items-center gap-2 rounded-full border px-4 text-[14px] font-bold transition-colors",
        pressed
          ? "border-primary bg-primary text-white"
          : "border-field bg-white text-body hover:border-primary hover:text-primary",
      )}
    >
      {label}
    </button>
  );
}
