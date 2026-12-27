import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ArticleCard4 from "@/shared/cards/ArticleCard4";
import Pagination from "@/shared/elements/Pagination";
import {
  getBlogs,
  getImgSrc,
  readCachedBlogs,
  type BlogItem,
} from "@/services/api";

const ARROW_SVG = (
  <svg
    width="11"
    height="11"
    viewBox="0 0 11 11"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
      fill="currentColor"
    />
  </svg>
);

const ITEMS_PER_PAGE = 6;

function categorySlugOf(post: BlogItem): string {
  const raw = (post.tag || post.category || "UI / UX Design").trim();
  return (
    raw
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "design"
  );
}

export default function ArticleArchive() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = (searchParams.get("category") || "").trim().toLowerCase();

  const [posts, setPosts] = useState<BlogItem[]>(readCachedBlogs);
  const [activeFilter, setActiveFilter] = useState<string>(urlCategory);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setActiveFilter(urlCategory);
    setCurrentPage(1);
  }, [urlCategory]);

  useEffect(() => {
    let mounted = true;
    getBlogs()
      .then((data) => {
        if (!mounted || !Array.isArray(data)) return;
        setPosts((prev) =>
          JSON.stringify(prev) === JSON.stringify(data) ? prev : data,
        );
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const categoryTabs = useMemo(() => {
    const map = new Map<string, string>();
    for (const post of posts) {
      const slug = categorySlugOf(post);
      const label = (post.tag || post.category || "UI / UX Design").trim();
      if (!map.has(slug)) {
        map.set(slug, label);
      }
    }
    return Array.from(map.entries()).map(([value, label]) => ({
      value,
      label,
    }));
  }, [posts]);

  const effectiveFilter = useMemo(() => {
    if (!activeFilter) return "";
    const matched = categoryTabs.find(
      (t) =>
        t.value === activeFilter ||
        t.label.toLowerCase() === activeFilter,
    );
    return matched ? matched.value : "";
  }, [activeFilter, categoryTabs]);

  const filteredPosts = useMemo(() => {
    if (!effectiveFilter) return posts;
    return posts.filter((post) => categorySlugOf(post) === effectiveFilter);
  }, [posts, effectiveFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPosts.length / ITEMS_PER_PAGE),
  );
  const pageToShow = Math.min(currentPage, totalPages);
  const paginatedPosts = useMemo(() => {
    const start = (pageToShow - 1) * ITEMS_PER_PAGE;
    return filteredPosts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredPosts, pageToShow]);

  const handleFilter = (nextFilter: string) => {
    const resolved = effectiveFilter === nextFilter ? "" : nextFilter;
    setActiveFilter(resolved);
    setCurrentPage(1);
    if (resolved) {
      setSearchParams({ category: resolved }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <section className="sec-1-archive-3 pt-150 pb-100">
      <div className="container">
        <div className="row g-3">
          <div className="col-12 text-center">
            <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0 justify-content-center">
              <span className="text-uppercase">
                <span className="text-1">Blog &amp; Resources</span>
                <span className="text-2">Blog &amp; Resources</span>
              </span>
              <i>
                {ARROW_SVG}
                {ARROW_SVG}
              </i>
            </span>
            <h1 className="fz-ds-1 lh-1 fw-500 mb-0">The Journal</h1>
          </div>

          <div className="col-12">
            <div className="filter-portfolio d-flex flex-wrap align-items-center justify-content-center gap-2">
              <button
                type="button"
                className={`at-btn filter-btn btn-sm${
                  effectiveFilter === "" ? " active" : ""
                }`}
                onClick={() => handleFilter("")}
              >
                All Articles
              </button>

              {categoryTabs.map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  className={`at-btn filter-btn btn-sm${
                    effectiveFilter === tab.value ? " active" : ""
                  }`}
                  data-filter={tab.value}
                  onClick={() => handleFilter(tab.value)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="row pt-80">
          <div className="col-lg-8 mx-auto">
            <div className="row">
              {paginatedPosts.map((post, i) => {
                const detailHref = `/blog-details?slug=${encodeURIComponent(post.slug)}`;
                const catSlug = categorySlugOf(post);
                const dateLabel = [
                  post.date_str || post.date || "2026",
                  post.reading_time ? `${post.reading_time} min read` : "",
                ]
                  .filter(Boolean)
                  .join(" · ");

                return (
                  <ArticleCard4
                    key={`${post.id}-${post.slug}-${i}`}
                    card={{
                      img: getImgSrc(
                        post.img || post.image,
                        `/assets/imgs/pages/img-${201 + (i % 4)}.webp`,
                      ),
                      linkPost: detailHref,
                      linkTag: `/blog?category=${encodeURIComponent(catSlug)}`,
                      linkAuthor: `/about-me`,
                      tag: post.tag || "UI / UX Design",
                      title: post.title,
                      author: post.author || "H Moni",
                      date: dateLabel,
                      category: catSlug,
                      classList: "col-12",
                    }}
                  />
                );
              })}

              {totalPages > 1 ? (
                <div className="col-lg-12">
                  <Pagination
                    classList="d-flex justify-content-center"
                    currentPage={pageToShow}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
