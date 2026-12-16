import Image from "next/image";

import SectionHeading from "@/components/ui/SectionHeading";
import { recognitions } from "@/data/site";

/**
 * Registrations shown with the issuing authority's own logo. The wording
 * stays factual — a registration is never presented as an award.
 */
export default function Recognitions() {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading
          eyebrow="Verified Business"
          title="Our Recognitions"
          subtitle="Government registrations, shown exactly as they are."
          align="center"
        />

        <ul className="mx-auto mt-12 grid max-w-[640px] grid-cols-2 gap-5 max-b640:mt-6 max-b640:gap-3">
          {recognitions.map((item) => (
            <li
              key={item.title}
              className="rounded-card border border-line bg-white p-5 text-center shadow-card max-b640:p-3"
            >
              <span className="grid h-[72px] place-items-center max-b640:h-[60px]">
                <Image
                  src={item.logo}
                  alt={item.logoAlt}
                  width={240}
                  height={72}
                  className={`object-contain ${item.logoClass}`}
                />
              </span>
              <h3 className="mt-4 font-display text-[15px] font-extrabold leading-[1.35] text-deep max-b640:mt-2.5">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-muted">
                {item.kind}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
