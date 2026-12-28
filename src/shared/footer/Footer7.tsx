import { Link } from "react-router-dom";
import { useEffect, useState, type FormEvent } from "react";
import {
  getSiteSettings,
  getSocials,
  readCachedSiteSettings,
  readCachedSocials,
  subscribeNewsletter,
  type SiteSettings,
  type SocialLink,
} from "@/services/api";

const NAV_LINKS = [
  { label: "Home", href: "/", delay: "0.1" },
  { label: "About", href: "/about-me", delay: "0.2" },
  { label: "Works", href: "/portfolio", delay: "0.3" },
  { label: "Blog", href: "/blog", delay: "0.4" },
  { label: "Contact", href: "/contact", delay: "0.5" },
];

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

function parseWorkingHours(raw: string): { label: string; value: string } {
  const trimmed = raw.trim();
  const parenMatch = trimmed.match(/^([^(]+)\(([^)]+)\)$/);
  if (parenMatch) {
    return {
      label: parenMatch[1].trim(),
      value: parenMatch[2].trim(),
    };
  }
  if (trimmed.includes("·")) {
    const [first, ...rest] = trimmed.split("·");
    return {
      label: first.trim(),
      value: rest.join("·").trim(),
    };
  }
  return {
    label: "Working Hours",
    value: trimmed || "9am - 5pm",
  };
}

export default function Footer7() {
  const [socials, setSocials] = useState<SocialLink[]>(() =>
    readCachedSocials(),
  );
  const [settings, setSettings] = useState<SiteSettings>(() =>
    readCachedSiteSettings(),
  );

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const [subFeedback, setSubFeedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    getSocials()
      .then((data) => {
        if (active && Array.isArray(data)) setSocials(data);
      })
      .catch(() => {});
    getSiteSettings()
      .then((data) => {
        if (active && data) setSettings(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function handleNewsletterSubmit(e: FormEvent) {
    e.preventDefault();
    if (subscribing) return;
    setSubscribing(true);
    setSubFeedback(null);
    const result = await subscribeNewsletter(
      newsletterEmail,
      "footer-newsletter",
    );
    setSubscribing(false);
    if (result.ok) {
      setNewsletterEmail("");
      setSubFeedback({
        ok: true,
        text: "Subscribed! Thank you for joining my newsletter.",
      });
    } else {
      setSubFeedback({
        ok: false,
        text: result.error || "Unable to subscribe right now.",
      });
    }
  }

  const contactEmail = settings.contactEmail || "hello@hmoni.com";
  const contactPhone = (settings.contactPhone || "").trim();
  const officeAddress =
    settings.officeAddress ||
    "IT Incubation & Training Center KUET, Khulna - 9203";
  const hours = parseWorkingHours(
    settings.workingHours || "Sat - Thu (9am - 5pm)",
  );
  const newsletterHeading = (settings.footerNewsletterTitle || "").trim();
  const footerWord = (settings.footerWord || "A WORLD OF H MONI").trim();
  const copyrightText =
    (settings.copyrightText || "").trim() ||
    `${settings.brandName || "H Moni"} © 2026`;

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
                  {socials.map((social, idx) => {
                    const label =
                      social.platform || social.handle || `Social ${idx + 1}`;
                    return (
                      <li
                        key={social.id || label}
                        className="at_fade_anim"
                        data-delay={`${(0.1 + idx * 0.1).toFixed(1)}`}
                      >
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={label}
                        >
                          <div className="d-flex align-items-center gap-2">
                            {label}
                          </div>
                          {SOCIAL_ARROW_SVG}
                        </a>
                      </li>
                    );
                  })}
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
                {contactPhone ? (
                  <p
                    className="footer-7__contact-line mb-1 at_fade_anim"
                    data-delay="0.1"
                  >
                    <a href={`tel:${contactPhone.replace(/[^+\d]/g, "")}`}>
                      {contactPhone}
                    </a>
                  </p>
                ) : null}
                <p
                  className="footer-7__contact-line mb-3 at_fade_anim"
                  data-delay="0.2"
                >
                  <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                </p>
                <p
                  className="footer-7__address mb-0 at_fade_anim"
                  data-delay="0.3"
                >
                  {officeAddress}
                </p>

                <div
                  className="footer-7__hours mt-30 at_fade_anim"
                  data-delay="0.4"
                >
                  <p className="footer-7__hours-label mb-1">{hours.label}</p>
                  <p className="footer-7__hours-value mb-0">{hours.value}</p>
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
                  {newsletterHeading ? (
                    newsletterHeading
                  ) : (
                    <>
                      Sign up for
                      <br />
                      my monthly newsletter
                    </>
                  )}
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
                    placeholder="Email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    required
                  />
                  <button
                    className="footer-7__submit"
                    type="submit"
                    disabled={subscribing}
                  >
                    <span>
                      <span className="text-1">
                        {subscribing ? "Subscribing..." : "Subscribe Now"}
                      </span>
                      <span className="text-2">
                        {subscribing ? "Subscribing..." : "Subscribe Now"}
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
                {subFeedback ? (
                  <p
                    className="mt-2 mb-0 fz-13 fw-500"
                    style={{ color: subFeedback.ok ? "#48FF76" : "#ff6b6b" }}
                    role="status"
                  >
                    {subFeedback.text}
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          {/* Big word */}
          <div
            className="footer-7__word-box at_fade_anim text-center"
            data-delay="0.1"
          >
            <h2
              className="footer-7__word fw-900 mb-0 text-scale-anim"
              aria-hidden="true"
            >
              {footerWord}
            </h2>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-7__bottom" data-delay="0.1" data-start="100%">
          <div className="footer-7__bottom-inner d-flex flex-wrap gap-3 align-items-center justify-content-between">
            <span className="footer-7__copy">{copyrightText}</span>
            <ul className="footer-7__policies list-unstyled d-flex flex-wrap gap-3 mb-0">
              <li>
                <Link to="/contact">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/contact">Terms of Use</Link>
              </li>
              <li>
                <Link to="/contact">Refund Policy</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
