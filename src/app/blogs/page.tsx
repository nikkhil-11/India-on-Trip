import type { Metadata } from "next";
import PageBanner from "@/components/layout/PageBanner";
import BlogListing from "@/components/blog/BlogListing";
import { blogPage, blogPosts } from "@/data/blog";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: blogPage.metaTitle,
  description: blogPage.metaDescription,
  alternates: { canonical: "/blogs" },
  openGraph: {
    url: "/blogs",
    title: `${blogPage.metaTitle} | ${site.name}`,
    description: blogPage.metaDescription,
  },
};

/**
 * The index is a `Blog` with its posts as an `ItemList`, which is what lets a
 * search engine treat the page as a listing rather than one long document.
 *
 * `datePublished` is absent throughout, because the posts carry no date — see
 * the note at the top of `data/blog.ts`. An omitted date costs us a rich
 * result; an invented one would be a false claim in structured data, which is
 * the worse of the two.
 */
const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${site.url}/blogs`,
  url: `${site.url}/blogs`,
  name: blogPage.metaTitle,
  description: blogPage.metaDescription,
  inLanguage: "en-IN",
  publisher: { "@type": "TravelAgency", name: site.name, url: site.url },
  blogPost: blogPosts.map((post) => ({
    "@type": "BlogPosting",
    "@id": `${site.url}/blogs/${post.slug}`,
    url: `${site.url}/blogs/${post.slug}`,
    headline: post.title,
    description: post.excerpt,
    author: { "@type": "Organization", name: site.name },
    ...(post.date ? { datePublished: post.date } : {}),
  })),
};

export default function BlogsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />

      <PageBanner
        current="Our Blogs"
        eyebrow={blogPage.eyebrow}
        title={blogPage.title}
        lede={blogPage.lede}
      />

      <div className="container-page section-y">
        <BlogListing posts={blogPosts} />
      </div>
    </>
  );
}
