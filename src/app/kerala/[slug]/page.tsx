import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TripPageView, { tripMetadata } from "@/components/trip/TripPageView";
import { getTrip, tripSlugsUnder } from "@/data/trips";

const BASE_PATH = "/kerala";

export function generateStaticParams() {
  return tripSlugsUnder(BASE_PATH).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/kerala/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const trip = getTrip(slug);
  if (!trip || trip.destinationHref !== BASE_PATH) return { title: "Trip not found" };
  return tripMetadata(trip);
}

export default async function KeralaTripPage({ params }: PageProps<"/kerala/[slug]">) {
  const { slug } = await params;
  const trip = getTrip(slug);
  // A Spiti slug under /kerala is a 404, not a second copy of the page.
  if (!trip || trip.destinationHref !== BASE_PATH) notFound();

  return <TripPageView trip={trip} />;
}
