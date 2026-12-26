import { useEffect, useState, type ReactNode } from "react";
import RevealText from "@/shared/effects/RevealText";
import { getSocials, saveContact, type SocialLink } from "@/services/api";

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

const SCROLL_ROTATE_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="100"
    height="100"
    viewBox="0 0 100 100"
    fill="none"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M53.5715 0H46.4286V41.3778L17.17 12.1193L12.1193 17.17L41.3778 46.4286H0V53.5715H41.3778L12.1193 82.83L17.17 87.8805L46.4286 58.622V100H53.5715V58.622L82.83 87.8805L87.8805 82.83L58.622 53.5715H100V46.4286H58.622L87.8805 17.17L82.83 12.1193L53.5715 41.3778V0Z"
      fill="currentColor"
    />
  </svg>
);

const OFFICE_ICON_1 = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="40"
    height="40"
    viewBox="0 0 40 40"
    fill="none"
  >
    <path d="M20 40V20H0L20 0L40 20V40H20Z" fill="currentColor" />
    <path d="M0 20L20 40H0V20Z" fill="currentColor" />
  </svg>
);

const OFFICE_ICON_2 = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="40"
    height="40"
    viewBox="0 0 40 40"
    fill="none"
  >
    <path d="M20 20V10L30 0H40V10L30 20H20Z" fill="currentColor" />
    <path
      d="M20 30V20H10L20 10L10 0H0V20H10L0 30V40H10L20 30Z"
      fill="currentColor"
    />
    <path d="M20 30L30 40H40V20H30L20 30Z" fill="currentColor" />
  </svg>
);

const FALLBACK_SOCIALS: SocialLink[] = [
  {
    id: 1,
    platform: "Twitter",
    url: "https://twitter.com/hmoni",
    handle: "@hmoni",
  },
  {
    id: 2,
    platform: "LinkedIn",
    url: "https://linkedin.com/in/hmoni",
    handle: "hmoni",
  },
  {
    id: 3,
    platform: "GitHub",
    url: "https://github.com/hmoni75",
    handle: "hmoni75",
  },
];

function getSocialIcon(platform: string): ReactNode {
  const lower = platform.toLowerCase();
  if (lower.includes("twitter") || lower === "x") {
    return (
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
  }
  if (lower.includes("linkedin")) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M15.3352 15.339H12.6697V11.1622C12.6697 10.1662 12.6495 8.8845 11.2807 8.8845C9.89102 8.8845 9.67872 9.9683 9.67872 11.0887V15.339H7.01322V6.75H9.57372V7.9207H9.60822C9.96602 7.2457 10.836 6.53325 12.1357 6.53325C14.8365 6.53325 15.336 8.3108 15.336 10.6245L15.3352 15.339ZM4.00275 5.57475C3.14475 5.57475 2.4555 4.88025 2.4555 4.026C2.4555 3.1725 3.1455 2.47875 4.00275 2.47875C4.85775 2.47875 5.55075 3.1725 5.55075 4.026C5.55075 4.88025 4.857 5.57475 4.00275 5.57475ZM5.33925 15.339H2.66625V6.75H5.33925V15.339ZM16.6687 0H1.32825C0.594 0 0 0.5805 0 1.29675V16.7033C0 17.4202 0.594 18 1.32825 18H16.6665C17.4 18 18 17.4202 18 16.7033V1.29675C18 0.5805 17.4 0 16.6665 0H16.6687Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (lower.includes("facebook")) {
    return (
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
  }
  if (lower.includes("instagram")) {
    return (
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
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

const OFFICES = [
  {
    icon: OFFICE_ICON_1,
    title: "Office",
    address: "IT Incubation & Training Center KUET",
    city: "Khulna - 9203, Bangladesh",
    phone: "+880 1931-488975",
    phoneHref: "tel:+8801931488975",
    email: "hello@hmoni.com",
    emailHref: "mailto:hello@hmoni.com",
  },
  {
    icon: OFFICE_ICON_2,
    title: "Studio",
    address: "H Moni Digital Studio",
    city: "Khulna - 9203, Bangladesh • Sat - Thu (9am - 5pm)",
    phone: "+880 1931-488975",
    phoneHref: "tel:+8801931488975",
    email: "hello@hmoni.com",
    emailHref: "mailto:hello@hmoni.com",
  },
];

export default function Section4({ classList = "" }: { classList?: string }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [socials, setSocials] = useState<SocialLink[]>(FALLBACK_SOCIALS);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    mode: "delivered" | "fallback";
    mailtoHref: string;
  } | null>(null);
  const [policyNote, setPolicyNote] = useState<"terms" | "privacy" | null>(
    null,
  );

  useEffect(() => {
    let isMounted = true;
    getSocials()
      .then((data) => {
        if (!isMounted || !Array.isArray(data)) return;
        const valid = data.filter(
          (s) => s.url && s.url !== "#" && !s.url.startsWith("#"),
        );
        if (valid.length > 0) setSocials(valid);
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const snapshot = { ...formData };
    let delivered = false;

    try {
      const existing = JSON.parse(
        localStorage.getItem("hmoni_saved_inquiries") || "[]",
      );
      if (Array.isArray(existing)) {
        existing.unshift({ ...snapshot, createdAt: new Date().toISOString() });
        localStorage.setItem(
          "hmoni_saved_inquiries",
          JSON.stringify(existing.slice(0, 25)),
        );
      }
    } catch {
      // Ignore storage errors
    }

    try {
      delivered = await saveContact(snapshot).catch(() => false);
    } finally {
      setIsSubmitting(false);
      const mailtoHref = `mailto:hello@hmoni.com?subject=${encodeURIComponent(`Project Inquiry from ${snapshot.name}`)}&body=${encodeURIComponent(`Name: ${snapshot.name}\nEmail: ${snapshot.email}\nPhone: ${snapshot.phone}\n\nMessage:\n${snapshot.message}`)}`;
      setSubmitState({
        mode: delivered ? "delivered" : "fallback",
        mailtoHref,
      });
      setFormData({ name: "", email: "", phone: "", message: "" });
    }
  };

  return (
    <section className={`sec-4-about pt-120 pb-120 ${classList}`.trim()}>
      <div className="container">
        <div className="row g-4 align-items-end mb-50">
          <div className="col-lg-6">
            <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase">
                <span className="text-1">CONTACT ME</span>
                <span className="text-2">CONTACT ME</span>
              </span>
              <i>
                {ARROW_SVG}
                {ARROW_SVG}
              </i>
            </span>
            <h1 className="alt-section-title fz-ds-1 lh-1 fw-500 reveal-text mb-0">
              <RevealText>Get in touch</RevealText>
            </h1>
          </div>
          <div className="col-xxl-4 col-lg-6 col-md-8 ms-lg-auto text-lg-end">
            <div className="scroll-rotate d-lg-inline-block d-none">
              {SCROLL_ROTATE_SVG}
            </div>
            <p className="fz-font-lg pt-lg-4 mb-0">
              Start the conversation by sharing your vision. <br />
              I&rsquo;ll respond within 1–2 business days.
            </p>
          </div>
        </div>

        <div className="row">
          <div className="col-xxl-4 col-lg-5">
            <div className="row g-4">
              {OFFICES.map((office, i) => (
                <div key={office.title} className="col-lg-12 col-md-6">
                  <div className={`d-flex gap-4 ${i === 1 ? "pt-lg-5" : ""}`}>
                    <div className="icon">{office.icon}</div>
                    <div>
                      <h6 className="fw-600">{office.title}</h6>
                      <div className="d-flex flex-wrap gap-md-5 gap-4">
                        <span className="fz-font-md neutral-500">
                          {office.address}
                          <br className="d-block" />
                          {office.city}
                          <br className="d-block" />
                          Phone:{" "}
                          <span className="neutral-900">
                            <a href={office.phoneHref}>{office.phone}</a>
                          </span>
                          <br className="d-block" />
                          Email:{" "}
                          <span className="neutral-900">
                            <a href={office.emailHref}>{office.email}</a>
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="row">
              <div className="col-12">
                <ul className="at-social-list list-unstyled d-flex flex-wrap gap-md-4 gap-3 pt-50">
                  {socials.map((item) => (
                    <li key={item.id || item.platform}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="at-social__link d-flex align-items-center gap-2"
                        aria-label={item.platform}
                      >
                        {getSocialIcon(item.platform)}
                        <span className="fw-500">{item.platform}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="col-xxl-8 col-lg-7 ms-auto pt-lg-0 pt-30">
            <form className="sec-4-about-form" onSubmit={handleSubmit}>
              <div className="sec-4-about-form__field">
                <input
                  type="text"
                  className="sec-4-about-form__input"
                  name="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Your name *"
                  required
                  aria-label="Your name"
                />
              </div>
              <div className="sec-4-about-form__field">
                <input
                  type="email"
                  className="sec-4-about-form__input"
                  name="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="Your email *"
                  required
                  aria-label="Your email"
                />
              </div>
              <div className="sec-4-about-form__field">
                <input
                  type="tel"
                  className="sec-4-about-form__input"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="Your phone *"
                  required
                  aria-label="Your phone"
                />
              </div>
              <div className="sec-4-about-form__field">
                <textarea
                  className="sec-4-about-form__input sec-4-about-form__textarea"
                  name="message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Your message *"
                  rows={5}
                  required
                  aria-label="Your message"
                />
              </div>
              <div className="sec-4-about-form__actions">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="sec-4-about-form__btn at-btn"
                >
                  <span>
                    <span className="text-1 text-capitalize">
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </span>
                    <span className="text-2 text-capitalize">
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </span>
                  </span>
                  <i>
                    {ARROW_SVG}
                    {ARROW_SVG}
                  </i>
                </button>
              </div>
              {submitState && (
                <div
                  role="status"
                  className="mt-3 p-3 rounded-3 bg-neutral-50 border-100"
                >
                  {submitState.mode === "delivered" ? (
                    <p className="mb-0 fw-500 neutral-900">
                      Thank you! Your inquiry has been delivered to{" "}
                      <strong>hello@hmoni.com</strong>.
                    </p>
                  ) : (
                    <p className="mb-0 neutral-900">
                      Your inquiry was saved locally. Live relay is currently
                      offline—please{" "}
                      <a
                        href={submitState.mailtoHref}
                        className="fw-600 text-decoration-underline"
                        style={{ color: "#F0460E" }}
                      >
                        send directly via your email app to hello@hmoni.com
                      </a>
                      .
                    </p>
                  )}
                </div>
              )}
              <p className="sec-4-about-form__disclaimer">
                By submitting, you agree to the{" "}
                <button
                  type="button"
                  onClick={() =>
                    setPolicyNote(policyNote === "terms" ? null : "terms")
                  }
                  className="sec-4-about-form__link bg-transparent border-0 p-0 text-decoration-underline"
                >
                  Terms
                </button>{" "}
                and{" "}
                <button
                  type="button"
                  onClick={() =>
                    setPolicyNote(policyNote === "privacy" ? null : "privacy")
                  }
                  className="sec-4-about-form__link bg-transparent border-0 p-0 text-decoration-underline"
                >
                  Privacy Policy
                </button>
                .
              </p>
              {policyNote && (
                <p
                  role="status"
                  className="fz-font-sm neutral-700 mt-2 mb-0 p-3 rounded-3 bg-neutral-50"
                >
                  {policyNote === "terms"
                    ? "Project inquiries are non-binding until a formal scope and engagement agreement is mutually signed."
                    : "Your contact details are used solely to reply to your inquiry and are never shared with third parties."}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

