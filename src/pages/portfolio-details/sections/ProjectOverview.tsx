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
    aria-hidden="true"
  >
    <path
      d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
      fill="currentColor"
    />
  </svg>
);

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
  if (/<(img|table)\b/i.test(html)) return true;
  const plain = html
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/gi, " ")
    .trim();
  return plain.length > 0;
}

function sanitizeAndRewriteHtml(html: string): string {
  if (!html) return "";
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, "")
    .replace(/\son\w+="[^"]*"/gi, "")
    .replace(/\son\w+='[^']*'/gi, "")
    .replace(
      /(<img\b[^>]*?\bsrc=["'])([^"']+)(["'][^>]*>)/gi,
      (_full, prefix: string, src: string, suffix: string) =>
        `${prefix}${getImgSrc(src)}${suffix}`,
    );
}

function buildFallbackSections(project?: Project | null): ProjectSection[] {
  const imgs = (project?.images || []).map((s) => s.trim()).filter(Boolean);
  const firstImage = imgs.length >= 1 ? [imgs[0]] : [];
  const pairImages = imgs.length >= 3 ? imgs.slice(1, 3) : imgs.slice(1);
  const remainingImages = imgs.length > 3 ? imgs.slice(3) : [];

  const overviewBlocks = [
    plainToHtml(
      project?.intro ||
        project?.description ||
        "A comprehensive brand and digital product engagement focused on sculpting a distinctive, modern, and high-performing user experience.",
    ),
    plainToHtml(project?.challenge),
  ]
    .filter(Boolean)
    .join("");

  const solutionBlocks = [
    plainToHtml(project?.solution),
    plainToHtml(project?.key_features),
  ]
    .filter(Boolean)
    .join("");

  const outcomeBlocks = plainToHtml(project?.outcome);

  return [
    {
      id: "sec-overview",
      title: "Project Overview",
      content_html: overviewBlocks,
      images: firstImage,
      image_layout: "full",
    },
    {
      id: "sec-solution",
      title: "Design & Engineering Approach",
      content_html: solutionBlocks,
      images: pairImages,
      image_layout: pairImages.length === 2 ? "split" : "auto",
    },
    {
      id: "sec-outcome",
      title: "Impact & Outcome",
      content_html: outcomeBlocks,
      images: remainingImages,
      image_layout: "auto",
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
    requested === "slider" && images.length >= 2
      ? "slider"
      : requested === "full" || images.length === 1
        ? "full"
        : "split";

  if (effectiveMode === "slider") {
    return (
      <div className="container">
        <div className="case-study-media-wrap">
          <SwiperDynamic
            key={`${projectId || "proj"}-${section.id}-${images.length}`}
            className="swiper about-me-slider-active"
            slidesPerView={2}
            spaceBetween={28}
            loop={images.length > 2}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 28 },
            }}
          >
            {images.map((src, idx) => (
              <figure
                key={`${src.slice(0, 40)}-${idx}`}
                className="case-study-media-item"
              >
                <img
                  src={getImgSrc(src)}
                  alt={`${projectTitle} — ${section.title} ${idx + 1}`}
                  width={640}
                  height={650}
                  loading="lazy"
                />
              </figure>
            ))}
          </SwiperDynamic>
        </div>
      </div>
    );
  }

  const oddLeadFullSpan =
    effectiveMode === "split" &&
    requested === "auto" &&
    images.length >= 3 &&
    images.length % 2 === 1;

  return (
    <div className="container">
      <div className="case-study-media-wrap">
        <div
          className={`case-study-media-grid ${
            effectiveMode === "full"
              ? "case-study-media-grid--full"
              : "case-study-media-grid--split"
          }`}
        >
          {images.map((src, idx) => {
            const spanFull = effectiveMode === "full" || (oddLeadFullSpan && idx === 0);
            return (
              <figure
                key={`${src.slice(0, 40)}-${idx}`}
                className={`case-study-media-item${
                  oddLeadFullSpan && idx === 0 ? " case-study-media-item--span-2" : ""
                }`}
              >
                <img
                  src={getImgSrc(src)}
                  alt={`${projectTitle} — ${section.title} ${idx + 1}`}
                  width={spanFull ? 1280 : 626}
                  height={spanFull ? 720 : 640}
                  loading="lazy"
                />
              </figure>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function ProjectOverview({
  project,
}: {
  project?: Project | null;
}) {
  const title = project?.title || "Case Study";
  const category = project?.category || "UI / UX Design";
  const subtitle =
    project?.service || project?.role || "Product UI/UX & Full-Stack Engineering";
  const demoUrl = project?.demo_url?.trim() || "";
  const rawCover = project?.cover_img?.trim() || project?.img || "";
  const coverSrc = rawCover ? getImgSrc(rawCover) : "";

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

  return (
    <article className="case-study-page">
      {/* Hero Title, Subtitle & Live Demo */}
      <header className="case-study-hero">
        <div className="container">
          {category ? (
            <span className="case-study-hero__eyebrow">{category}</span>
          ) : null}
          <h1 className="case-study-hero__title">{title}</h1>
          <div className="case-study-hero__bar">
            <p className="case-study-hero__subtitle">{subtitle}</p>
            {demoUrl ? (
              <a
                id="case-study-live-demo"
                href={demoUrl}
                target="_blank"
                rel="noreferrer"
                className="case-study-hero__demo"
              >
                <span>LIVE DEMO</span>
                {ARROW_SVG}
              </a>
            ) : null}
          </div>
        </div>
      </header>

      {/* Cover Image Stage (Max Height 650px, Width Auto) */}
      {coverSrc ? (
        <div className="case-study-cover">
          <img
            src={coverSrc}
            alt={title}
            className="case-study-cover__img"
            loading="eager"
            decoding="async"
          />
        </div>
      ) : null}

      {/* Centered Editorial Narrative & Wide Visual Showcases */}
      {visibleSections.map((sec, idx) => {
        const html = sanitizeAndRewriteHtml(sec.content_html);
        const showHtml = hasMeaningfulHtml(html);
        const showTitle = Boolean(sec.title && sec.title.trim());

        return (
          <React.Fragment key={sec.id || idx}>
            {showTitle || showHtml ? (
              <div className="container">
                <div className="case-study-prose-wrap">
                  {showTitle ? (
                    <h2 className="case-study-section__title">{sec.title}</h2>
                  ) : null}
                  {showHtml ? (
                    <div
                      className="case-study-rich-content"
                      dangerouslySetInnerHTML={{ __html: html }}
                    />
                  ) : null}
                </div>
              </div>
            ) : null}

            <SectionVisualBlock
              section={sec}
              projectTitle={title}
              projectId={project?.id}
            />
          </React.Fragment>
        );
      })}

      {/* Bottom Call to Action with Contact Me Button */}
      <div className="container">
        <div className="case-study-cta-wrap">
          <div className="case-study-cta">
            <h2 className="case-study-cta__title">Have a project in mind?</h2>
            <p className="case-study-cta__desc">
              Let&apos;s collaborate to craft thoughtful UI/UX and
              high-performing digital products tailored to your goals.
            </p>
            <Link
              id="case-study-contact-cta"
              to="/contact"
              className="case-study-cta__btn"
            >
              <span>Contact Me</span>
              {ARROW_SVG}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
