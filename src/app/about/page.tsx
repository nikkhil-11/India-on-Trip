import type { Metadata } from "next";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import PhotoSlot from "@/components/ui/PhotoSlot";
import SectionHeading from "@/components/ui/SectionHeading";
import PageBanner from "@/components/layout/PageBanner";
import WhyTravel from "@/components/home/WhyTravel";
import Recognitions from "@/components/home/Recognitions";
import {
  aboutCta,
  aboutPage,
  coreValues,
  expertise,
  missionVision,
  story,
} from "@/data/about";
import {
  ADDRESS,
  EMAIL,
  EMAIL_LABEL,
  PHONE,
  PHONE_LABEL,
  site,
} from "@/data/site";
import EmailText from "@/components/ui/EmailText";

export const metadata: Metadata = {
  title: "About Us — Who We Are",
  description:
    "IndiaOnTrip runs group trips, 4x4 self-drive expeditions and private journeys through Spiti Valley, Himachal and the rest of India. How we plan them, and who you deal with.",
  alternates: { canonical: "/about" },
  openGraph: {
    url: "/about",
    title: `About Us | ${site.name}`,
    description:
      "How IndiaOnTrip plans Himalayan trips, what we commit to, and who you actually talk to.",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        current="About Us"
        tone="photo"
        image="/images/hero/spiti-key-monastery-mist.webp"
        imageAlt="Key Monastery above the Spiti river, seen through morning mist"
        eyebrow={aboutPage.eyebrow}
        title={aboutPage.title}
        lede={aboutPage.lede}
      >
        <div className="flex flex-wrap gap-3">
          <Button
            href="/spiti-valley"
            variant="primary"
            size="lg"
            iconRight="arrow"
          >
            See Our Trips
          </Button>
          <Button href="/contact" variant="ghost" size="lg">
            Talk to the Team
          </Button>
        </div>
      </PageBanner>

      {/* Mission and vision, side by side. */}
      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we are for"
            title="Mission and vision"
            subtitle="Two statements about how the trips are run, rather than about how big the company is."
          />

          <ul className="mt-10 grid gap-6 max-b640:mt-7 max-b640:gap-4 b900:grid-cols-2">
            {missionVision.map((item) => (
              <li
                key={item.label}
                className="rounded-panel border border-line bg-white p-7 shadow-card max-b640:p-5"
              >
                <span
                  className="grid h-12 w-12 place-items-center rounded-btn bg-tint text-primary"
                  aria-hidden="true"
                >
                  <Icon name={item.icon} size={23} />
                </span>
                <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.1em] text-muted">
                  {item.label}
                </p>
                <h3 className="mt-1.5 font-display text-[21px] font-extrabold leading-[1.25] text-deep max-b640:text-[18px]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.7] text-muted max-b640:text-[14.5px]">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Core values. */}
      <section className="section-y bg-light">
        <div className="container-page">
          <SectionHeading
            eyebrow="How we work"
            title="What we hold ourselves to"
            subtitle="Six commitments, each one something the trips already do — not an aspiration dressed up as a fact."
            align="center"
          />

          <ul className="mt-12 grid gap-5 max-b640:mt-6 max-b640:gap-3 b640:grid-cols-2 b1100:grid-cols-3">
            {coreValues.map((value) => (
              <li
                key={value.title}
                className="card-lift h-full rounded-card border border-line bg-white p-6 shadow-card max-b640:p-4"
              >
                <span
                  className="grid h-11 w-11 place-items-center rounded-btn bg-tint text-primary"
                  aria-hidden="true"
                >
                  <Icon name={value.icon} size={21} />
                </span>
                <h3 className="mt-4 font-display text-[17px] font-extrabold leading-[1.3] text-deep">
                  {value.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.7] text-muted">
                  {value.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Our story, with the photo rail beside it. */}
      <section className="section-y">
        <div className="container-page grid items-start gap-12 max-b640:gap-5 b1100:grid-cols-[minmax(0,1fr)_440px] b1100:gap-14">
          <div className="min-w-0">
            <p className="t-eyebrow">{story.eyebrow}</p>
            <h2 className="t-h2 mt-3 max-b640:mt-2">{story.title}</h2>

            <div className="mt-5 max-w-[66ch] space-y-4 max-b640:mt-4">
              {story.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[16.5px] leading-[1.75] text-body max-b640:text-[15px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-9 grid gap-4 max-b640:mt-7 max-b640:gap-3 b520:grid-cols-2 ">
              {story.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-card border border-line bg-light p-4 text-center"
                >
                  <dd className="font-display text-[22px] font-extrabold leading-[1.2] text-deep max-b640:text-[18px]">
                    {stat.value}
                  </dd>
                  <dt className="mt-1.5 text-[12px] font-bold uppercase tracking-[0.07em] text-muted">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>

            <p className="mt-4 flex items-start gap-2.5 rounded-card border-2 border-dashed border-[#E0C64B] bg-[#FFF8D6] p-4 text-[13.5px] leading-[1.65] text-[#5C4600]">
              <Icon name="alert" size={17} className="mt-0.5 shrink-0" />
              <span>
                Three of the four figures above are bracketed on purpose. A
                traveller count and a founding year are the easiest things on an
                About page to invent and the easiest to check, so they wait on
                the owner rather than being filled in with something plausible.
              </span>
            </p>
          </div>

          {/* Two photos, stacked. Fixed heights so the SVG photography is not
              asked for at a different width on every screen. */}
          <div className="min-w-0 space-y-5 max-b640:space-y-3">
            <figure className="relative h-[280px] overflow-hidden rounded-panel shadow-card max-b640:h-[210px]">
              <PhotoSlot
                src="/images/hero/spiti-4x4-convoy.webp"
                alt="A convoy of 4x4 SUVs on the snow beside Chicham bridge in Spiti"
                sizes="(max-width: 1100px) 100vw, 440px"
                hideLabel
              />
            </figure>
            <figure className="relative h-[280px] overflow-hidden rounded-panel shadow-card max-b640:h-[210px]">
              <PhotoSlot
                src="/images/hero/himachal-snow-village.webp"
                alt="Snow-covered wooden houses and deodar forest in a Himachal valley"
                sizes="(max-width: 1100px) 100vw, 440px"
                hideLabel
              />
            </figure>

            <div className="rounded-panel border border-line bg-white p-6 shadow-card max-b640:p-4">
              <h3 className="font-display text-[17px] font-extrabold leading-[1.3] text-deep">
                Where to find us
              </h3>
              <ul className="mt-4 space-y-3.5 text-[14.5px] leading-[1.6] text-body">
                <li className="flex items-start gap-3">
                  <Icon
                    name="pin"
                    size={18}
                    className="mt-0.5 shrink-0 text-primary"
                  />
                  <span>{ADDRESS}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Icon
                    name="phone"
                    size={18}
                    className="mt-0.5 shrink-0 text-primary"
                  />
                  {PHONE ? (
                    <a
                      href={`tel:${PHONE.replace(/\s/g, "")}`}
                      className="font-semibold transition-colors hover:text-primary"
                    >
                      {PHONE_LABEL}
                    </a>
                  ) : (
                    <span>{PHONE_LABEL}</span>
                  )}
                </li>
                <li className="flex items-start gap-3">
                  <Icon
                    name="mail"
                    size={18}
                    className="mt-0.5 shrink-0 text-primary"
                  />
                  {EMAIL ? (
                    <a
                      href={`mailto:${EMAIL}`}
                      className="break-words font-semibold transition-colors hover:text-primary"
                    >
                      <EmailText email={EMAIL_LABEL} />
                    </a>
                  ) : (
                    <span>{EMAIL_LABEL}</span>
                  )}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Who you deal with. */}
      <section className="section-y bg-light">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our team"
            title="Who you actually deal with"
            subtitle="Four roles, described by what they do on your trip. Named profiles are still to be written."
          />

          <ul className="mt-10 grid gap-5 max-b640:mt-7 max-b640:gap-3 b640:grid-cols-2 b1100:grid-cols-4">
            {expertise.map((role) => (
              <li
                key={role.title}
                className="h-full rounded-card border border-line bg-white p-6 shadow-card max-b640:p-4"
              >
                <span
                  className="grid h-11 w-11 place-items-center rounded-btn bg-deep text-yellow"
                  aria-hidden="true"
                >
                  <Icon name={role.icon} size={21} />
                </span>
                <h3 className="mt-4 font-display text-[16.5px] font-extrabold leading-[1.3] text-deep">
                  {role.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.7] text-muted">
                  {role.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why choose us — the same six reasons the homepage gives, from the
          same data, so the two can never say different things. */}
      <WhyTravel />

      {/* Registrations and listings, stated as registrations rather than
          awards. Reused from the homepage for the same reason. */}
      <Recognitions />

      {/* Closing CTA. */}
      <section className="bg-deep py-16 max-b640:py-7">
        <div className="container-page flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
          <div className="max-w-[640px]">
            <h2 className="t-h2 !text-white">{aboutCta.title}</h2>
            <p className="mt-3 text-[16.5px] leading-[1.65] text-white/80 max-b640:mt-2 max-b640:text-[15px]">
              {aboutCta.text}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              href="/contact#enquiry"
              variant="primary"
              size="lg"
              iconRight="arrow"
            >
              Send an Enquiry
            </Button>
            <Button href="/spiti-valley" variant="outlineLight" size="lg">
              Browse Spiti Trips
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
