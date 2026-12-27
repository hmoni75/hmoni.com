import { useState } from "react";
import { Link } from "react-router-dom";
import { getImgSrc, type BlogItem } from "@/services/api";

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

const LINKEDIN_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M15.3352 15.339H12.6697V11.1622C12.6697 10.1662 12.6495 8.8845 11.2807 8.8845C9.89102 8.8845 9.67872 9.9683 9.67872 11.0887V15.339H7.01322V6.75H9.57372V7.9207H9.60822C9.96602 7.2457 10.836 6.53325 12.1357 6.53325C14.8365 6.53325 15.336 8.3108 15.336 10.6245L15.3352 15.339ZM4.00275 5.57475C3.14475 5.57475 2.4555 4.88025 2.4555 4.026C2.4555 3.1725 3.1455 2.47875 4.00275 2.47875C4.85775 2.47875 5.55075 4.88025 4.00275 5.57475ZM5.33925 15.339H2.66625V6.75H5.33925V15.339ZM16.6687 0H1.32825C0.594 0 0 0.5805 0 1.29675V16.7033C0 17.4202 0.594 18 1.32825 18H16.6665C17.4 18 18 17.4202 18 16.7033V1.29675C18 0.5805 17.4 0 16.6665 0H16.6687Z"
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

function sanitizeAndResolveRichHtml(raw: string): string {
  return raw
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

export default function Article({
  post,
  allPosts = [],
}: {
  post?: BlogItem | null;
  allPosts?: BlogItem[];
}) {
  const [copied, setCopied] = useState(false);

  const title =
    post?.title || "Designing Digital Experiences That Connect Brands and People";
  const tag = post?.tag || "UI / UX Design";
  const catSlug =
    tag
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "design";
  const author = post?.author || "H Moni";
  const dateStr = post?.date_str || post?.date || "2026";
  const readingTime = post?.reading_time || 4;
  const excerpt = post?.excerpt || "";
  const coverImg = getImgSrc(
    post?.img || post?.image,
    "/assets/imgs/pages/img-212.webp",
  );

  const htmlBody =
    post?.content_html && /<[a-z][\s\S]*>/i.test(post.content_html)
      ? sanitizeAndResolveRichHtml(post.content_html)
      : "";

  const paragraphs = (post?.content || "")
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const currentIdx = post
    ? allPosts.findIndex((item) => item.id === post.id)
    : -1;
  const prevPost =
    currentIdx > 0
      ? allPosts[currentIdx - 1]
      : allPosts.length > 1
        ? allPosts[allPosts.length - 1]
        : null;
  const nextPost =
    currentIdx >= 0 && currentIdx < allPosts.length - 1
      ? allPosts[currentIdx + 1]
      : allPosts.length > 1
        ? allPosts[0]
        : null;

  const rawHref =
    typeof window !== "undefined"
      ? window.location.href
      : `https://hmoni.com/blog-details?slug=${encodeURIComponent(post?.slug || "")}`;
  const shareUrl = encodeURIComponent(rawHref);
  const shareTitle = encodeURIComponent(title);

  function handleCopyLink() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(rawHref)
        .then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2200);
        })
        .catch(() => {});
    }
  }

  return (
    <section className="sec-1-blog-details overflow-hidden pt-150 pb-100">
      <style>{`
        .cms-article-prose {
          font-size: 1.15rem;
          line-height: 1.8;
          color: var(--at-neutral-900, #18181b);
        }
        .cms-article-prose p {
          margin: 0 0 1.35rem;
        }
        .cms-article-prose h2 {
          font-size: 1.85rem;
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.3;
          margin: 2.2rem 0 0.85rem;
        }
        .cms-article-prose h3 {
          font-size: 1.45rem;
          font-weight: 600;
          letter-spacing: -0.015em;
          line-height: 1.35;
          margin: 1.85rem 0 0.7rem;
        }
        .cms-article-prose h4 {
          font-size: 1.2rem;
          font-weight: 600;
          line-height: 1.4;
          margin: 1.5rem 0 0.55rem;
        }
        .cms-article-prose ul,
        .cms-article-prose ol {
          padding-left: 1.45rem;
          margin: 0 0 1.45rem;
        }
        .cms-article-prose li {
          margin-bottom: 0.45rem;
        }
        .cms-article-prose blockquote {
          margin: 1.8rem 0;
          padding: 1.1rem 1.5rem;
          border-left: 3px solid #18181b;
          background: rgba(24, 24, 27, 0.035);
          border-radius: 0 12px 12px 0;
          font-style: italic;
        }
        .cms-article-prose pre {
          background: #111116;
          color: #f4f4f6;
          padding: 1.15rem 1.35rem;
          border-radius: 14px;
          overflow-x: auto;
          font-size: 0.92rem;
          line-height: 1.65;
          margin: 1.65rem 0;
        }
        .cms-article-prose code {
          background: rgba(24, 24, 27, 0.07);
          padding: 0.15rem 0.4rem;
          border-radius: 6px;
          font-size: 0.9em;
        }
        .cms-article-prose pre code {
          background: transparent;
          padding: 0;
          color: inherit;
        }
        .cms-article-prose hr {
          border: 0;
          border-top: 1px solid rgba(24, 24, 27, 0.14);
          margin: 2.2rem 0;
        }
        .cms-article-prose img {
          display: block;
          width: 100%;
          max-width: 100%;
          height: auto;
          border-radius: 16px;
          margin: 2rem 0;
          object-fit: cover;
        }
        .cms-article-prose a {
          text-decoration: underline;
          text-underline-offset: 3px;
        }
      `}</style>

      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-8 mx-auto">
            <div className="nav-menu d-flex align-items-center gap-2 pb-2">
              <Link to="/blog" className="nav-menu__item neutral-900">
                Blog
              </Link>
              <span className="nav-menu__item-separator">{CHEVRON_SVG}</span>
              <Link
                to={`/blog?category=${encodeURIComponent(catSlug)}`}
                className="nav-menu__item neutral-500 text-decoration-none"
              >
                {tag}
              </Link>
            </div>

            <h1 className="fz-ds-2 fw-600 lh-1 mb-0">{title}</h1>

            <div className="d-flex flex-column flex-md-row align-items-md-end gap-3 justify-content-between pt-30">
              <div className="d-flex align-items-center gap-3">
                <div
                  className="size-56 rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{
                    width: 52,
                    height: 52,
                    background: "#111116",
                    color: "#48FF76",
                    fontWeight: 700,
                    fontSize: 22,
                    letterSpacing: "-0.03em",
                  }}
                  aria-hidden="true"
                >
                  h
                </div>
                <div>
                  <h6 className="mb-0">{author}</h6>
                  <span className="nav-menu__item fz-font-sm neutral-500">
                    {dateStr} · {readingTime} min read
                  </span>
                </div>
              </div>

              <div className="d-flex align-items-center gap-4">
                <span className="nav-menu__item fz-font-label fw-600 neutral-500">
                  {copied ? "LINK COPIED!" : "SHARE THIS ARTICLE"}
                </span>
                <ul className="at-social-list list-unstyled d-flex flex-wrap align-items-end gap-md-4 gap-3 mb-0">
                  <li>
                    <a
                      href={`https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      className="at-social__link d-flex align-items-center gap-2"
                      aria-label="Share on X / Twitter"
                    >
                      {TWITTER_SVG}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      className="at-social__link d-flex align-items-center gap-2"
                      aria-label="Share on Facebook"
                    >
                      {FACEBOOK_SVG}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      className="at-social__link d-flex align-items-center gap-2"
                      aria-label="Share on LinkedIn"
                    >
                      {LINKEDIN_SVG}
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="at-social__link d-flex align-items-center gap-2 bg-transparent border-0 p-0"
                      aria-label="Copy article link"
                      title="Copy article link"
                    >
                      {COPY_LINK_SVG}
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-12 py-5 text-center">
            <img
              src={coverImg}
              className="img-fluid rounded-4"
              alt={title}
              width={1720}
              height={789}
              style={{ maxHeight: 680, objectFit: "cover", width: "100%" }}
              loading="lazy"
            />
          </div>

          <div className="col-lg-8 mx-auto">
            <div className="content">
              {excerpt ? (
                <h6 className="fz-font-2xl fw-400 mb-50">{excerpt}</h6>
              ) : null}

              {htmlBody ? (
                <div
                  className="cms-article-prose fz-font-lg neutral-900"
                  dangerouslySetInnerHTML={{ __html: htmlBody }}
                />
              ) : paragraphs.length > 0 ? (
                paragraphs.map((para, idx) => (
                  <p key={idx} className="fz-font-lg neutral-900 mb-4">
                    {para}
                  </p>
                ))
              ) : null}

              <div className="border-top-100 py-5 mt-5">
                <div className="d-flex flex-wrap align-items-center justify-content-center gap-2">
                  <Link
                    to={`/blog?category=${encodeURIComponent(catSlug)}`}
                    className="at-btn filter-btn btn-sm"
                  >
                    {tag}
                  </Link>
                  <Link to="/blog" className="at-btn filter-btn btn-sm">
                    All Journal Articles
                  </Link>
                </div>
              </div>

              {prevPost || nextPost ? (
                <div className="row">
                  {prevPost ? (
                    <div className="col-md-5 me-auto d-flex flex-column gap-2">
                      <Link
                        to={`/blog-details?slug=${encodeURIComponent(prevPost.slug)}`}
                        aria-label="Previous article"
                      >
                        {PREV_SVG}
                        <span className="text-uppercase"> Prev</span>
                      </Link>
                      <h6 className="fw-600">
                        <Link
                          to={`/blog-details?slug=${encodeURIComponent(prevPost.slug)}`}
                        >
                          {prevPost.title}
                        </Link>
                      </h6>
                    </div>
                  ) : null}
                  {nextPost && nextPost.id !== prevPost?.id ? (
                    <div className="col-md-5 ms-auto d-flex flex-column gap-2 text-end">
                      <Link
                        to={`/blog-details?slug=${encodeURIComponent(nextPost.slug)}`}
                        aria-label="Next article"
                      >
                        <span className="text-uppercase">Next </span>
                        {NEXT_SVG}
                      </Link>
                      <h6 className="fw-600">
                        <Link
                          to={`/blog-details?slug=${encodeURIComponent(nextPost.slug)}`}
                        >
                          {nextPost.title}
                        </Link>
                      </h6>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
