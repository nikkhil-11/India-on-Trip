import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostView from "@/components/blog/BlogPostView";
import { blogCategoriesById, blogPosts, getBlogPost } from "@/data/blog";
import { site } from "@/data/site";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Article not found" };

  const title = post.metaTitle ?? post.title;
  const description = post.metaDescription ?? post.excerpt;

  return {
    title,
    description,
    alternates: { canonical: `/blogs/${post.slug}` },
    openGraph: {
      type: "article",
      url: `/blogs/${post.slug}`,
      title: `${title} | ${site.name}`,
      description,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blogs/[slug]">) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const category = blogCategoriesById[post.categoryId];

  /*
    As on the index, `datePublished` appears only where a post carries a date.
    `articleSection` is the category, which is the one piece of taxonomy this
    site has and the only one worth declaring.
  */
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${site.url}/blogs/${post.slug}`,
    url: `${site.url}/blogs/${post.slug}`,
    headline: post.title,
    description: post.metaDescription ?? post.excerpt,
    inLanguage: "en-IN",
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "TravelAgency", name: site.name, url: site.url },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${site.url}/blogs/${post.slug}` },
    isPartOf: { "@type": "Blog", "@id": `${site.url}/blogs` },
    ...(category ? { articleSection: category.label } : {}),
    ...(post.date ? { datePublished: post.date } : {}),
    ...(post.image ? { image: `${site.url}${post.image}` } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <BlogPostView post={post} />
    </>
  );
}
