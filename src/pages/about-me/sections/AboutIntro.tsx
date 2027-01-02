import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";
import {
  downloadCv,
  getAboutExperiencesData,
  getImgSrc,
  readCachedAboutConfig,
  readCachedExperience,
  type AboutPageConfig,
  type ExperienceItem,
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

const ARROW_CIRCLE_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="15"
    viewBox="0 0 16 15"
    fill="none"
  >
    <path
      d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z"
      fill="currentColor"
    />
  </svg>
);

function isExternalHref(href: string): boolean {
  return (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  );
}

export default function AboutIntro() {
  const [experiences, setExperiences] =
    useState<ExperienceItem[]>(readCachedExperience);
  const [config, setConfig] = useState<AboutPageConfig>(readCachedAboutConfig);

  useEffect(() => {
    let active = true;
    getAboutExperiencesData()
      .then(({ items, config: nextCfg }) => {
        if (!active) return;
        setExperiences((prev) =>
          JSON.stringify(prev) === JSON.stringify(items) ? prev : items,
        );
        setConfig((prev) =>
          JSON.stringify(prev) === JSON.stringify(nextCfg) ? prev : nextCfg,
        );
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const ctaHref = (config.aboutPrimaryCtaLink || "/portfolio").trim();
  const ctaText = (config.aboutPrimaryCtaText || "See my work").trim();
  const showCv = config.aboutShowCvButton !== "false";
  const bannerSrc = getImgSrc(
    config.aboutBannerImg,
    "/assets/imgs/pages/img-137.webp",
  );

  return (
    <section className="sec-1-about pt-150 overflow-hidden">
      <div className="container pb-70">
        <div className="row align-items-end g-4">
          <div className="col-xxl-6 col-lg-7 h-100">
            <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase">
                <span className="text-1">{config.aboutGreeting}</span>
                <span className="text-2">{config.aboutGreeting}</span>
              </span>
              <i>
                {ARROW_SVG}
                {ARROW_SVG}
              </i>
            </span>
            <h1
              key={config.aboutTitle}
              className="section-title fw-600 fz-ds-1 lh-1 reveal-text"
            >
              <RevealText>{config.aboutTitle}</RevealText>
            </h1>
            <p className="mb-0 fz-font-lg fw-600 neutral-900">
              {config.aboutIntroBio}
            </p>
          </div>
          <div className="col-lg-5 ms-auto">
            <div className="d-flex flex-wrap justify-content-lg-end align-items-center gap-4">
              {ctaText ? (
                <div
                  className="at-btn-group at_fade_anim"
                  data-delay=".4"
                  data-fade-from="bottom"
                  data-ease="bounce"
                >
                  {isExternalHref(ctaHref) ? (
                    <>
                      <a
                        className="at-btn-circle"
                        href={ctaHref}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {ARROW_CIRCLE_SVG}
                      </a>
                      <a
                        className="at-btn z-index-1"
                        href={ctaHref}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {ctaText}
                      </a>
                      <a
                        className="at-btn-circle"
                        href={ctaHref}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {ARROW_CIRCLE_SVG}
                      </a>
                    </>
                  ) : (
                    <>
                      <Link className="at-btn-circle" to={ctaHref}>
                        {ARROW_CIRCLE_SVG}
                      </Link>
                      <Link className="at-btn z-index-1" to={ctaHref}>
                        {ctaText}
                      </Link>
                      <Link className="at-btn-circle" to={ctaHref}>
                        {ARROW_CIRCLE_SVG}
                      </Link>
                    </>
                  )}
                </div>
              ) : null}

              {showCv ? (
                <button
                  type="button"
                  onClick={() => downloadCv()}
                  className="at-btn common-black border-bottom-900 text-uppercase bg-transparent rounded-0 p-0 pb-2 border-0"
                  style={{ cursor: "pointer" }}
                >
                  <span className="text-uppercase">
                    <span className="text-1">Download CV</span>
                    <span className="text-2">Download CV</span>
                  </span>
                  <i>
                    {ARROW_SVG}
                    {ARROW_SVG}
                  </i>
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div className="at-banner-thumb overflow-hidden scale-up-img">
        <img
          className="img-cover scale-up"
          data-speed=".4"
          src={bannerSrc}
          alt="H Moni"
          width={3840}
          height={1500}
          decoding="async"
          fetchPriority="high"
        />
      </div>

      {experiences.length > 0 ? (
        <div className="container pt-100 pb-100">
          <div className="row g-5">
            <div className="col-lg-3">
              <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                <span className="text-uppercase">
                  <span className="text-1">{config.experienceEyebrow}</span>
                  <span className="text-2">{config.experienceEyebrow}</span>
                </span>
                <i>
                  {ARROW_SVG}
                  {ARROW_SVG}
                </i>
              </span>
              <h3 className="mb-0">{config.experienceTitle}</h3>
              <h6 key={config.experienceSubtitle} className="fz-font-lg reveal-text">
                <RevealText>{config.experienceSubtitle}</RevealText>
              </h6>
            </div>
            <div className="col-lg-8 ms-lg-auto block-journey">
              <div className="journey-list-wrap">
                <div className="journey-list-line" aria-hidden />
                <ul className="journey-list" role="list">
                  {experiences.map((exp, i) => {
                    const href = (exp.company_url || "").trim();
                    const titleLine = exp.company
                      ? `${exp.role} [ ${exp.company} ]`
                      : exp.role;
                    return (
                      <li
                        key={exp.id || i}
                        className="journey-list__item border-bottom-100"
                      >
                        <span className="journey-list__date neutral-900">
                          {exp.period}
                        </span>
                        <div className="journey-list__body">
                          <h6 className="journey-list__title neutral-900">
                            {titleLine}
                          </h6>
                          {exp.description ? (
                            <p className="journey-list__desc neutral-500">
                              {exp.description}
                            </p>
                          ) : null}
                        </div>
                        {href ? (
                          isExternalHref(href) ? (
                            <a
                              href={href}
                              target="_blank"
                              rel="noreferrer"
                              className="journey-list__link neutral-900"
                              aria-label={`Visit ${exp.company || exp.role}`}
                            >
                              {ARROW_SVG}
                            </a>
                          ) : (
                            <Link
                              to={href}
                              className="journey-list__link neutral-900"
                              aria-label={`View ${exp.company || exp.role}`}
                            >
                              {ARROW_SVG}
                            </Link>
                          )
                        ) : (
                          <span
                            className="journey-list__link neutral-900"
                            aria-hidden="true"
                          >
                            {ARROW_SVG}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
