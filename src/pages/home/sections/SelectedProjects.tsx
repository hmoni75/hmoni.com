import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";
import {
  getImgSrc,
  getProjects,
  readCachedProjects,
  type Project,
} from "@/services/api";

const ARROW_ICON = (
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

const LIVE_PREVIEW_ARROW_ICON = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M7 17L17 7M17 7H8M17 7V16"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function formatCardMeta(p: Project): string {
  const base = (p.location || p.client || "").trim();
  const year = (p.release_date || "").trim();
  if (base && year && !base.includes(year)) {
    return `${base} — ${year}`;
  }
  return base || year || "GLOBAL — 2026";
}

function resolveLivePreviewUrl(p: Project): string {
  const raw = (p.demo_url || "").trim();
  if (!raw || raw === "#") return "";
  if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
  if (
    !raw.startsWith("/") &&
    /^(www\.|[a-z0-9-]+(\.[a-z0-9-]+)+)(\/.*)?$/i.test(raw)
  ) {
    return `https://${raw}`;
  }
  return "";
}

export default function Section3() {
  const [projects, setProjects] = useState<Project[]>(readCachedProjects);
  const [isLoading, setIsLoading] = useState<boolean>(
    () => projects.length === 0,
  );

  useEffect(() => {
    let isMounted = true;
    getProjects()
      .then((data) => {
        if (!isMounted) return;
        if (Array.isArray(data)) {
          setProjects((prev) =>
            JSON.stringify(prev) === JSON.stringify(data) ? prev : data,
          );
        }
        setIsLoading(false);
      })
      .catch(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const visibleProjects = useMemo(() => {
    const featured = projects.filter((p) => p.featured !== false);
    return featured.length > 0 ? featured : projects.slice(0, 4);
  }, [projects]);

  return (
    <section className="sec-3-home-13" aria-label="Selected Projects">
      <style>{`
        @keyframes projShimmerWave {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .proj-skeleton-card {
          width: 100%;
          height: 380px;
          border-radius: 20px;
          background: linear-gradient(90deg, #18181b 25%, #27272a 50%, #18181b 75%);
          background-size: 200% 100%;
          animation: projShimmerWave 1.8s infinite linear;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
      `}</style>

      <div className="sec-3-home-13__inner">
        <header className="sec-3-home-13__header">
          <div className="sec-3-home-13__head-text">
            <div
              className="sec-3-home-13__label at_fade_anim"
              data-fade-from="left"
              data-delay=".05"
            >
              <span
                className="sec-3-home-13__label-dot"
                aria-hidden="true"
              ></span>
              <span className="sec-3-home-13__label-text">
                SELECTED PROJECTS
              </span>
            </div>
            <h2 className="sec-3-home-13__title mb-0 reveal-text">
              <RevealText>Recent works that define </RevealText>
              <span className="sec-3-home-13__title-italic">
                <RevealText>my architectural vision.</RevealText>
              </span>
            </h2>
          </div>

          <div
            className="at-btn-group at_fade_anim"
            data-delay=".4"
            data-fade-from="bottom"
            data-ease="bounce"
          >
            <Link className="at-btn-circle" to="/portfolio">
              {ARROW_ICON}
            </Link>
            <Link className="at-btn z-index-1" to="/portfolio">
              View latest projects
            </Link>
            <Link className="at-btn-circle" to="/portfolio">
              {ARROW_ICON}
            </Link>
          </div>
        </header>

        <div className="sec-3-home-13__list">
          {isLoading && visibleProjects.length === 0 ? (
            <div className="d-flex flex-column gap-4 w-100 py-3">
              <div className="proj-skeleton-card"></div>
              <div className="proj-skeleton-card"></div>
            </div>
          ) : (
            visibleProjects.map((p, i) => {
              const detailLink =
                p.link && p.link !== "/portfolio-details-1"
                  ? p.link
                  : `/portfolio-details-1?id=${p.id}`;
              const livePreviewUrl = resolveLivePreviewUrl(p);
              const clientValue = (
                p.client ||
                p.location ||
                "Studio Partner"
              ).trim();
              const releaseDateValue = (p.release_date || "2026").trim();
              const roleValue = (
                p.role ||
                p.service ||
                p.category ||
                "Lead Designer & Engineer"
              ).trim();
              const durationValue = (p.duration || p.size || "6 Weeks").trim();

              return (
                <article key={p.id || i} className="sec-3-home-13__card">
                  <div className="sec-3-home-13__card-meta">
                    <p className="sec-3-home-13__card-loc mb-0">
                      {formatCardMeta(p)}
                    </p>
                    <h3 className="sec-3-home-13__card-title mb-0 reveal-text">
                      <RevealText>{p.title}</RevealText>
                    </h3>
                    <Link className="sec-3-home-13__card-link" to={detailLink}>
                      <span>VIEW DETAILS</span>
                      <span
                        className="sec-3-home-13__card-link-dots"
                        aria-hidden="true"
                      >
                        • • •
                      </span>
                    </Link>
                  </div>

                  <Link
                    className="sec-3-home-13__card-media anim-zoomin-wrap"
                    to={detailLink}
                  >
                    <img
                      className="anim-zoomin"
                      data-speed=".8"
                      src={getImgSrc(p.img)}
                      alt={p.title}
                      loading="lazy"
                    />
                  </Link>

                  <div className="sec-3-home-13__card-info">
                    <p className="sec-3-home-13__card-desc mb-0">
                      {p.description ||
                        p.intro ||
                        "Bespoke digital architecture and engineering."}
                    </p>

                    <dl className="sec-3-home-13__card-specs mb-0">
                      <div className="sec-3-home-13__card-row">
                        <dt>CLIENT</dt>
                        <dd>{clientValue}</dd>
                      </div>
                      <div className="sec-3-home-13__card-row">
                        <dt>RELEASE DATE</dt>
                        <dd>{releaseDateValue}</dd>
                      </div>
                      <div className="sec-3-home-13__card-row">
                        <dt>ROLE</dt>
                        <dd>{roleValue}</dd>
                      </div>
                      <div className="sec-3-home-13__card-row">
                        <dt>DURATION</dt>
                        <dd>{durationValue}</dd>
                      </div>
                    </dl>

                    <div className="sec-3-home-13__card-actions">
                      {livePreviewUrl ? (
                        <a
                          href={livePreviewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sec-3-home-13__live-btn"
                        >
                          <span>Live Preview</span>
                          {LIVE_PREVIEW_ARROW_ICON}
                        </a>
                      ) : (
                        <Link
                          to={detailLink}
                          className="sec-3-home-13__live-btn"
                        >
                          <span>Live Preview</span>
                          {LIVE_PREVIEW_ARROW_ICON}
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
