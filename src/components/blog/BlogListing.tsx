"use client";

import { useId, useMemo, useState } from "react";
import clsx from "clsx";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import BlogCard from "./BlogCard";
import { blogCategories, blogCategoryCount } from "@/data/blog";
import type { BlogPost } from "@/types/blog";

/** Posts revealed per step. One more tap shows the next batch. */
const PAGE_SIZE = 6;

/**
 * The blog index: search, category filter and a load-more grid.
 *
 * Filtering is done here rather than through the URL because the whole post
 * list is static data already in the page — a round trip to the server to hide
 * four cards would be slower than the keystroke that asked for it, and the
 * articles are few enough that there is nothing to paginate on the server.
 * The trade is that a filtered view is not linkable; the category pages a CMS
 * would give us are the fix for that, once there is enough content to need one.
 *
 * `results` is announced politely so a screen-reader user typing in the search
 * box hears the count change instead of silently filtering a list they cannot
 * see.
 */
export default function BlogListing({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [shown, setShown] = useState(PAGE_SIZE);
  const searchId = useId();

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return posts.filter((post) => {
      if (categoryId && post.categoryId !== categoryId) return false;
      if (!needle) return true;

      /* Title, excerpt and section titles — the three fields a reader is
         actually searching by name for. Deliberately not the body: matching a
         word buried in clause nine returns a card whose title and excerpt both
         look unrelated, which reads as a broken search. */
      const haystack = [post.title, post.excerpt, ...post.sections.map((section) => section.title)]
        .join(" ")
        .toLowerCase();

      return haystack.includes(needle);
    });
  }, [posts, query, categoryId]);

  const visible = results.slice(0, shown);
  const remaining = results.length - visible.length;
  const filtered = Boolean(query.trim()) || categoryId !== null;
  const activeCategory = blogCategories.find((category) => category.id === categoryId);

  function changeFilter(next: string | null) {
    setCategoryId(next);
    setShown(PAGE_SIZE);
  }

  function changeQuery(next: string) {
    setQuery(next);
    setShown(PAGE_SIZE);
  }

  function clearAll() {
    setQuery("");
    setCategoryId(null);
    setShown(PAGE_SIZE);
  }

  return (
    <div>
      {/* ---------------------------------------------------------------- */}
      {/* Controls */}
      <div className="rounded-panel border border-line bg-light p-5 max-b640:p-3.5">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 max-b640:gap-y-3">
          <div className="min-w-[260px] flex-1 max-b520:min-w-0">
            <label
              htmlFor={searchId}
              className="mb-2 block font-display text-[13px] font-extrabold uppercase tracking-[0.1em] text-muted"
            >
              Search the blog
            </label>
            <div className="relative">
              <Icon
                name="search"
                size={19}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                id={searchId}
                type="search"
                value={query}
                onChange={(event) => changeQuery(event.target.value)}
                placeholder="Try “packing”, “altitude” or “payment”"
                /* 16px on phones on purpose: iOS Safari zooms the whole page
                   in on focus for anything smaller, and the zoom does not come
                   back out when the field is blurred. */
                className="h-12 w-full rounded-btn border border-field bg-white pl-11 pr-4 text-[15px] text-body placeholder:text-muted/80 focus:border-primary focus:shadow-ring focus:outline-none max-b640:h-11 max-b640:text-[16px]"
              />
            </div>
          </div>

          <p
            aria-live="polite"
            className="shrink-0 self-end pb-3.5 text-[13.5px] font-semibold text-muted max-b640:self-start max-b640:pb-0"
          >
            {results.length} {results.length === 1 ? "article" : "articles"}{" "}
            {filtered ? (results.length === 1 ? "matches" : "match") : "published"}
          </p>
        </div>

        {/* Category filter.
            Wraps on tablet and desktop, where the five chips fit a row or two.
            On phones it becomes a swipe rail instead: wrapped, the chips are
            115–217px wide against a 297px line at 375px, so each took a row of
            its own and the filter alone ran 252px — a third of the screen
            before a single article. The rail is the same `.rail` pattern the
            package rows use, bled to the screen edges through the panel's own
            padding so a half-visible chip at the right edge shows there is
            more, which is the affordance a wrapped row cannot give. */}
        <div className="mt-4 border-t border-line pt-4 max-b640:mt-3 max-b640:pt-3">
          <div
            role="group"
            aria-label="Filter articles by category"
            className="flex flex-wrap gap-2 max-b640:-mx-3.5 max-b640:flex-nowrap max-b640:snap-x max-b640:overflow-x-auto max-b640:px-3.5 max-b640:[scrollbar-width:none] max-b640:[&::-webkit-scrollbar]:hidden"
          >
            <FilterChip
              active={categoryId === null}
              onClick={() => changeFilter(null)}
              count={posts.length}
            >
              All posts
            </FilterChip>

            {blogCategories.map((category) => {
              const count = blogCategoryCount(category.id);

              return (
                <FilterChip
                  key={category.id}
                  active={categoryId === category.id}
                  onClick={() => changeFilter(category.id)}
                  icon={category.icon}
                  count={count}
                  disabled={count === 0}
                >
                  {category.label}
                </FilterChip>
              );
            })}
          </div>

          {activeCategory ? (
            <p className="mt-3 text-[14px] leading-[1.6] text-muted">{activeCategory.blurb}</p>
          ) : null}
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Results */}
      {visible.length === 0 ? (
        <EmptyResults query={query} onClear={clearAll} />
      ) : (
        <>
          <ul className="mt-8 grid list-none grid-cols-3 gap-6 max-b1100:grid-cols-2 max-b760:grid-cols-1 max-b640:mt-5 max-b640:gap-4">
            {visible.map((post, index) => {
              /* The first card is set large and spans the grid, but only on the
                 unfiltered view: promoting the single result of a search to a
                 full-width hero makes a narrow result set look like a mistake. */
              const featured = index === 0 && !filtered && results.length > 1;

              return (
                <li
                  key={post.slug}
                  className={clsx(featured && "col-span-3 max-b1100:col-span-2 max-b760:col-span-1")}
                >
                  <BlogCard post={post} featured={featured} />
                </li>
              );
            })}
          </ul>

          {remaining > 0 ? (
            <div className="mt-9 flex justify-center max-b640:mt-6">
              <Button
                variant="outline"
                size="lg"
                iconRight="arrow"
                onClick={() => setShown((current) => current + PAGE_SIZE)}
              >
                Load {Math.min(remaining, PAGE_SIZE)} more
              </Button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */

function FilterChip({
  active,
  count,
  icon,
  disabled,
  onClick,
  children,
}: {
  active: boolean;
  count: number;
  icon?: React.ComponentProps<typeof Icon>["name"];
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      className={clsx(
        "inline-flex min-h-11 shrink-0 snap-start items-center gap-2 rounded-full border px-4 text-[14px] font-bold transition-colors max-b640:px-3.5 max-b640:text-[13.5px]",
        active
          ? "border-primary bg-primary text-white"
          : "border-field bg-white text-body hover:border-primary hover:text-primary",
        disabled && "cursor-not-allowed opacity-50 hover:border-field hover:text-body",
      )}
    >
      {icon ? <Icon name={icon} size={16} strokeWidth={2} /> : null}
      {children}
      <span
        className={clsx(
          "rounded-full px-1.5 text-[12px] font-extrabold tabular-nums",
          active ? "bg-white/22 text-white" : "bg-light text-muted",
        )}
      >
        {count}
      </span>
    </button>
  );
}

function EmptyResults({ query, onClear }: { query: string; onClear: () => void }) {
  return (
    <div className="mt-8 rounded-panel border border-line bg-white p-10 text-center shadow-card max-b640:mt-5 max-b640:p-6">
      <span
        className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-tint text-primary max-b640:h-12 max-b640:w-12"
        aria-hidden="true"
      >
        <Icon name="search" size={25} />
      </span>

      <h3 className="mt-5 font-display text-[20px] font-extrabold leading-[1.3] text-deep max-b640:mt-4 max-b640:text-[18px]">
        Nothing matches that yet
      </h3>
      <p className="mx-auto mt-2.5 max-w-[46ch] text-[15px] leading-[1.7] text-muted max-b640:text-[14.5px]">
        {query.trim()
          ? `We have not written about “${query.trim()}” so far. Clear the filters to see everything, or ask us directly — a question we get often is usually the next article.`
          : "There is nothing under that filter yet. Clear it to see every published article."}
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-3 max-b640:mt-5">
        <Button variant="secondary" size="md" onClick={onClear}>
          Clear filters
        </Button>
        <Button href="/contact" variant="outline" size="md" iconRight="arrow">
          Ask us a question
        </Button>
      </div>
    </div>
  );
}
