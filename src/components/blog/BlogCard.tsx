import Link from "next/link";
import clsx from "clsx";
import Icon from "@/components/ui/Icon";
import PhotoSlot from "@/components/ui/PhotoSlot";
import { blogCategoriesById } from "@/data/blog";
import { dayMonthYear } from "@/lib/date";
import type { BlogPost } from "@/types/blog";

/**
 * A post card for the blog grid.
 *
 * The whole card is one link rather than a card with a "Read more" link inside
 * it: a 14px text link is a poor target on a phone, and two links to the same
 * place put the article in the tab order twice.
 *
 * The date line renders only when a post actually carries a date, so an article
 * written from the trip data shows its category and reading time and nothing
 * false. See the note at the top of `data/blog.ts`.
 */
export default function BlogCard({
  post,
  className,
  /** The first card on the listing is set larger and loads its image eagerly. */
  featured = false,
}: {
  post: BlogPost;
  className?: string;
  featured?: boolean;
}) {
  const category = blogCategoriesById[post.categoryId];

  return (
    <article
      className={clsx(
        "card-lift group h-full overflow-hidden rounded-lg2 border border-line bg-white shadow-card",
        className,
      )}
    >
      <Link
        href={`/blogs/${post.slug}`}
        className="flex h-full flex-col focus-visible:outline-none"
      >
        <div
          className={clsx(
            "relative w-full overflow-hidden",
            featured ? "h-[300px] max-b900:h-[220px] max-b640:h-[190px]" : "h-[200px] max-b640:h-[180px]",
          )}
        >
          <PhotoSlot
            src={post.image}
            alt={post.imageAlt}
            sizes={
              featured
                ? "(max-width: 640px) 92vw, (max-width: 1024px) 92vw, 1100px"
                : "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 400px"
            }
            priority={featured}
            imgClassName="zoom-img"
            hideLabel
          />

          {category ? (
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/94 px-3 py-1.5 text-[12.5px] font-bold text-primary shadow-card backdrop-blur-[2px]">
              <Icon name={category.icon} size={14} strokeWidth={2} />
              {category.label}
            </span>
          ) : null}
        </div>

        <div className={clsx("flex flex-1 flex-col p-5", featured ? "max-b640:p-4" : "max-b640:p-4")}>
          {/* Meta line. Reading time is always present; the date only when set. */}
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] font-semibold text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="clock" size={14} strokeWidth={2} className="text-primary" />
              {post.readMinutes} min read
            </span>
            {post.date ? (
              <>
                <span aria-hidden="true" className="text-line">
                  •
                </span>
                <time dateTime={post.date}>{dayMonthYear(post.date)}</time>
              </>
            ) : null}
          </p>

          <h3
            className={clsx(
              "mt-2.5 font-display font-extrabold leading-[1.25] text-deep transition-colors group-hover:text-primary",
              featured
                ? "text-[25px] max-b900:text-[21px] max-b640:text-[19px]"
                : "text-[18.5px] max-b640:text-[17px]",
            )}
          >
            {post.title}
          </h3>

          <p
            className={clsx(
              "mt-2.5 leading-[1.65] text-muted max-b640:mt-2",
              featured ? "text-[15.5px] max-b640:text-[14.5px]" : "text-[14.5px] max-b640:text-[14px]",
            )}
          >
            {post.excerpt}
          </p>

          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[14px] font-bold text-primary max-b640:pt-4">
            Read the guide
            <Icon
              name="arrow"
              size={17}
              strokeWidth={2}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}
