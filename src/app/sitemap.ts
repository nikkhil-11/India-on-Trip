import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { trips } from "@/data/trips";
import { tripPath } from "@/lib/trip";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/spiti-valley`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/kerala`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/himachal`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/weekend-trips`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/blogs`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${site.url}/contact`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/payments`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${site.url}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/terms-conditions`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/cancellation-policy`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${site.url}/photo-credits`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const tripRoutes: MetadataRoute.Sitemap = trips.map((trip) => ({
    url: `${site.url}${tripPath(trip)}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  /*
    Articles carry no publication date (see `data/blog.ts`), so no `lastModified`
    is emitted for them either — an invented one here would be the same false
    claim as an invented byline, just somewhere a reader cannot see it.
  */
  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${site.url}/blogs/${post.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...blogRoutes, ...tripRoutes];
}
