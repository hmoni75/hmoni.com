import React from "react";
import { Link } from "react-router-dom";
import SwiperDynamic from "@/shared/components/SwiperDynamic";
import {
  getImgSrc,
  type Project,
  type ProjectSection,
  type SectionImageLayout,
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

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="d-flex justify-content-between border-bottom-100 py-4">
      <p className="fz-font-md neutral-900 mb-0">{label}</p>
      <p className="fz-font-lg fw-600 mb-0 neutral-900 text-end">{value}</p>
    </div>
  );
}

function plainToHtml(raw?: string): string {
  const trimmed = (raw || "").trim();
  if (!trimmed) return "";
  if (/<[a-z][\s\S]*>/i.test(trimmed)) return trimmed;
  return trimmed
    .split(/\n{2,}/)
    .map((block) => `<p>${block.trim().replace(/\n/g, "<br/>")}</p>`)
    .join("");
}

function hasMeaningfulHtml(html?: string): boolean {
  if (!html) return false;
  if (/<img\s/i.test(html)) return true;
  const plain = html
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/gi, " ")
    .trim();
  return plain.length > 0;
}

function rewriteInlineImages(html: string): string {
  if (!html) return "";
  return html.replace(
    /(<img\b[^>]*?\bsrc=["'])([^"']+)(["'][^>]*>)/gi,
    (_full, prefix: string, src: string, suffix: string) =>
      `${prefix}${getImgSrc(src)}${suffix}`,
  );
}

function buildFallbackSections(project?: Project | null): ProjectSection[] {
  const imgs = (project?.images || []).map((s) => s.trim()).filter(Boolean);
  const introImages =
    imgs.length >= 4 ? imgs.slice(0, -2) : imgs.length >= 2 ? imgs : [];
  const solutionImages = imgs.length === 1 ? [imgs[0]] : [];
  const outcomeImages = imgs.length >= 4 ? imgs.slice(-2) : [];

  return [
    {
      id: "sec-intro",
      title: "Introduction / Overview",
      content_html: plainToHtml(
        project?.intro ||
          project?.description ||
          "A comprehensive brand and digital product engagement focused on sculpting a distinctive, modern, and high-performing user experience.",
      ),
      images: introImages,
      image_layout: introImages.length >= 2 ? "slider" : "auto",
    },
    {
      id: "sec-challenge",
      title: "Challenge & Approach",
      content_html: plainToHtml(project?.challenge),
      images: [],
      image_layout: "auto",
    },
    {
      id: "sec-solution",
      title: "The Solution",
      content_html: plainToHtml(project?.solution),
      images: solutionImages,
      image_layout: "full",
    },
    {
      id: "sec-features",
      title: "Key Features",
      content_html: plainToHtml(project?.key_features),
      images: [],
      image_layout: "auto",
    },
    {
      id: "sec-outcome",
      title: "Outcome",
      content_html: plainToHtml(project?.outcome),
      images: outcomeImages,
      image_layout: outcomeImages.length === 2 ? "split" : "auto",
    },
  ];
}

function SectionVisualBlock({
  section,
  projectTitle,
  projectId,
}: {
  section: ProjectSection;
  projectTitle: string;
  projectId?: number;
}) {
  const images = (section.images || []).map((u) => u.trim()).filter(Boolean);
  if (images.length === 0) return null;

  const requested: SectionImageLayout = section.image_layout || "auto";
  const effectiveMode: "full" | "split" | "slider" =
    requested === "auto"
      ? images.length >= 3
        ? "slider"
        : images.length === 2
          ? "split"
          : "full"
      : requested === "slider" && images.length < 2
        ? "full"
        : requested === "split" && images.length < 2
          ? "full"
          : requested;

  if (effectiveMode === "slider") {
    return (
      <SwiperDynamic
        key={`${projectId || "proj"}-${section.id}-${images.length}`}
        className="swiper about-me-slider-active pt-60 mb-20 at-item-anime-area"
        slidesPerView={2}
        spaceBetween={24}
        loop={images.length > 2}
        breakpoints={{
          576: { slidesPerView: 1, spaceBetween: 24 },
          768: { slidesPerView: 1, spaceBetween: 24 },
          992: { slidesPerView: 2, spaceBetween: 30 },
        }}
      >
        {images.map((src, idx) => (
          <div
            key={`${src.slice(0, 40)}-${idx}`}
            className="about-me-slider-thumb at-item-anime marque"
          >
            <img
              src={getImgSrc(src)}
              alt={`${projectTitle} — ${section.title} ${idx + 1}`}
              width={770}
              height={560}
              className="w-100 rounded-4"
              style={{ objectFit: "cover" }}
              loading="lazy"
            />
          </div>
        ))}
      </SwiperDynamic>
    );
  }

  if (effectiveMode === "split") {
    return (
      <div className="container">
        <div className="row g-4 pt-50">
          {images.map((src, idx) => (
            <div key={`${src.slice(0, 40)}-${idx}`} className="col-md-6">
              <img
                src={getImgSrc(src)}
                alt={`${projectTitle} — ${section.title} ${idx + 1}`}
                width={600}
                height={420}
                className="w-100 rounded-4"
                style={{ objectFit: "cover" }}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="row g-4 pt-50">
        {images.map((src, idx) => (
          <div key={`${src.slice(0, 40)}-${idx}`} className="col-12">
            <img
              src={getImgSrc(src)}
              alt={`${projectTitle} — ${section.title} ${idx + 1}`}
              width={1200}
              height={700}
              className="w-100 rounded-4"
              style={{ objectFit: "cover" }}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProjectOverview({
  project,
  prevProject,
  nextProject,
}: {
  project?: Project | null;
  prevProject?: Project | null;
  nextProject?: Project | null;
}) {
  const title = project?.title || "Case Study";
  const subtitle =
    project?.service || project?.category || "Brand Identity & Product Design";
  const client = project?.client || project?.location || "Studio Partner";
  const releaseDate = project?.release_date || "2026";
  const role = project?.role || project?.service || "Lead Designer & Engineer";
  const duration = project?.duration || project?.size || "6 Weeks";
  const category = project?.category || "";
  const location =
    project?.location && project.location !== client ? project.location : "";
  const tags = (project?.tags || []).filter(Boolean);
  const demoUrl = project?.demo_url?.trim() || "";

  const allSections =
    project?.sections && project.sections.length > 0
      ? project.sections
      : buildFallbackSections(project);

  const visibleSections = allSections.filter(
    (sec, idx) =>
      idx === 0 ||
      hasMeaningfulHtml(sec.content_html) ||
      (sec.images && sec.images.length > 0),
  );

  const coverSrc = project?.img ? getImgSrc(project.img) : "";
  const coverAlreadyInSections = Boolean(
    project?.img &&
      visibleSections.some(
        (s) =>
          s.images?.includes(project.img) ||
          s.content_html?.includes(project.img),
      ),
  );
  // Showcase the Cover visual once cleanly after Section 1 (or Section 0 if there is only 1 section)
  const coverInsertAfterIdx =
    !coverSrc || coverAlreadyInSections
      ? -1
      : visibleSections.length > 1
        ? 1
        : 0;

  const prevLink = prevProject
    ? prevProject.link && prevProject.link !== "/portfolio-details-1"
      ? prevProject.link
      : `/portfolio-details-1?id=${prevProject.id}`
    : null;
  const nextLink = nextProject
    ? nextProject.link && nextProject.link !== "/portfolio-details-1"
      ? nextProject.link
      : `/portfolio-details-1?id=${nextProject.id}`
    : null;

  return (
    <section className="sec-1-portfolio-details-1 overflow-hidden pt-150 pb-100">
      <style>{`
        .case-study-rich-content {
          font-size: 1.18rem;
          line-height: 1.75;
          color: var(--at-neutral-900, #18181b);
        }
        .case-study-rich-content--lead > p:first-of-type {
          font-size: 1.38rem;
          line-height: 1.62;
        }
        .case-study-rich-content p {
          margin: 0 0 1.15rem;
        }
        .case-study-rich-content p:last-child {
          margin-bottom: 0;
        }
        .case-study-rich-content h2,
        .case-study-rich-content h3 {
          font-weight: 600;
          margin: 1.6rem 0 0.65rem;
          line-height: 1.32;
        }
        .case-study-rich-content ul,
        .case-study-rich-content ol {
          padding-left: 1.35rem;
          margin: 0.75rem 0 1.25rem;
        }
        .case-study-rich-content li {
          margin-bottom: 0.45rem;
        }
        .case-study-rich-content blockquote {
          margin: 1.4rem 0;
          padding: 0.9rem 1.25rem;
          border-left: 3px solid currentColor;
          opacity: 0.9;
          font-style: italic;
        }
        .case-study-rich-content img {
          display: block;
          width: 100%;
          max-width: 100%;
          height: auto;
          border-radius: 1rem;
          margin: 1.75rem 0;
          object-fit: cover;
        }
        .case-study-rich-content a {
          text-decoration: underline;
          text-underline-offset: 3px;
        }
      `}</style>

      {/* Top Case Study Title & Live Demo Header */}
      <div className="container">
        <div className="row g-3 align-items-end">
          <div className="col-md-9">
            {category ? (
              <span className="d-inline-block text-uppercase fz-font-label fw-600 neutral-500 mb-2">
                {category}
              </span>
            ) : null}
            <h1 className="fz-ds-1 lh-1 fw-500 d-flex mb-0">{title}</h1>
            <h5 className="fw-600 mb-0 mt-2">{subtitle}</h5>
          </div>
          <div className="col-md-3 ms-auto text-md-end">
            {demoUrl ? (
              <a
                href={demoUrl}
                target="_blank"
                rel="noreferrer"
                className="border-bottom-900 d-inline-block"
              >
                <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                  <span className="text-uppercase">
                    <span className="text-1">live demo</span>
                    <span className="text-2">live demo</span>
                  </span>
                  <i>
                    {ARROW_SVG}
                    {ARROW_SVG}
                  </i>
                </span>
              </a>
            ) : (
              <Link to="/contact" className="border-bottom-900 d-inline-block">
                <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                  <span className="text-uppercase">
                    <span className="text-1">start project</span>
                    <span className="text-2">start project</span>
                  </span>
                  <i>
                    {ARROW_SVG}
                    {ARROW_SVG}
                  </i>
                </span>
              </Link>
            )}
          </div>
          <div className="col-12">
            <div className="border-bottom-100 pb-30" />
          </div>
        </div>
      </div>

      {/* Dynamic Case Study Sections (Editable Titles, Rich Details, Inline Images & Section Galleries) */}
      {visibleSections.map((sec, idx) => {
        const html = rewriteInlineImages(sec.content_html);
        const showHtml = hasMeaningfulHtml(html);

        return (
          <React.Fragment key={sec.id || idx}>
            <div className="container">
              <div className="row mt-60">
                <div className="col-lg-5">
                  <div className="sec-2-home-5__card sec-2-home-5__card--list d-flex align-items-center">
                    <ul className="sec-2-home-5__list list-unstyled mb-0">
                      <li className="sec-2-home-5__list-item">
                        <h6 className="mb-0 fw-600">{sec.title}</h6>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="col-lg-7">
                  {idx === 0 ? (
                    <div className="mb-40">
                      <InfoRow label="Client" value={client} />
                      {location ? (
                        <InfoRow label="Location" value={location} />
                      ) : null}
                      <InfoRow label="Release Date" value={releaseDate} />
                      <InfoRow label="Role" value={role} />
                      <InfoRow label="Duration" value={duration} />
                      {tags.length > 0 ? (
                        <div className="d-flex flex-wrap gap-2 mt-4">
                          {tags.map((tag, tIdx) => (
                            <span
                              key={`${tag}-${tIdx}`}
                              className="border rounded-pill px-3 py-1 fz-font-sm neutral-900"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  ) : null}

                  {showHtml ? (
                    <div
                      className={`case-study-rich-content ${
                        idx === 0
                          ? "case-study-rich-content--lead"
                          : "mt-4 mt-lg-0"
                      }`.trim()}
                      dangerouslySetInnerHTML={{ __html: html }}
                    />
                  ) : null}
                </div>
              </div>
            </div>

            <SectionVisualBlock
              section={sec}
              projectTitle={title}
              projectId={project?.id}
            />

            {idx === coverInsertAfterIdx && coverSrc ? (
              <div className="container">
                <div className="row pt-50">
                  <div className="col-12">
                    <img
                      src={coverSrc}
                      alt={title}
                      width={1200}
                      height={700}
                      className="w-100 rounded-4"
                      style={{ objectFit: "cover" }}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            ) : null}
          </React.Fragment>
        );
      })}

      {/* Previous / All Works / Next Case Study Footer Navigation */}
      {(prevLink || nextLink) && (
        <div className="container">
          <div className="row mt-60 pt-40 border-top-100 align-items-center g-3">
            <div className="col-md-5">
              {prevLink && prevProject ? (
                <Link
                  to={prevLink}
                  className="d-inline-flex flex-column text-decoration-none"
                >
                  <span className="text-uppercase fz-font-label neutral-500">
                    ← Previous Case Study
                  </span>
                  <span className="fz-font-xl fw-600 neutral-900 common-underline mt-1">
                    {prevProject.title}
                  </span>
                </Link>
              ) : null}
            </div>
            <div className="col-md-2 text-md-center">
              <Link
                to="/portfolio"
                className="text-uppercase fz-font-label fw-600 neutral-900 common-underline"
              >
                All Works
              </Link>
            </div>
            <div className="col-md-5 text-md-end">
              {nextLink && nextProject ? (
                <Link
                  to={nextLink}
                  className="d-inline-flex flex-column align-items-md-end text-decoration-none"
                >
                  <span className="text-uppercase fz-font-label neutral-500">
                    Next Case Study →
                  </span>
                  <span className="fz-font-xl fw-600 neutral-900 common-underline mt-1">
                    {nextProject.title}
                  </span>
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
