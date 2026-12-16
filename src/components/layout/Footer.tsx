import Link from "next/link";
import Icon from "@/components/ui/Icon";
import BrandIcon from "@/components/ui/BrandIcon";
import EmailText from "@/components/ui/EmailText";
import Logo from "./Logo";
import {
  ADDRESS_LABEL,
  EMAIL,
  EMAIL_LABEL,
  PHONE,
  PHONE_LABEL,
  businessCredentials,
  businessHours,
  copyright,
  footerDestinations,
  quickLinks,
  socialLinks,
} from "@/data/site";
import { spitiPackages } from "@/data/packages";

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-4 font-display text-[15px] font-extrabold text-white max-b640:mb-2.5">{children}</h3>;
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="flex min-h-[30px] items-center text-[14px] text-white/72 transition-colors hover:text-yellow"
      >
        {children}
      </Link>
    </li>
  );
}

/**
 * Five columns: the brand blurb, then three link lists, then the contact
 * block — with the social icons moved down to the bottom bar, centred between
 * the copyright and the registration line.
 *
 * The Spiti column carries every package from the packages data, under its
 * `shortTitle` — "Winter Self-Drive", not "Spiti Valley 4x4 Winter Self-Drive
 * Expedition". The column heading already says Spiti Valley, so repeating it
 * six times reads as noise, and the full titles wrapped to two lines each,
 * which stopped the column scanning as a list. The fallback strips the
 * "Spiti Valley" prefix, so a package added without a `shortTitle` still
 * reads sensibly here, just possibly over two lines.
 *
 * Only the labels are short. Each `href` is whatever the data decided — a trip
 * page where one exists, the contact form with the full package name pre-filled
 * where it does not — so this list never points at a page that has not been
 * built, and an enquiry still arrives naming the trip in full.
 */
const spitiLinks = spitiPackages.map((pkg) => ({
  href: pkg.href,
  label: pkg.shortTitle ?? pkg.title.replace(/^Spiti Valley\s+/, ""),
}));

export default function Footer() {
  return (
    <footer className="mt-auto bg-deep text-white">
      <div className="container-page py-14 max-b640:py-7">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr_1.5fr] gap-x-8 gap-y-10 max-b1180:grid-cols-3 max-b640:grid-cols-2 max-b640:gap-x-5 max-b640:gap-y-5">
          <div className="max-b1180:col-span-3 max-b640:col-span-2">
            <Logo tone="dark" />
            <p className="mt-4 max-w-[340px] text-[14px] leading-[1.7] text-white/72 max-b1180:max-w-[560px] max-b640:mt-2.5 max-b640:leading-[1.55]">
              Curated group trips, self-drive expeditions and private journeys across the Himalaya and
              beyond — planned by a team that travels these routes.
            </p>
          </div>

          <div>
            <ColumnHeading>Company</ColumnHeading>
            <ul>
              {quickLinks.map((item) => (
                <FooterLink key={item.label} href={item.href}>
                  {item.label}
                </FooterLink>
              ))}
            </ul>
          </div>

          <div>
            <ColumnHeading>Spiti Valley Packages</ColumnHeading>
            <ul>
              {spitiLinks.map((pkg) => (
                <FooterLink key={pkg.label} href={pkg.href}>
                  {pkg.label}
                </FooterLink>
              ))}
              <FooterLink href="/spiti-valley">All packages</FooterLink>
            </ul>
          </div>

          <div>
            <ColumnHeading>Top Destinations</ColumnHeading>
            <ul>
              {footerDestinations.map((item) => (
                <FooterLink key={item.label} href={item.href}>
                  {item.label}
                </FooterLink>
              ))}
            </ul>
          </div>

          <div>
            <ColumnHeading>Contact Us</ColumnHeading>
            <ul className="space-y-2.5 text-[14px] text-white/72 max-b640:space-y-2">
              <li className="flex items-start gap-2.5">
                <Icon name="pin" size={17} className="mt-0.5 shrink-0 text-yellow" />
                <span>{ADDRESS_LABEL}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="phone" size={17} className="mt-0.5 shrink-0 text-yellow" />
                {PHONE ? (
                  <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="transition-colors hover:text-yellow">
                    {PHONE_LABEL}
                  </a>
                ) : (
                  <span>{PHONE_LABEL}</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="mail" size={17} className="mt-0.5 shrink-0 text-yellow" />
                {EMAIL ? (
                  <a href={`mailto:${EMAIL}`} className="whitespace-nowrap transition-colors hover:text-yellow max-b640:whitespace-normal">
                    <EmailText email={EMAIL_LABEL} />
                  </a>
                ) : (
                  <span>{EMAIL_LABEL}</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="clock" size={17} className="mt-0.5 shrink-0 text-yellow" />
                <span>{businessHours.short}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/14">
        <div className="container-page grid grid-cols-3 items-center gap-x-6 gap-y-4 py-5 text-[13px] text-white/65 max-b900:grid-cols-1 max-b900:justify-items-center max-b900:text-center max-b640:py-4 max-b640:text-[12.5px]">
          <p className="max-b900:order-2">{copyright}</p>

          <ul className="flex justify-center gap-2.5 max-b900:order-1">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} — opens in a new tab`}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/12 text-white transition-colors hover:bg-yellow hover:text-deep"
                >
                  <BrandIcon name={social.icon} size={19} />
                </a>
              </li>
            ))}
          </ul>

          <p className="text-right max-b900:order-3 max-b900:text-center">{businessCredentials}</p>
        </div>
      </div>
    </footer>
  );
}
