import { Link } from "react-router-dom";
import { getImgSrc, type BlogItem } from "@/services/api";

const CHEVRON_SVG = (
  <svg xmlns="http://www.w3.org/2000/svg" width="6" height="11" viewBox="0 0 6 11" fill="none">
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
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 16 15" fill="none" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M0 0H5.25L8.98421 5.21053L13.5 0H15.5L9.8895 6.47368L16 15H10.75L7.01579 9.7895L2.5 15H0.5L6.11053 8.52632L0 0ZM11.5204 13.5L2.92043 1.5H4.47957L13.0796 13.5H11.5204Z"
      fill="currentColor"
    />
  </svg>
);

const FACEBOOK_SVG = (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path
      d="M12.4024 18V11.0344H14.7347L15.0838 8.3265H12.4024V6.59765C12.4024 5.81364 12.62 5.27934 13.7443 5.27934L15.1783 5.27867V2.85676C14.9302 2.82382 14.0791 2.75006 13.0888 2.75006C11.0213 2.75006 9.606 4.01198 9.606 6.32952V8.3265H7.2677V11.0344H9.606V18H1C0.44772 18 0 17.5523 0 17V1C0 0.44772 0.44772 0 1 0H17C17.5523 0 18 0.44772 18 1V17C18 17.5523 17.5523 18 17 18H12.4024Z"
      fill="currentColor"
    />
  </svg>
);

const LINKEDIN_SVG = (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path
      d="M15.3352 15.339H12.6697V11.1622C12.6697 10.1662 12.6495 8.8845 11.2807 8.8845C9.89102 8.8845 9.67872 9.9683 9.67872 11.0887V15.339H7.01322V6.75H9.57372V7.9207H9.60822C9.96602 7.2457 10.836 6.53325 12.1357 6.53325C14.8365 6.53325 15.336 8.3108 15.336 10.6245L15.3352 15.339ZM4.00275 5.57475C3.14475 5.57475 2.4555 4.88025 2.4555 4.026C2.4555 3.1725 3.1455 2.47875 4.00275 2.47875C4.85775 2.47875 5.55075 4.88025 4.00275 5.57475ZM5.33925 15.339H2.66625V6.75H5.33925V15.339ZM16.6687 0H1.32825C0.594 0 0 0.5805 0 1.29675V16.7033C0 17.4202 0.594 18 1.32825 18H16.6665C17.4 18 18 17.4202 18 16.7033V1.29675C18 0.5805 17.4 0 16.6665 0H16.6687Z"
      fill="currentColor"
    />
  </svg>
);

const PREV_SVG = (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 14 13" fill="none">
    <path
      d="M3.19036 5.64852H13.3333V7.31518H3.19036L7.66033 11.7851L6.48183 12.9636L0 6.48185L6.48183 0L7.66033 1.17851L3.19036 5.64852Z"
      fill="currentColor"
    />
  </svg>
);

const NEXT_SVG = (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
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

function sanitizeRichHtml(raw: string): string {
  return raw
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, "")
    .replace(/\son\w+="[^"]*"/gi, "")
    .replace(/\son\w+='[^']*'/gi, "");
}

export default function Article({
  post,
  allPosts = [],
}: {
  post?: BlogItem | null;
  allPosts?: BlogItem[];
}) {
  const title =
    post?.title || "Creating Digital Experiences That Stand the Test of Time";
  const tag = post?.tag || "UI / UX Design";
  const author = post?.author || "H Moni";
  const dateStr = post?.date_str || post?.date || "2026";
  const readingTime = post?.reading_time || 4;
  const excerpt =
    post?.excerpt ||
    "In a digital landscape that evolves at an unprecedented pace, designing experiences that remain relevant over time prioritizes clarity, usability, and intent.";
  const coverImg = getImgSrc(
    post?.img || post?.image,
    "/assets/imgs/pages/img-212.webp",
  );

  const htmlBody =
    post?.content_html && /<[a-z][\s\S]*>/i.test(post.content_html)
      ? sanitizeRichHtml(post.content_html)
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

  const shareUrl = encodeURIComponent(
    typeof window !== "undefined" ? window.location.href : "https://hmoni.com/blog",
  );
  const shareTitle = encodeURIComponent(title);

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
              <span className="nav-menu__item neutral-500">{tag}</span>
            </div>
            <h2 className="fw-600 lh-1 mb-0">{title}</h2>
            <div className="d-flex flex-column flex-md-row align-items-md-end gap-2 justify-content-between pt-30">
              <div className="d-flex align-items-center gap-2">
                <div className="size-56 rounded-circle overflow-hidden">
                  <img
                    className="img-cover"
                    src="/assets/imgs/template/avatar/avatar-21.webp"
                    alt={author}
                    width={56}
                    height={56}
                    loading="lazy"
                  />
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
                  SHARE THIS ARTICLE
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
              ) : (
                <p className="fz-font-lg neutral-900">
                  Experiences that stand the test of time prioritize clarity,
                  usability, and intent over fleeting aesthetics. When design
                  decisions are guided by function and meaning, digital products
                  remain effective long after surface trends evolve.
                </p>
              )}

              <div className="border-top-100 py-5 mt-5">
                <div className="d-flex flex-wrap align-items-center justify-content-center gap-2">
                  <Link to="/blog" className="at-btn filter-btn btn-sm">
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
                        <span className="text-uppercase">Next</span>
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
