import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ArticleCard4 from "@/shared/cards/ArticleCard4";
import Pagination from "@/shared/elements/Pagination";
import { DEFAULT_BLOGS, getBlogs, type BlogItem } from "@/services/api";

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

type CategoryFilter = "" | "design" | "photography" | "marketing";

function parseCategoryParam(raw: string | null): CategoryFilter {
  if (raw === "design" || raw === "photography" || raw === "marketing") {
    return raw;
  }
  return "";
}

function getInitialBlogs(): BlogItem[] {
  try {
    const cached = localStorage.getItem("hmoni_blogs");
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore invalid cache
  }
  return DEFAULT_BLOGS;
}

export default function Section1() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState<BlogItem[]>(getInitialBlogs);
  const activeFilter = parseCategoryParam(searchParams.get("category"));
  const query = (searchParams.get("q") || "").trim();
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    let isMounted = true;
    getBlogs()
      .then((data) => {
        if (isMounted && Array.isArray(data) && data.length > 0) {
          setPosts(data);
        }
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredPosts = useMemo(() => {
    let list = posts;
    if (activeFilter) {
      list = list.filter((post) => post.category === activeFilter);
    }
    if (query) {
      const qLower = query.toLowerCase();
      list = list.filter(
        (post) =>
          post.title.toLowerCase().includes(qLower) ||
          post.excerpt.toLowerCase().includes(qLower) ||
          post.tag.toLowerCase().includes(qLower),
      );
    }
    return list;
  }, [posts, activeFilter, query]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPosts.length / ITEMS_PER_PAGE),
  );
  const pageToShow = Math.min(currentPage, totalPages);
  const paginatedPosts = useMemo(() => {
    const start = (pageToShow - 1) * ITEMS_PER_PAGE;
    return filteredPosts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredPosts, pageToShow]);

  const handleFilter = (filter: CategoryFilter) => {
    const next = new URLSearchParams(searchParams);
    if (filter) {
      next.set("category", filter);
    } else {
      next.delete("category");
    }
    setSearchParams(next, { replace: true });
    setCurrentPage(1);
  };

  const clearSearch = () => {
    const next = new URLSearchParams(searchParams);
    next.delete("q");
    setSearchParams(next, { replace: true });
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    const section = document.querySelector(".sec-1-archive-3");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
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
                className={`at-btn filter-btn btn-sm${activeFilter === "" ? " active" : ""}`}
                onClick={() => handleFilter("")}
              >
                All Articles
              </button>
              <button
                type="button"
                className={`at-btn filter-btn btn-sm${activeFilter === "design" ? " active" : ""}`}
                data-filter="design"
                onClick={() =>
                  handleFilter(activeFilter === "design" ? "" : "design")
                }
              >
                UI / UX Design
              </button>
              <button
                type="button"
                className={`at-btn filter-btn btn-sm${activeFilter === "photography" ? " active" : ""}`}
                data-filter="photography"
                onClick={() =>
                  handleFilter(
                    activeFilter === "photography" ? "" : "photography",
                  )
                }
              >
                Photography
              </button>
              <button
                type="button"
                className={`at-btn filter-btn btn-sm${activeFilter === "marketing" ? " active" : ""}`}
                data-filter="marketing"
                onClick={() =>
                  handleFilter(activeFilter === "marketing" ? "" : "marketing")
                }
              >
                Digital Marketing
              </button>
              {query && (
                <button
                  type="button"
                  className="at-btn filter-btn btn-sm active"
                  onClick={clearSearch}
                  aria-label={`Clear search filter ${query}`}
                >
                  Search: &ldquo;{query}&rdquo; ✕
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="row pt-80">
          <div className="col-lg-8 mx-auto">
            <div className="row">
              {paginatedPosts.length === 0 ? (
                <div className="col-12 text-center py-5">
                  <h4 className="fw-500 mb-2">No articles matched your filter</h4>
                  <p className="fz-font-lg neutral-500 mb-0">
                    Try selecting &ldquo;All Articles&rdquo; to browse the full
                    journal archive.
                  </p>
                </div>
              ) : (
                paginatedPosts.map((post) => (
                  <ArticleCard4
                    key={post.slug || post.id}
                    card={{
                      img: post.image,
                      linkPost: `/blog-details?slug=${encodeURIComponent(post.slug)}`,
                      linkTag: `/blog?category=${post.category}`,
                      linkAuthor: "/about-me",
                      tag: post.tag,
                      title: post.title,
                      author: post.author || "H Moni",
                      date: post.date,
                      category: post.category,
                      classList: "col-12",
                    }}
                  />
                ))
              )}
              {totalPages > 1 && (
                <div className="col-lg-12">
                  <Pagination
                    classList="d-flex justify-content-center"
                    currentPage={pageToShow}
                    totalPages={totalPages}
                    basePath="/blog"
                    onPageChange={handlePageChange}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
