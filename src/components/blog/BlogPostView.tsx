import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import PageBanner from "@/components/layout/PageBanner";
import ProseBlocks from "@/components/prose/ProseBlocks";
import BlogCard from "./BlogCard";
import { blogCategoriesById, relatedBlogPosts } from "@/data/blog";
import { dayMonthYear } from "@/lib/date";
import type { BlogPost } from "@/types/blog";

/**
 * An article page.
 *
 * Shares its spine with the policy pages — the same sticky contents rail, the
 * same numbered sections, the same 72ch measure and the same `ProseBlocks`
 * renderer — because both are long-form reading and there is no reason for an
 * article's tables and callouts to look different from a policy's.
 *
 * What it adds is the three things an article needs and a policy does not: a
 * byline strip, the sources the facts were taken from, and a way on to the
 * next piece.
 */
export default function BlogPostView({ post }: { post: BlogPost }) {
  const category = blogCategoriesById[post.categoryId];
  const related = relatedBlogPosts(post.slug);

  return (
    <>
      <PageBanner
        crumbs={[{ label: "Our Blogs", href: "/blogs" }]}
        current={post.title}
        eyebrow={category?.label}
        title={post.heading ?? post.title}
        lede={post.excerpt}
        tone={post.image ? "photo" : "solid"}
        image={post.image}
        imageAlt={post.imageAlt}
        meta={
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <li className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-2 text-[13px] font-semibold text-white/85">
              <Icon name="clock" size={16} strokeWidth={2} className="text-yellow" />
              {post.readMinutes} min read
            </li>
            {/* Only when the post actually carries a date — see data/blog.ts. */}
            {post.date ? (
              <li className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-2 text-[13px] font-semibold text-white/85">
                <Icon name="calendar" size={16} strokeWidth={2} className="text-yellow" />
                <time dateTime={post.date}>{dayMonthYear(post.date)}</time>
              </li>
            ) : null}
            <li className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-2 text-[13px] font-semibold text-white/85">
              <Icon name="users" size={16} strokeWidth={2} className="text-yellow" />
              By the IndiaOnTrip team
            </li>
          </ul>
        }
      />

      <div className="container-page section-y">
        <div className="grid gap-12 max-b640:gap-5 b1100:grid-cols-[260px_minmax(0,1fr)] b1100:gap-14">
          {/* Contents, twice over — the sticky rail on wide screens, a
              collapsed disclosure on narrow ones, so a long article does not
              push its own first paragraph off a phone. Only one is ever
              displayed, so only one is in the accessibility tree. */}
          <div className="b1100:sticky b1100:top-[calc(var(--chrome-h)+24px)] b1100:self-start">
            <nav aria-label={`Contents of ${post.title}`} className="hidden b1100:block">
              <h2 className="mb-3 font-display text-[13px] font-extrabold uppercase tracking-[0.1em] text-muted">
                In this article
              </h2>
              <TocList post={post} />

              <Link
                href="/blogs"
                className="mt-5 inline-flex min-h-11 items-center gap-2 text-[14px] font-bold text-primary transition-colors hover:text-deep"
              >
                <Icon name="arrow" size={17} strokeWidth={2} className="rotate-180" />
                All articles
              </Link>
            </nav>

            <nav aria-label={`Contents of ${post.title}`} className="b1100:hidden">
              <details className="rounded-card border border-line bg-light p-4">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-display text-[15px] font-extrabold text-deep [&::-webkit-details-marker]:hidden">
                  In this article
                  <span className="text-[13px] font-semibold text-muted">
                    {post.sections.length} sections
                  </span>
                </summary>
                <div className="mt-3 border-t border-line pt-3">
                  <TocList post={post} />
                </div>
              </details>
            </nav>
          </div>

          <article className="min-w-0">
            {/* Preflight strips the default paragraph margin, so consecutive
                intro paragraphs need the gap putting back explicitly — without
                it a two-paragraph intro reads as one run-on block. */}
            <div className="max-w-[72ch] space-y-4">
              {post.intro.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[17.5px] leading-[1.75] text-body first:font-medium max-b640:text-[15.5px] max-b640:leading-[1.7]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {post.sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className="mt-11 scroll-mt-[calc(var(--chrome-h)+24px)] max-b640:mt-6"
              >
                <h2 className="flex gap-3 font-display text-[22px] font-extrabold leading-[1.25] text-deep max-b640:gap-2.5 max-b640:text-[19px]">
                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-btn bg-tint font-sans text-[14px] font-extrabold tabular-nums text-primary max-b640:h-7 max-b640:w-7 max-b640:text-[13px]"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{section.title}</span>
                </h2>

                <ProseBlocks
                  blocks={section.blocks}
                  label={section.title}
                  className="mt-4 max-w-[72ch] max-b640:mt-3"
                />
              </section>
            ))}

            {/* Where the facts came from. An article that restates an itinerary
                should send the reader to the itinerary rather than become a
                second copy of it that can drift from it. */}
            {post.sources && post.sources.length > 0 ? (
              <section className="mt-12 rounded-panel border border-line bg-light p-6 max-b640:mt-6 max-b640:p-4">
                <h2 className="font-display text-[15px] font-extrabold leading-[1.3] text-deep">
                  Everything above is taken from
                </h2>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-muted">
                  The pages below are the authoritative version. Where they and this article ever
                  disagree, they are right.
                </p>
                <ul className="mt-4 space-y-1">
                  {post.sources.map((source) => (
                    <li key={source.href}>
                      <Link
                        href={source.href}
                        className="flex min-h-11 items-start gap-2.5 text-[14.5px] font-semibold leading-[1.5] text-primary transition-colors hover:text-deep"
                      >
                        <Icon name="document" size={17} className="mt-[13px] shrink-0" />
                        <span className="self-center">{source.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {/* Closing CTA. */}
            <section className="mt-10 rounded-panel bg-deep p-7 max-b640:mt-6 max-b640:p-5">
              <h2 className="font-display text-[22px] font-extrabold leading-[1.25] !text-white max-b640:text-[19px]">
                {post.cta?.title ?? "Planning this trip?"}
              </h2>
              <p className="mt-2.5 max-w-[60ch] text-[15.5px] leading-[1.7] text-white/80 max-b640:text-[14.5px]">
                {post.cta?.text ??
                  "Tell us your dates and how many of you are travelling, and we will come back with the itinerary, the inclusions and the full cost in writing."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3 max-b640:mt-5">
                <Button
                  href={post.cta?.href ?? "/contact"}
                  variant="primary"
                  size="md"
                  iconRight="arrow"
                >
                  {post.cta?.label ?? "Talk to the team"}
                </Button>
                <Button href="/spiti-valley" variant="outlineLight" size="md">
                  Browse the trips
                </Button>
              </div>
            </section>
          </article>
        </div>
      </div>

      {/* Next reads. */}
      {related.length > 0 ? (
        <section className="bg-light section-y-sm">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
              <h2 className="t-h2">Keep reading</h2>
              <Link
                href="/blogs"
                className="inline-flex min-h-11 items-center gap-2 text-[15px] font-bold text-primary transition-colors hover:text-deep"
              >
                All articles
                <Icon name="arrow" size={18} strokeWidth={2} />
              </Link>
            </div>

            {/* Three fills the desktop row; on a phone those same three stack
                into 1,462px — nearly two screens of scrolling past the end of
                the article — so the third is dropped below 760px, where the
                grid is a single column anyway. It is a way on to the next
                piece, not part of the article, so losing one on a narrow
                screen costs the reader nothing. */}
            <ul className="mt-7 grid list-none grid-cols-3 gap-6 max-b1100:grid-cols-2 max-b760:grid-cols-1 max-b760:[&>li:nth-child(3)]:hidden max-b640:mt-4 max-b640:gap-4">
              {related.map((item) => (
                <li key={item.slug}>
                  <BlogCard post={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}

/* -------------------------------------------------------------------------- */

function TocList({ post }: { post: BlogPost }) {
  return (
    <ol className="space-y-0.5">
      {post.sections.map((section, index) => (
        <li key={section.id}>
          <Link
            href={`/blogs/${post.slug}#${section.id}`}
            className="flex gap-2.5 rounded-btn px-2.5 py-2 text-[13.5px] font-semibold leading-[1.45] text-body transition-colors hover:bg-tint hover:text-primary"
          >
            <span className="shrink-0 tabular-nums text-muted">{index + 1}.</span>
            <span>{section.title}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
