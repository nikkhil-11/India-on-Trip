import type { MetadataRoute } from "next";
import { trips } from "@/data/trips";
import { tripPath } from "@/lib/trip";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/spiti-valley`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/kerala`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/contact`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/payments`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${site.url}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/terms-conditions`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/cancellation-policy`, changeFrequency: "yearly", priority: 0.4 },
  ];

  const tripRoutes: MetadataRoute.Sitemap = trips.map((trip) => ({
    url: `${site.url}${tripPath(trip)}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...tripRoutes];
}
