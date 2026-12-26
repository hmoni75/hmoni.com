import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { getSocials as fetchSocialsApi, SocialLink } from "@/services/api";


// Footer 7 (Home 7) - Big nav with arrow SVGs, socials, decorative SVGs, contact, newsletter, "ELEVATE STARTUPS" word

const NAV_LINKS = [
  { label: "Home", href: "/", delay: "0.1" },
  { label: "About", href: "/about-me", delay: "0.2" },
  { label: "Works", href: "/portfolio", delay: "0.3" },
  { label: "Pricing", href: "/pricing", delay: "0.35" },
  { label: "Blog", href: "/blog", delay: "0.4" },
  { label: "Contact", href: "/contact", delay: "0.5" },
];

type PolicyKey = "privacy" | "terms" | "refund";

const POLICY_DETAILS: Record<PolicyKey, { title: string; body: string }> = {
  privacy: {
    title: "Privacy Policy",
    body: "H Moni Studio respects your privacy. Contact details and project inquiries submitted through this site are used solely to respond to your request and deliver contracted design or engineering services. We never sell or share personal data with third parties.",
  },
  terms: {
    title: "Terms of Use",
    body: "All portfolio case studies, visual assets, and source materials showcased on hmoni.com are the intellectual property of H Moni Studio or respective clients. Project engagements are governed by written scope, milestone, and deliverable agreements.",
  },
  refund: {
    title: "Refund Policy",
    body: "Milestone-based engagements include structured review rounds before sign-off. Deposits cover reserved studio capacity and initial discovery; unused future milestones may be cancelled prior to commencement in accordance with your project agreement.",
  },
};

const NAV_ARROW_SVG = (
  <svg
    className="footer-7__nav-arrow"
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="13"
    viewBox="0 0 14 13"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M11.0037 3.41421L2.39712 12.0208L0.98291 10.6066L9.5895 2H2.00373V0H13.0037V11H11.0037V3.41421Z"
      fill="currentColor"
    />
  </svg>
);

const SOCIAL_ARROW_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="12"
    height="10"
    viewBox="0 0 12 10"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M7.60201e-05 6.26559L0 2.03894e-05L1.49997 -4.58971e-07L1.50004 4.87322L9.12873 4.87329L6.16652 2.12355L7.22714 1.139L12 5.56948L7.22713 10L6.16652 9.01545L9.12876 6.26566L7.60201e-05 6.26559Z"
      fill="currentColor"
    />
  </svg>
);

const DECO_SVG_1 = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="57"
    height="91"
    viewBox="0 0 57 91"
    fill="none"
  >
    <path
      opacity="0.1"
      d="M0 0L56.4024 33.572V90.336L0 56.46V0Z"
      fill="#515151"
    />
  </svg>
);

const DECO_SVG_2 = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="113"
    height="68"
    viewBox="0 0 113 68"
    fill="none"
  >
    <path
      opacity="0.3"
      d="M0 33.876L56.4024 0L112.805 33.876V34.1294L56.4024 68.0054L0 34.1294V33.876Z"
      fill="#515151"
    />
  </svg>
);

const DECO_SVG_3 = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="57"
    height="91"
    viewBox="0 0 57 91"
    fill="none"
  >
    <path
      opacity="0.2"
      d="M56.4009 0L8.7738e-05 33.5367V90.2413L56.4009 56.4008V0Z"
      fill="#515151"
    />
  </svg>
);

export default function Footer7() {
  const [socials, setSocials] = useState<{ id: number; label: string; url: string; delay?: string }[]>([]);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  useEffect(() => {
    fetchSocialsApi().then((data: SocialLink[]) => {
      setSocials(
        data
          .filter((s) => s.url && s.url !== "#")
          .map((s, idx) => ({
            id: s.id,
            label: s.platform || s.handle || `Social ${idx + 1}`,
            url: s.url,
            delay: `${0.1 + idx * 0.1}`,
          })),
      );
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (!activePolicy) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePolicy(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activePolicy]);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    try {
      const existing = JSON.parse(
        localStorage.getItem("hmoni_newsletter_subscribers") || "[]",
      );
      if (Array.isArray(existing) && !existing.includes(newsletterEmail.trim())) {
        existing.push(newsletterEmail.trim());
        localStorage.setItem(
          "hmoni_newsletter_subscribers",
          JSON.stringify(existing),
        );
      }
    } catch {
      // Ignore storage failures
    }
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <footer className="footer-7 overflow-hidden">
      <div className="container-2200 px-lg-5 px-3">
        {/* Top navigation */}
        <div className="footer-7__top">
          <nav className="footer-7__nav" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                className="footer-7__nav-link at_fade_anim"
                data-delay={link.delay}
                to={link.href}
              >
                <span>{link.label}</span>
                {NAV_ARROW_SVG}
              </Link>
            ))}
          </nav>
        </div>

        <div className="footer-7__mid">
          <div className="row g-5">
            {/* Socials */}
            <div className="col-xxl-3 col-lg-4 col-md-6">
              <div className="alt-footer-social-item">
                <ul className="list-unstyled mb-0">
                  {socials.map((social, idx) => (
                    <li
                      key={social.id || social.label}
                      className="at_fade_anim"
                      data-delay={social.delay || `${0.1 + idx * 0.1}`}
                    >
                      <a
                        href={social.url}
                        aria-label={social.label}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="d-flex align-items-center gap-2">
                          {social.label}
                        </span>
                        {SOCIAL_ARROW_SVG}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Decorative object */}
            <div className="col-xxl-3 d-none d-xxl-block pt-4">
              <div className="row p-relative pt-4">
                <div className="pt-4">
                  <div className="col-4 ms-auto pt-4">
                    <div className="at-about-svg-wrap">
                      {DECO_SVG_1}
                      {DECO_SVG_2}
                      {DECO_SVG_3}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="col-xxl-3 col-lg-4 col-md-6">
              <div className="footer-7__contact">
                <p
                  className="footer-7__contact-line mb-2 at_fade_anim"
                  data-delay="0.15"
                >
                  <a href="tel:+8801931488975">+880 1931-488975</a>
                </p>
                <p
                  className="footer-7__contact-line mb-3 at_fade_anim"
                  data-delay="0.2"
                >
                  <a href="mailto:hello@hmoni.com">hello@hmoni.com</a>
                </p>
                <p
                  className="footer-7__address mb-0 at_fade_anim"
                  data-delay="0.3"
                >
                  IT Incubation &amp; Training Center KUET, <br />
                  Khulna - 9203, Bangladesh
                </p>

                <div
                  className="footer-7__hours mt-30 at_fade_anim"
                  data-delay="0.4"
                >
                  <p className="footer-7__hours-label mb-1">Sat - Thu</p>
                  <p className="footer-7__hours-value mb-0">9am - 5pm</p>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="col-xxl-3 col-lg-4 col-md-6 ms-xxl-auto">
              <div className="footer-7__newsletter">
                <p
                  className="footer-7__newsletter-title mb-3 at_fade_anim"
                  data-delay="0.1"
                >
                  Sign up for
                  <br />
                  my monthly newsletter
                </p>
                <form
                  className="footer-7__form at_fade_anim"
                  data-delay="0.2"
                  onSubmit={handleNewsletterSubmit}
                >
                  <label className="visually-hidden" htmlFor="footer7Email">
                    Email
                  </label>
                  <input
                    id="footer7Email"
                    className="footer-7__input"
                    type="email"
                    name="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (subscribed) setSubscribed(false);
                    }}
                    placeholder="Email"
                    required
                  />
                  <button className="footer-7__submit" type="submit">
                    <span>
                      <span className="text-1">
                        {subscribed ? "Subscribed" : "Subscribe Now"}
                      </span>
                      <span className="text-2">
                        {subscribed ? "Subscribed" : "Subscribe Now"}
                      </span>
                    </span>
                    <i aria-hidden="true">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="13"
                        viewBox="0 0 14 13"
                        fill="none"
                      >
                        <path
                          d="M11.0037 3.41421L2.39712 12.0208L0.98291 10.6066L9.5895 2H2.00373V0H13.0037V11H11.0037V3.41421Z"
                          fill="currentColor"
                        />
                      </svg>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="13"
                        viewBox="0 0 14 13"
                        fill="none"
                      >
                        <path
                          d="M11.0037 3.41421L2.39712 12.0208L0.98291 10.6066L9.5895 2H2.00373V0H13.0037V11H11.0037V3.41421Z"
                          fill="currentColor"
                        />
                      </svg>
                    </i>
                  </button>
                </form>
                {subscribed && (
                  <p className="fz-14 mt-2 mb-0" style={{ color: "#F0460E" }} role="status">
                    Thanks for subscribing! You&apos;re on the monthly list.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Big word */}
          <div className="at_fade_anim text-center" data-delay="0.1">
            <h2
              className="footer-7__word fw-900 mb-0 text-scale-anim"
              aria-hidden="true"
            >
              A WORLD OF H MONI
            </h2>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-7__bottom" data-delay="0.1" data-start="100%">
          <div className="footer-7__bottom-inner d-flex flex-wrap gap-3 align-items-center justify-content-between">
            <span className="footer-7__copy">H Moni &copy; 2026</span>
            <ul className="footer-7__policies list-unstyled d-flex flex-wrap gap-3 mb-0">
              <li>
                <button
                  type="button"
                  className="bg-transparent border-0 p-0 text-reset"
                  style={{ opacity: 0.75, cursor: "pointer" }}
                  onClick={() => setActivePolicy("privacy")}
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="bg-transparent border-0 p-0 text-reset"
                  style={{ opacity: 0.75, cursor: "pointer" }}
                  onClick={() => setActivePolicy("terms")}
                >
                  Terms of Use
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="bg-transparent border-0 p-0 text-reset"
                  style={{ opacity: 0.75, cursor: "pointer" }}
                  onClick={() => setActivePolicy("refund")}
                >
                  Refund Policy
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {activePolicy &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
            role="dialog"
            aria-modal="true"
            aria-labelledby="footer-policy-title"
            onClick={() => setActivePolicy(null)}
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.75)",
              backdropFilter: "blur(6px)",
              zIndex: 99999,
            }}
          >
            <div
              className="rounded-4 p-4 p-md-5 w-100 position-relative"
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: 520,
                backgroundColor: "#141416",
                color: "#ffffff",
                border: "1px solid #2a2a2e",
              }}
            >
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 id="footer-policy-title" className="fw-700 mb-0 text-white">
                  {POLICY_DETAILS[activePolicy].title}
                </h5>
                <button
                  type="button"
                  className="bg-transparent border-0 text-white fz-18"
                  aria-label="Close dialog"
                  onClick={() => setActivePolicy(null)}
                  style={{ cursor: "pointer" }}
                >
                  ✕
                </button>
              </div>
              <p className="mb-4 fz-15" style={{ color: "#d4d4d8", lineHeight: 1.65 }}>
                {POLICY_DETAILS[activePolicy].body}
              </p>
              <button
                type="button"
                className="at-btn text-white rounded-3 px-4 py-2 fw-600 border-0"
                style={{ backgroundColor: "#F0460E", cursor: "pointer" }}
                onClick={() => setActivePolicy(null)}
              >
                Close
              </button>
            </div>
          </div>,
          document.body,
        )}
    </footer>
  );
}
