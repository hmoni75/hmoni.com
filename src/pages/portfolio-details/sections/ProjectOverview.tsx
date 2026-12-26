import { useMemo } from "react";
import { Link } from "react-router-dom";
import SwiperDynamic from "@/shared/components/SwiperDynamic";
import {
  ensureVisibleDataImage,
  extractExternalDemoUrl,
  getImgSrc,
  type Project,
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

const DEFAULT_SLIDER_SRCS = [
  "/assets/imgs/pages/img-177.webp",
  "/assets/imgs/pages/img-176.webp",
  "/assets/imgs/pages/img-178.webp",
  "/assets/imgs/pages/img-179.webp",
  "/assets/imgs/pages/img-180.webp",
];

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="d-flex justify-content-between border-bottom-100 py-4 gap-3">
      <p className="fz-font-md neutral-900 mb-0">{label}</p>
      <p className="fz-font-lg fw-600 mb-0 neutral-900 text-end">{value}</p>
    </div>
  );
}

type ProjectOverviewProps = {
  project: Project;
};

export default function Section1({ project }: ProjectOverviewProps) {
  const demoUrl =
    project.demo_url || extractExternalDemoUrl(project.link) || "";

  const sliderSlides = useMemo(() => {
    const customImgs = (project.images || []).map((im, idx) =>
      getImgSrc(im, DEFAULT_SLIDER_SRCS[idx % DEFAULT_SLIDER_SRCS.length]),
    );
    const coverImg = getImgSrc(project.img, DEFAULT_SLIDER_SRCS[0]);
    const combined = Array.from(
      new Set([coverImg, ...customImgs, ...DEFAULT_SLIDER_SRCS]),
    );
    return combined.slice(0, 5).map((src, idx) => ({
      src,
      fallback: DEFAULT_SLIDER_SRCS[idx % DEFAULT_SLIDER_SRCS.length],
      alt: `${project.title} showcase ${idx + 1}`,
    }));
  }, [project]);

  const subtitle =
    project.service || project.category || "Digital Product & Brand Design";
  const clientName =
    project.client || project.location || `${project.title} Team`;
  const releaseDate = project.release_date || "2025";
  const roleName =
    project.role || project.service || "UI/UX Designer & Full-Stack Developer";
  const durationText = project.duration || project.size || "6 Weeks";
  const introText =
    project.intro ||
    project.description ||
    `${project.title} is a digital product and brand identity engagement focused on pairing clean visual craft with resilient frontend architecture and measurable user clarity.`;
  const challengeText =
    project.challenge ||
    `The core challenge for ${project.title} was creating an experience that feels refined and distinctive while maintaining effortless usability across desktop and mobile devices.`;
  const solutionText =
    project.solution ||
    `We designed a modular visual system with expressive typography, purposeful contrast, and responsive component patterns built for rapid iteration and long-term maintainability.`;
  const outcomeText =
    project.outcome ||
    `${project.title} launched with a cohesive digital presence that strengthens brand credibility, streamlines user journeys, and supports confident product growth.`;

  const featureTags =
    project.tags && project.tags.length > 0
      ? project.tags
      : [
          "Distinctive visual identity and responsive interface system",
          "Token-driven color palette and accessible typographic hierarchy",
          "Component-driven frontend architecture built for speed",
          "Cohesive experience across desktop, tablet, and mobile viewports",
        ];

  return (
    <section className="sec-1-portfolio-details-1 overflow-hidden pt-150 pb-100">
      <div className="container">
        <div className="row g-3 align-items-end">
          <div className="col-md-9">
            <h1 className="fz-ds-1 lh-1 fw-500 mb-2">{project.title}</h1>
            <h5 className="fw-600 mb-0">{subtitle}</h5>
          </div>
          <div className="col-md-3 ms-auto text-md-end">
            {demoUrl ? (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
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
                    <span className="text-1">inquire project</span>
                    <span className="text-2">inquire project</span>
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
        <div className="row mt-50">
          <div className="col-lg-5">
            <div className="sec-2-home-5__card sec-2-home-5__card--list d-flex align-items-center">
              <ul className="sec-2-home-5__list list-unstyled mb-0">
                <li className="sec-2-home-5__list-item">
                  <h6 className="mb-0 fw-600">Introduction</h6>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-7">
            <InfoRow label="Client" value={clientName} />
            <InfoRow label="Release Date" value={releaseDate} />
            <InfoRow label="Role" value={roleName} />
            <InfoRow label="Duration" value={durationText} />
            <p className="fz-font-2xl fw-400 neutral-900 mt-40">{introText}</p>
          </div>
        </div>
      </div>
      <SwiperDynamic
        key={`project-slider-${project.id}`}
        className="swiper about-me-slider-active pt-60 mb-60 at-item-anime-area"
        slidesPerView={2}
        spaceBetween={24}
        loop
        breakpoints={{
          576: { slidesPerView: 1, spaceBetween: 24 },
          768: { slidesPerView: 1, spaceBetween: 24 },
          992: { slidesPerView: 2, spaceBetween: 30 },
        }}
      >
        {sliderSlides.map((slide, index) => (
          <div
            key={`${project.id}-${index}`}
            className="about-me-slider-thumb at-item-anime marque"
          >
            <img
              src={slide.src}
              alt={slide.alt}
              width={770}
              height={560}
              className="w-100 rounded-4"
              loading="lazy"
              onLoad={(e) =>
                ensureVisibleDataImage(e.currentTarget, slide.fallback)
              }
              onError={(e) => {
                const el = e.currentTarget;
                if (!el.dataset.retriedFallback) {
                  el.dataset.retriedFallback = "1";
                  el.src = slide.fallback;
                } else {
                  el.src =
                    "data:image/svg+xml;utf8," +
                    encodeURIComponent(
                      `<svg xmlns="http://www.w3.org/2000/svg" width="770" height="560" viewBox="0 0 770 560"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#15151a"/><stop offset="100%" stop-color="#272730"/></linearGradient></defs><rect width="770" height="560" rx="24" fill="url(#g)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" fill-opacity="0.28" font-family="sans-serif" font-size="28" font-weight="600">${project.title.replace(/[<>&"]/g, "")}</text></svg>`,
                    );
                }
              }}
            />
          </div>
        ))}
      </SwiperDynamic>
      <div className="container">
        <div className="row">
          <div className="col-lg-5">
            <div className="sec-2-home-5__card sec-2-home-5__card--list d-flex align-items-center">
              <ul className="sec-2-home-5__list list-unstyled mb-0">
                <li className="sec-2-home-5__list-item">
                  <h6 className="mb-0 fw-600">Challenge &amp; Approach</h6>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-7">
            <p className="fz-font-xl neutral-900 mt-40">{challengeText}</p>
            <ul className="ps-4 mt-3">
              <li className="neutral-950">
                Deep analysis of user workflows and core product goals
              </li>
              <li className="neutral-950">
                Clear information architecture and conversion-focused user flows
              </li>
              <li className="neutral-950">
                Modular UI components for consistency and long-term scalability
              </li>
              <li className="neutral-950">
                Visual hierarchy engineered for readability, speed, and focus
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="row">
          <div className="col-12 py-5">
            <img
              src="/assets/imgs/pages/img-181.webp"
              alt={`${project.title} full width layout showcase`}
              width={1200}
              height={700}
              className="w-100"
              loading="lazy"
            />
          </div>
          <div className="col-lg-5">
            <div className="sec-2-home-5__card sec-2-home-5__card--list d-flex align-items-center">
              <ul className="sec-2-home-5__list list-unstyled mb-0">
                <li className="sec-2-home-5__list-item">
                  <h6 className="mb-0 fw-600">The Solution</h6>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-7">
            <p className="fz-font-xl neutral-900 mt-40">{solutionText}</p>
            <h6 className="py-3">Key Highlights</h6>
            <ul className="ps-4">
              {featureTags.map((feat, idx) => (
                <li key={`${feat}-${idx}`} className="neutral-950">
                  {feat}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="row">
          <div className="col-md-6 py-5">
            <img
              src="/assets/imgs/pages/img-182.webp"
              alt={`${project.title} visual detail one`}
              width={600}
              height={400}
              className="w-100"
              loading="lazy"
            />
          </div>
          <div className="col-md-6 py-5">
            <img
              src="/assets/imgs/pages/img-183.webp"
              alt={`${project.title} visual detail two`}
              width={600}
              height={400}
              className="w-100"
              loading="lazy"
            />
          </div>
          <div className="col-lg-5">
            <div className="sec-2-home-5__card sec-2-home-5__card--list d-flex align-items-center">
              <ul className="sec-2-home-5__list list-unstyled mb-0">
                <li className="sec-2-home-5__list-item">
                  <h6 className="mb-0 fw-600">Outcome</h6>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-7">
            <p className="fz-font-xl fw-500 neutral-900 mt-40">{outcomeText}</p>
            <div className="py-3 border-bottom-100" />
            <div className="testimonial-author d-flex align-items-start mb-0 gap-4 pt-60 w-lg-75">
              <div>
                <div className="testimonial-left-img size-50 rounded-3 overflow-hidden">
                  <img
                    src="/assets/imgs/template/avatar/avatar-20.webp"
                    alt="Elena Morrison"
                    width={50}
                    height={50}
                    className="img-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="testimonial-content">
                <p className="fz-3xl neutral-900 fw-400">
                  &ldquo;H Moni completely transformed how we present our brand
                  online. The strategic mindset and attention to detail resulted
                  in a digital experience that feels both refined and
                  high-performing.&rdquo;
                </p>
                <h6 className="testimonial-content-author-name fw-600 mb-0 fz-font-md">
                  Elena Morrison
                </h6>
                <p className="testimonial-content-author-position m-0 fz-font-label">
                  Product &amp; Creative Lead
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
