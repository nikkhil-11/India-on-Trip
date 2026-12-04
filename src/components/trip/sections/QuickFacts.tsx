import FactCard from "@/components/cards/FactCard";
import Icon from "@/components/ui/Icon";
import type { Trip } from "@/types/trip";

export function QuickFacts({ facts }: { facts: Trip["facts"] }) {
  return (
    <section aria-label="Quick facts" className="mt-8 max-b640:mt-6">
      <div className="grid gap-4 max-b640:gap-2.5 [grid-template-columns:repeat(auto-fit,minmax(150px,1fr))] max-b640:[grid-template-columns:repeat(auto-fit,minmax(136px,1fr))]">
        {facts.map((fact) => (
          <FactCard
            key={fact.label}
            icon={fact.icon}
            label={fact.label}
            value={fact.value}
          />
        ))}
      </div>
    </section>
  );
}

export function IncludedStrip({ items }: { items: Trip["includedStrip"] }) {
  return (
    <section
      aria-labelledby="included-strip-heading"
      className="mt-8 rounded-panel bg-light p-5 max-b640:mt-6 max-b640:p-4"
    >
      <h2
        id="included-strip-heading"
        className="font-display text-[15px] font-extrabold text-deep"
      >
        What&apos;s included
      </h2>

      {/*
        Content-sized pills rather than five equal columns: `grid-cols-5` gave
        every pill the same width, and the longest label ("Explorations")
        overflowed its own box. Wrapping flex lets each pill take the width its
        label needs and drop to a second row when they stop fitting, so no
        future label can break the strip either.

        Mobile keeps the swipe rail: no wrapping, pills hold their width and the
        row scrolls.
      */}
      <ul className="mt-4 flex gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden b640:flex-wrap b640:overflow-visible">
        {items.map((item) => (
          <li
            key={item.label}
            className="flex shrink-0 items-center gap-2.5 rounded-btn bg-white px-3.5 py-3"
          >
            <span
              className="grid h-9 w-9 shrink-0 place-items-center rounded-btn bg-tint text-primary"
              aria-hidden="true"
            >
              <Icon name={item.icon} size={18} />
            </span>
            <span className="text-[13.5px] font-bold text-deep">
              {item.label}
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-3 text-[12.5px] text-muted">
        Exact inclusions are listed below — anything unconfirmed is marked.
      </p>
    </section>
  );
}
