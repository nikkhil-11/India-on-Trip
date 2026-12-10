import type { Metadata } from "next";
import LegalDoc from "@/components/legal/LegalDoc";
import { cancellationPolicy } from "@/data/legal";
import { site } from "@/data/site";

const doc = cancellationPolicy;

export const metadata: Metadata = {
  title: doc.metaTitle,
  description: doc.metaDescription,
  alternates: { canonical: doc.href },
  openGraph: {
    url: doc.href,
    title: `${doc.metaTitle} | ${site.name}`,
    description: doc.metaDescription,
  },
};

export default function Page() {
  return <LegalDoc doc={doc} />;
}
