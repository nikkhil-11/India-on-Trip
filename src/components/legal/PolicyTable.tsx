import Icon from "@/components/ui/Icon";

export type PolicyTableProps = {
  columns: string[];
  rows: string[][];
  note?: string;
  /** Labels the table for a screen reader when it has no visible caption. */
  label?: string;
};

/**
 * A policy table that survives a phone.
 *
 * Above 640px it is an ordinary `<table>` with a tinted header. Below it, a
 * four-column refund grid cannot be made to fit without either a side-scroll
 * or 9px type, so the same rows are re-rendered as stacked cards — each one
 * carrying its own column labels. Both are in the DOM, but each is switched off
 * with `display: none` rather than opacity or a visual-only class, so only the
 * one on screen is in the accessibility tree and a screen reader never reads
 * the figures twice.
 */
export default function PolicyTable({ columns, rows, note, label }: PolicyTableProps) {
  return (
    <div className="mt-4">
      {/* Desktop / tablet: a real table. */}
      <div className="overflow-hidden rounded-card border border-line max-b640:hidden">
        <table className="w-full border-collapse text-left">
          {label ? <caption className="sr-only">{label}</caption> : null}
          <thead>
            <tr className="bg-light">
              {columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="px-4 py-3 font-display text-[13px] font-extrabold uppercase tracking-[0.06em] text-deep"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={row.join("|")} className={rowIndex % 2 === 1 ? "bg-light/45" : undefined}>
                {row.map((cell, cellIndex) => (
                  <td
                    key={`${cellIndex}-${cell}`}
                    className={
                      cellIndex === 0
                        ? "border-t border-line px-4 py-3 align-top text-[14.5px] font-semibold text-deep"
                        : "border-t border-line px-4 py-3 align-top text-[14.5px] text-body"
                    }
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phones: one card per row, each cell labelled. */}
      <ul className="hidden space-y-3 max-b640:block">
        {rows.map((row) => (
          <li key={row.join("|")} className="rounded-card border border-line bg-white p-4 shadow-card">
            <p className="font-display text-[15px] font-extrabold leading-[1.35] text-deep">{row[0]}</p>
            <dl className="mt-2.5 space-y-1.5">
              {row.slice(1).map((cell, index) => (
                <div key={`${index}-${cell}`} className="flex flex-wrap items-baseline gap-x-2">
                  <dt className="text-[12px] font-bold uppercase tracking-[0.06em] text-muted">
                    {columns[index + 1]}
                  </dt>
                  <dd className="text-[14.5px] font-semibold text-body">{cell}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>

      {note ? (
        <p className="mt-3 flex items-start gap-2 text-[13.5px] leading-[1.65] text-muted">
          <Icon name="info" size={16} className="mt-0.5 shrink-0 text-primary" />
          <span>{note}</span>
        </p>
      ) : null}
    </div>
  );
}
