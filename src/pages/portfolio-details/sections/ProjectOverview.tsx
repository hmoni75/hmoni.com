import { Link } from "react-router-dom";
import SwiperDynamic from "@/shared/components/SwiperDynamic";
import { getImgSrc, type Project } from "@/services/api";

const ARROW_SVG = (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
      fill="currentColor"
    />
  </svg>
);

const FALLBACK_GALLERY = [
  "/assets/imgs/pages/img-177.webp",
  "/assets/imgs/pages/img-176.webp",
  "/assets/imgs/pages/img-178.webp",
  "/assets/imgs/pages/img-179.webp",
  "/assets/imgs/pages/img-180.webp",
];

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="d-flex justify-content-between border-bottom-100 py-4">
      <p className="fz-font-md neutral-900 mb-0">{label}</p>
      <p className="fz-font-lg fw-600 mb-0 neutral-900">{value}</p>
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
  const title = project?.title || "Nebula";
  const subtitle =
    project?.service || project?.category || "Brand Identity & Product Design";
  const client = project?.client || project?.location || "Studio Partner";
  const releaseDate = project?.release_date || "2026";
  const role = project?.role || project?.service || "Lead Designer & Engineer";
  const duration = project?.duration || project?.size || "6 Weeks";
  const category = project?.category || "";
  const location =
    project?.location && project.location !== client ? project.location : "";
  const intro =
    project?.intro ||
    project?.description ||
    "A comprehensive brand and digital product engagement focused on sculpting a distinctive, modern, and high-performing user experience.";
  const challenge =
    project?.challenge ||
    "The challenge was balancing refined editorial visual identity with fast, accessible interaction patterns across both desktop and mobile product touchpoints.";
  const solution =
    project?.solution ||
    "We built a modular design system, expressive typography hierarchy, and production-ready architecture tailored to long-term scalability.";
  const outcome =
    project?.outcome ||
    "Delivered a cohesive, high-converting digital presence that strengthened brand recognition and measurably elevated user engagement.";
  const tags =
    project?.tags && project.tags.length > 0
      ? project.tags
      : [
          "Deep analysis of user behavior and product goals",
          "Clear information architecture and user flows",
          "Modular UI components for consistency and scalability",
          "Visual hierarchy focused on usability and conversion",
        ];
  const areCompactTags = tags.every((t) => t.length <= 36);

  // Use only authentic CMS gallery screens when a project is loaded — never pad with unrelated template stock photos.
  const cmsGallery = project
    ? (project.images || []).map((s) => s.trim()).filter(Boolean)
    : FALLBACK_GALLERY;

  // Partition screens cleanly so no uploaded image repeats across the slider, hero feature, and 2-up detail grid:
  // - 0 screens: no slider, cover shown as full-width feature, no bottom split
  // - 1 screen: no slider, cover shown as full-width feature, 1 screen shown full-width before Outcome (if distinct)
  // - 2-3 screens: top 2-column slider shows all gallery screens, cover shown as full-width feature
  // - 4+ screens: top 2-column slider shows first N-2 screens, cover shown as full-width feature, bottom 2-up grid shows final 2 screens
  const showSlider = cmsGallery.length >= 2;
  const sliderImages =
    cmsGallery.length >= 4 ? cmsGallery.slice(0, -2) : cmsGallery;

  const featureImg = getImgSrc(
    project?.img || cmsGallery[0],
    "/assets/imgs/pages/img-181.webp",
  );

  const singleDetailImg =
    cmsGallery.length === 1 && cmsGallery[0] !== project?.img
      ? getImgSrc(cmsGallery[0], "/assets/imgs/pages/img-182.webp")
      : null;

  const splitPair =
    cmsGallery.length >= 4
      ? [
          getImgSrc(
            cmsGallery[cmsGallery.length - 2],
            "/assets/imgs/pages/img-182.webp",
          ),
          getImgSrc(
            cmsGallery[cmsGallery.length - 1],
            "/assets/imgs/pages/img-183.webp",
          ),
        ]
      : null;

  const demoUrl = project?.demo_url?.trim() || "";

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
            <InfoRow label="Client" value={client} />
            {location ? <InfoRow label="Location" value={location} /> : null}
            <InfoRow label="Release Date" value={releaseDate} />
            <InfoRow label="Role" value={role} />
            <InfoRow label="Duration" value={duration} />
            <p className="fz-font-2xl fw-400 neutral-900 mt-40">{intro}</p>
          </div>
        </div>
      </div>

      {showSlider && (
        <SwiperDynamic
          key={`${project?.id || "default"}-${sliderImages.length}`}
          className="swiper about-me-slider-active pt-60 mb-60 at-item-anime-area"
          slidesPerView={2}
          spaceBetween={24}
          loop={sliderImages.length > 2}
          breakpoints={{
            576: { slidesPerView: 1, spaceBetween: 24 },
            768: { slidesPerView: 1, spaceBetween: 24 },
            992: { slidesPerView: 2, spaceBetween: 30 },
          }}
        >
          {sliderImages.map((src, index) => (
            <div
              key={`${src}-${index}`}
              className="about-me-slider-thumb at-item-anime marque"
            >
              <img
                src={getImgSrc(src, "/assets/imgs/pages/img-177.webp")}
                alt={`${title} showcase ${index + 1}`}
                width={770}
                height={560}
                className="w-100 rounded-4"
                style={{ objectFit: "cover" }}
                loading="lazy"
              />
            </div>
          ))}
        </SwiperDynamic>
      )}

      <div className={`container ${showSlider ? "" : "mt-50"}`.trim()}>
        <div className="row">
          <div className="col-lg-5">
            <div className="sec-2-home-5__card sec-2-home-5__card--list d-flex align-items-center">
              <ul className="sec-2-home-5__list list-unstyled mb-0">
                <li className="sec-2-home-5__list-item">
                  <h6 className="mb-0 fw-600">Challenge & Approach</h6>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-7">
            <p className="fz-font-xl neutral-900 mt-40">{challenge}</p>
            {areCompactTags ? (
              <div className="d-flex flex-wrap gap-2 mt-4">
                {tags.map((item, idx) => (
                  <span
                    key={idx}
                    className="border rounded-pill px-3 py-1 fz-font-sm neutral-900"
                  >
                    {item}
                  </span>
                ))}
              </div>
            ) : (
              <ul className="ps-4 mt-4">
                {tags.map((item, idx) => (
                  <li key={idx} className="neutral-950">
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-12 py-5">
            <img
              src={featureImg}
              alt={title}
              width={1200}
              height={700}
              className="w-100 rounded-4"
              style={{ objectFit: "cover" }}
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
            <p className="fz-font-xl neutral-900 mt-40">{solution}</p>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          {singleDetailImg ? (
            <div className="col-12 py-5">
              <img
                src={singleDetailImg}
                alt={`${title} detail`}
                width={1200}
                height={700}
                className="w-100 rounded-4"
                style={{ objectFit: "cover" }}
                loading="lazy"
              />
            </div>
          ) : null}
          {splitPair ? (
            <>
              <div className="col-md-6 py-5">
                <img
                  src={splitPair[0]}
                  alt={`${title} detail 1`}
                  width={600}
                  height={400}
                  className="w-100 rounded-4"
                  style={{ objectFit: "cover" }}
                  loading="lazy"
                />
              </div>
              <div className="col-md-6 py-5">
                <img
                  src={splitPair[1]}
                  alt={`${title} detail 2`}
                  width={600}
                  height={400}
                  className="w-100 rounded-4"
                  style={{ objectFit: "cover" }}
                  loading="lazy"
                />
              </div>
            </>
          ) : null}
          <div className={`col-lg-5 ${singleDetailImg || splitPair ? "" : "mt-50"}`.trim()}>
            <div className="sec-2-home-5__card sec-2-home-5__card--list d-flex align-items-center">
              <ul className="sec-2-home-5__list list-unstyled mb-0">
                <li className="sec-2-home-5__list-item">
                  <h6 className="mb-0 fw-600">Outcome</h6>
                </li>
              </ul>
            </div>
          </div>
          <div className={`col-lg-7 ${singleDetailImg || splitPair ? "" : "mt-lg-50"}`.trim()}>
            <p className="fz-font-xl fw-500 neutral-900 mt-40">{outcome}</p>
          </div>
        </div>

        {(prevLink || nextLink) && (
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
        )}
      </div>
    </section>
  );
}
