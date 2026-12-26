import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CMS_ADMIN_ORIGIN,
  ensureVisibleDataImage,
  getImgSrc,
  type BlogItem,
} from "@/services/api";

const CHEVRON_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="6"
    height="11"
    viewBox="0 0 6 11"
    fill="none"
  >
    <path
      d="M0.666992 0.666672L5.33366 5.33334L0.666992 10"
      stroke="#585959"
      strokeWidth="1.33333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TWITTER_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 16 15"
    fill="none"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M0 0H5.25L8.98421 5.21053L13.5 0H15.5L9.8895 6.47368L16 15H10.75L7.01579 9.7895L2.5 15H0.5L6.11053 8.52632L0 0ZM11.5204 13.5L2.92043 1.5H4.47957L13.0796 13.5H11.5204Z"
      fill="currentColor"
    />
  </svg>
);

const FACEBOOK_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M12.4024 18V11.0344H14.7347L15.0838 8.3265H12.4024V6.59765C12.4024 5.81364 12.62 5.27934 13.7443 5.27934L15.1783 5.27867V2.85676C14.9302 2.82382 14.0791 2.75006 13.0888 2.75006C11.0213 2.75006 9.606 4.01198 9.606 6.32952V8.3265H7.2677V11.0344H9.606V18H1C0.44772 18 0 17.5523 0 17V1C0 0.44772 0.44772 0 1 0H17C17.5523 0 18 0.44772 18 1V17C18 17.5523 17.5523 18 17 18H12.4024Z"
      fill="currentColor"
    />
  </svg>
);

const COPY_LINK_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

const PREV_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="13"
    viewBox="0 0 14 13"
    fill="none"
  >
    <path
      d="M3.19036 5.64852H13.3333V7.31518H3.19036L7.66033 11.7851L6.48183 12.9636L0 6.48185L6.48183 0L7.66033 1.17851L3.19036 5.64852Z"
      fill="currentColor"
    />
  </svg>
);

const NEXT_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    viewBox="0 0 22 22"
    fill="none"
  >
    <path
      d="M12.5 6.5L17.2143 11L12.5 15.5"
      stroke="currentColor"
      strokeWidth="1.28571"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16.9999 11H4.78564"
      stroke="currentColor"
      strokeWidth="1.28571"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

type ArticleProps = {
  article: BlogItem;
  prevArticle: BlogItem;
  nextArticle: BlogItem;
};

const FALLBACK_HERO_IMG = "/assets/imgs/pages/img-212.webp";

export default function Section1({
  article,
  prevArticle,
  nextArticle,
}: ArticleProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/blog-details?slug=${encodeURIComponent(article.slug)}`
      : `https://hmoni.com/blog-details?slug=${encodeURIComponent(article.slug)}`;

  const twitterShareHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(shareUrl)}`;
  const facebookShareHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;

  const handleCopyLink = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(shareUrl)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        })
        .catch(() => {});
    }
  };

  const richHtml = (article.content_html || "").trim();
  const hasRichHtml =
    richHtml.length > 0 &&
    /<(h[1-6]|p|ul|ol|blockquote|pre|img|strong|em|a)\b/i.test(richHtml);
  const resolvedRichHtml = hasRichHtml
    ? richHtml.replace(
        /src=(["'])\/uploads\//gi,
        `src=$1${CMS_ADMIN_ORIGIN}/uploads/`,
      )
    : "";

  const paragraphs = (article.content || "")
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const heroSrc = getImgSrc(article.image, FALLBACK_HERO_IMG);
  const prevHref = `/blog-details?slug=${encodeURIComponent(prevArticle.slug)}`;
  const nextHref = `/blog-details?slug=${encodeURIComponent(nextArticle.slug)}`;

  return (
    <section className="sec-1-blog-details overflow-hidden pt-150 pb-100">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-8 mx-auto">
            <div className="nav-menu d-flex align-items-center gap-2 pb-2">
              <Link to="/blog" className="nav-menu__item neutral-900">
                Blog
              </Link>
              <span className="nav-menu__item-separator">{CHEVRON_SVG}</span>
              <Link
                to={`/blog?category=${article.category}`}
                className="nav-menu__item neutral-500"
              >
                {article.tag}
              </Link>
            </div>
            <h1 className="h2 fw-600 lh-1 mb-0">{article.title}</h1>
            <div className="d-flex flex-column flex-md-row align-items-md-end gap-2 justify-content-between pt-30">
              <div className="d-flex align-items-center gap-2">
                <div
                  className="size-56 rounded-circle overflow-hidden d-flex align-items-center justify-content-center fw-700 text-white"
                  style={{
                    background:
                      "linear-gradient(135deg, #1f1f24 0%, #F0460E 100%)",
                    fontSize: "1rem",
                    letterSpacing: "0.04em",
                  }}
                  aria-hidden="true"
                >
                  HM
                </div>
                <div>
                  <h6 className="mb-0">
                    <Link to="/about-me">{article.author || "H Moni"}</Link>
                  </h6>
                  <span className="nav-menu__item fz-font-sm neutral-500">
                    {article.date}
                  </span>
                </div>
              </div>
              <div className="d-flex align-items-center gap-4">
                <span className="nav-menu__item fz-font-label fw-600 neutral-500">
                  SHARE THIS ARTICLE
                </span>
                <ul className="at-social-list list-unstyled d-flex flex-wrap align-items-center gap-md-4 gap-3 mb-0">
                  <li>
                    <a
                      href={twitterShareHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="at-social__link d-flex align-items-center gap-2"
                      aria-label="Share on X (Twitter)"
                    >
                      {TWITTER_SVG}
                    </a>
                  </li>
                  <li>
                    <a
                      href={facebookShareHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="at-social__link d-flex align-items-center gap-2"
                      aria-label="Share on Facebook"
                    >
                      {FACEBOOK_SVG}
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="at-social__link d-flex align-items-center gap-1 bg-transparent border-0 p-0"
                      aria-label="Copy article link"
                    >
                      {COPY_LINK_SVG}
                      {copied && (
                        <span className="fz-font-sm fw-600">Copied</span>
                      )}
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-12 py-5 text-center">
            <img
              src={heroSrc}
              className="img-fluid rounded-4"
              alt={article.title}
              width={1200}
              height={640}
              style={{ maxHeight: "640px", objectFit: "cover", width: "100%" }}
              loading="lazy"
              onLoad={(e) =>
                ensureVisibleDataImage(e.currentTarget, FALLBACK_HERO_IMG)
              }
              onError={(e) => {
                if (
                  e.currentTarget.src !==
                  window.location.origin + FALLBACK_HERO_IMG
                ) {
                  e.currentTarget.src = FALLBACK_HERO_IMG;
                }
              }}
            />
          </div>
          <div className="col-lg-8 mx-auto">
            <div className="content">
              <p className="fz-font-2xl fw-400 mb-60">{article.excerpt}</p>
              {hasRichHtml ? (
                <div
                  className="cms-rich-article fz-font-lg neutral-900 mb-60"
                  dangerouslySetInnerHTML={{ __html: resolvedRichHtml }}
                />
              ) : (
                <>
                  <div className="row mb-60 g-3">
                    <div className="col-md-6">
                      <img
                        src="/assets/imgs/pages/img-213.webp"
                        className="img-fluid rounded-3"
                        alt={`${article.title} visual study 1`}
                        width={600}
                        height={400}
                        loading="lazy"
                      />
                    </div>
                    <div className="col-md-6">
                      <img
                        src="/assets/imgs/pages/img-214.webp"
                        className="img-fluid rounded-3"
                        alt={`${article.title} visual study 2`}
                        width={600}
                        height={400}
                        loading="lazy"
                      />
                    </div>
                  </div>
                  {paragraphs.map((para, idx) => (
                    <p key={idx} className="fz-font-lg neutral-900">
                      {para}
                    </p>
                  ))}
                  <figure className="mt-60 mb-60">
                    <img
                      src="/assets/imgs/pages/img-215.webp"
                      alt="Design system and product workflow showcase"
                      width={1200}
                      height={600}
                      className="img-fluid rounded-3"
                      loading="lazy"
                    />
                    <figcaption className="text-center neutral-700 fst-italic mt-2">
                      Editorial showcase — H Moni Studio
                    </figcaption>
                  </figure>
                  <div className="row mb-60">
                    <div className="col-md-6">
                      <h6 className="fw-600">Clarity as a Design Principle</h6>
                      <p className="fz-font-lg neutral-900">
                        As digital products become more capable, clarity becomes
                        increasingly valuable. Clear hierarchies, intentional
                        spacing, and purposeful interactions reduce cognitive
                        load and keep experiences approachable across every
                        screen.
                      </p>
                    </div>
                    <div className="col-md-6">
                      <h6 className="fw-600">Aligning Design with Strategy</h6>
                      <p className="fz-font-lg neutral-900">
                        Enduring digital products emerge from close alignment
                        between visual craft, business goals, and clean frontend
                        engineering—ensuring products stay scalable and
                        trustworthy as teams grow.
                      </p>
                    </div>
                  </div>
                </>
              )}
              <div className="border-top-100 py-5">
                <div className="d-flex flex-wrap align-items-center justify-content-center gap-2">
                  <Link
                    to="/blog?category=design"
                    className={`at-btn filter-btn btn-sm${article.category === "design" ? " active" : ""}`}
                  >
                    UI / UX Design
                  </Link>
                  <Link
                    to="/blog?category=photography"
                    className={`at-btn filter-btn btn-sm${article.category === "photography" ? " active" : ""}`}
                  >
                    Photography
                  </Link>
                  <Link
                    to="/blog?category=marketing"
                    className={`at-btn filter-btn btn-sm${article.category === "marketing" ? " active" : ""}`}
                  >
                    Digital Marketing
                  </Link>
                </div>
              </div>
              <div className="row g-4">
                <div className="col-md-5 me-auto d-flex flex-column gap-2">
                  <Link to={prevHref} aria-label="Previous article">
                    {PREV_SVG}
                    <span className="text-uppercase"> Prev</span>
                  </Link>
                  <h6 className="fw-600">
                    <Link to={prevHref}>{prevArticle.title}</Link>
                  </h6>
                </div>
                <div className="col-md-5 ms-auto d-flex flex-column gap-2 text-md-end">
                  <Link to={nextHref} aria-label="Next article">
                    <span className="text-uppercase">Next </span>
                    {NEXT_SVG}
                  </Link>
                  <h6 className="fw-600">
                    <Link to={nextHref}>{nextArticle.title}</Link>
                  </h6>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

