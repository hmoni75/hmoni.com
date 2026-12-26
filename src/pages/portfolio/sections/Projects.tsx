import { useEffect, useState } from "react";
import PortfolioCard1, {
  type PortfolioCard1Tag,
} from "@/shared/cards/PortfolioCard1";
import PortfolioFilterSort, { type FilterValue } from "./PortfolioFilterSort";
import {
  DEFAULT_PROJECTS,
  getProjects,
  getImgSrc,
  type Project,
} from "@/services/api";

type PortfolioItem = {
  id: number;
  classList: string;
  category: FilterValue;
  link: string;
  img: string;
  fallbackImg: string;
  title: string;
  description: string;
  tags: PortfolioCard1Tag[];
  featured: boolean;
  popularityScore: number;
};

const FALLBACK_IMGS = [
  "/assets/imgs/pages/img-11.webp",
  "/assets/imgs/pages/img-12.webp",
  "/assets/imgs/pages/img-13.webp",
  "/assets/imgs/pages/home-13/sec-3-img-1.webp",
];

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

function classifyProjectCategory(p: Project): FilterValue {
  const combined = [p.category, p.service, ...(p.tags || [])]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  if (
    combined.includes("photo") ||
    combined.includes("visual") ||
    combined.includes("editorial") ||
    combined.includes("3d")
  ) {
    return "photography";
  }
  if (
    combined.includes("market") ||
    combined.includes("seo") ||
    combined.includes("growth") ||
    combined.includes("campaign") ||
    combined.includes("commerce")
  ) {
    return "marketing";
  }
  return "design";
}

function mapApiProjects(projects: Project[]): PortfolioItem[] {
  return projects.map((p, idx) => {
    const id = Number(p.id) || idx + 1;
    const fallbackImg = FALLBACK_IMGS[idx % FALLBACK_IMGS.length];
    const rawTags =
      p.tags && p.tags.length > 0
        ? p.tags
        : [p.category || "Branding", p.service || "UI/UX Design"].filter(
            Boolean,
          );
    const tags: PortfolioCard1Tag[] = rawTags.map((t) => ({ label: t }));
    const cat = classifyProjectCategory(p);

    return {
      id,
      classList: "col-xxl-6 col-lg-7",
      category: cat,
      link: `/portfolio-details-1?id=${id}`,
      img: getImgSrc(p.img, fallbackImg),
      fallbackImg,
      title: p.title,
      description:
        p.description ||
        p.service ||
        p.location ||
        "Thoughtful digital design & engineering.",
      tags,
      featured: p.featured !== undefined ? Boolean(p.featured) : true,
      popularityScore:
        (p.featured ? 100 : 0) + rawTags.length * 10 + (projects.length - idx),
    };
  });
}

const getInitialCache = (): PortfolioItem[] => {
  try {
    const cached = localStorage.getItem("hmoni_projects");
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return mapApiProjects(parsed);
      }
    }
  } catch {
    // Ignore invalid cached data and fetch projects from the API.
  }
  return mapApiProjects(DEFAULT_PROJECTS);
};

export default function Section1() {
  const [portfolioData, setPortfolioData] =
    useState<PortfolioItem[]>(getInitialCache);

  useEffect(() => {
    let isMounted = true;
    getProjects()
      .then((data) => {
        if (!isMounted) return;
        if (Array.isArray(data) && data.length > 0) {
          setPortfolioData(mapApiProjects(data));
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="sec-1-portfolio-1 overflow-hidden pt-150 pb-110 border-bottom-100">
      <div className="container pb-60">
        <div className="row align-items-end">
          <div className="col-xxl-8 col-lg-7">
            <h1 className="fz-ds-1 fw-500">Highlighted Projects</h1>
          </div>
          <div className="col-xxl-3 col-lg-5 ms-lg-auto">
            <p className="fz-font-lg neutral-900 text-lg-end">
              A thoughtful selection of work shaped by simplicity and meaningful
              outcomes.
            </p>
          </div>
        </div>
      </div>
      <div className="container">
        <PortfolioFilterSort items={portfolioData}>
          {(visibleItems, { hasMore, onLoadMore }) => (
            <div className="row g-4 justify-content-center">
              {visibleItems.length === 0 ? (
                <div className="col-lg-8 text-center py-5">
                  <h4 className="fw-500 mb-2">
                    No matching projects in this category yet
                  </h4>
                  <p className="fz-font-lg neutral-500 mb-0">
                    Try selecting &ldquo;All Work&rdquo; or clearing the active
                    filter to explore all highlighted case studies.
                  </p>
                </div>
              ) : (
                visibleItems.map((item) => (
                  <PortfolioCard1
                    key={item.id}
                    classList={item.classList}
                    link={item.link}
                    img={item.img}
                    fallbackImg={item.fallbackImg}
                    title={item.title}
                    description={item.description}
                    tags={item.tags}
                  />
                ))
              )}
              {hasMore && (
                <div className="col-12 text-center">
                  <button type="button" className="at-btn" onClick={onLoadMore}>
                    <span>
                      <span className="text-1">LOAD MORE PROJECTS</span>
                      <span className="text-2">LOAD MORE PROJECTS</span>
                    </span>
                    <i>
                      {ARROW_SVG}
                      {ARROW_SVG}
                    </i>
                  </button>
                </div>
              )}
            </div>
          )}
        </PortfolioFilterSort>
      </div>
    </section>
  );
}
