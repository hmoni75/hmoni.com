import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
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

const ARROW_ICON_SM = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="12"
    height="10"
    viewBox="0 0 12 10"
    fill="none"
  >
    <path
      d="M7.60201e-05 6.26559L0 2.03894e-05L1.49997 -4.58971e-07L1.50004 4.87322L9.12873 4.87329L6.16652 2.12355L7.22714 1.139L12 5.56948L7.22713 10L6.16652 9.01545L9.12876 6.26566L7.60201e-05 6.26559Z"
      fill="currentColor"
    />
  </svg>
);

const AVATARS = [
  {
    src: "/assets/imgs/template/avatar/avatar-10.webp",
    alt: "Client collaborator 1",
    hiddenOnMobile: false,
  },
  {
    src: "/assets/imgs/template/avatar/avatar-11.webp",
    alt: "Client collaborator 2",
    hiddenOnMobile: false,
  },
  {
    src: "/assets/imgs/template/avatar/avatar-12.webp",
    alt: "Client collaborator 3",
    hiddenOnMobile: false,
  },
  {
    src: "/assets/imgs/template/avatar/avatar-13.webp",
    alt: "Client collaborator 4",
    hiddenOnMobile: false,
  },
  {
    src: "/assets/imgs/template/avatar/avatar-14.webp",
    alt: "Client collaborator 5",
    hiddenOnMobile: true,
  },
];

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
        width="16"
        height="15"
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
  if (lower.includes("github")) {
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
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function Section1() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [socials, setSocials] = useState<SocialLink[]>(FALLBACK_SOCIALS);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [deliveryMode, setDeliveryMode] = useState<"delivered" | "fallback">(
    "delivered",
  );
  const [policyNote, setPolicyNote] = useState<"terms" | "privacy" | null>(
    null,
  );
  const [submittedData, setSubmittedData] = useState<typeof formData | null>(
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

  useEffect(() => {
    if (!showModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowModal(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showModal]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
      const web3Key = (
        import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || ""
      ).trim();
      const tasks: Promise<boolean>[] = [
        saveContact({
          name: snapshot.name,
          email: snapshot.email,
          phone: snapshot.phone,
          message: snapshot.message,
        }).catch(() => false),
      ];

      if (web3Key && web3Key !== "YOUR_ACCESS_KEY_HERE") {
        tasks.push(
          fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              access_key: web3Key,
              subject: `New Inquiry from ${snapshot.name} — H Moni Website`,
              from_name: "H Moni Portfolio Website",
              to_email: "hello@hmoni.com",
              name: snapshot.name,
              email: snapshot.email,
              phone: snapshot.phone,
              message: snapshot.message,
            }),
          })
            .then(async (res) => {
              if (!res.ok) return false;
              const json = await res.json().catch(() => null);
              return Boolean(json?.success);
            })
            .catch(() => false),
        );
      }

      const results = await Promise.all(tasks);
      delivered = results.some(Boolean);
    } finally {
      setIsSubmitting(false);
      setDeliveryMode(delivered ? "delivered" : "fallback");
      setSubmittedData(snapshot);
      setShowModal(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }
  };

  const mailtoHref = submittedData
    ? `mailto:hello@hmoni.com?subject=${encodeURIComponent(`Project Inquiry from ${submittedData.name}`)}&body=${encodeURIComponent(`Name: ${submittedData.name}\nEmail: ${submittedData.email}\nPhone: ${submittedData.phone}\n\nMessage:\n${submittedData.message}`)}`
    : "mailto:hello@hmoni.com";

  return (
    <section className="sec-1-contact overflow-hidden pt-120">
      <div className="container">
        <div className="row align-items-end">
          <div className="col-xxl-6 col-lg-7">
            <div className="at-about-title-wrap mb-30">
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
              <h1 className="h2 at-section-title reveal-text mb-lg-0 mb-4">
                <RevealText>
                  Reach out to discuss your project requirements
                </RevealText>
              </h1>
              <div className="at-about-content d-flex flex-md-row flex-column justify-content-between gap-4 pt-40">
                <div className="d-flex gap-4 w-lg-50">
                  <div className="icon">{OFFICE_ICON_1}</div>
                  <div>
                    <h6 className="fw-600">Office</h6>
                    <span className="fz-font-md neutral-500">
                      IT Incubation &amp; Training Center KUET,
                      <br className="d-block" />
                      Khulna - 9203, Bangladesh
                      <br className="d-block" />
                      Hours:{" "}
                      <span className="neutral-900">
                        Sat - Thu (9am - 5pm)
                      </span>
                      <br className="d-block" />
                      Email:{" "}
                      <span className="neutral-900">
                        <a href="mailto:hello@hmoni.com">hello@hmoni.com</a>
                      </span>
                    </span>
                  </div>
                </div>
                <div className="d-flex gap-4 w-lg-50">
                  <div className="icon">{OFFICE_ICON_2}</div>
                  <div>
                    <h6 className="fw-600">Studio</h6>
                    <span className="fz-font-md neutral-500">
                      H Moni Digital Studio
                      <br className="d-block" />
                      Khulna - 9203, Bangladesh
                      <br className="d-block" />
                      Hours:{" "}
                      <span className="neutral-900">
                        Sat - Thu (9am - 5pm)
                      </span>
                      <br className="d-block" />
                      Phone:{" "}
                      <span className="neutral-900">
                        <a href="tel:+8801931488975">+880 1931-488975</a>
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-4 col-lg-5 col-md-8 ms-xxl-auto position-relative">
            <div className="scroll-rotate d-md-inline-block d-none">
              <div className="icon">{SCROLL_ROTATE_SVG}</div>
            </div>
            <div className="sec-2-home-5__avatars-row d-flex gap-2 py-3">
              {AVATARS.map((avatar, i) => (
                <div
                  key={i}
                  className={`sec-2-home-5__avatar-sm at-offcanvas-gallery-img ${avatar.hiddenOnMobile ? "d-none d-md-block" : ""}`}
                >
                  <img
                    src={avatar.src}
                    alt={avatar.alt}
                    width={65}
                    height={65}
                    className="img-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
            <h6 className="mb-4 fz-font-lg">
              Start the conversation by sharing your vision. <br />
              I&rsquo;ll respond within 1–2 business days.
            </h6>
          </div>
        </div>
        <div className="row g-5 pt-120 align-items-end">
          <div className="col-xxl-6 col-lg-7">
            <h4>Drop me a line</h4>
            <form className="sec-4-about-form" onSubmit={handleSubmit}>
              <div className="sec-4-about-form__field">
                <input
                  type="text"
                  className="sec-4-about-form__input"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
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
                  onChange={handleChange}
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
                  onChange={handleChange}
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
                  onChange={handleChange}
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
          <div className="col-xxl-4 col-lg-5 ms-auto pb-40">
            <h6 className="fw-600 mb-3">Follow Me</h6>
            <div className="alt-footer-social-item white-mode w-md-75">
              <ul>
                {socials.map((item) => (
                  <li key={item.id || item.platform}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="d-flex align-items-center gap-2">
                        <span className="icon-social">
                          {getSocialIcon(item.platform)}
                        </span>
                        {item.platform}
                      </span>
                      <span className="icon">{ARROW_ICON_SM}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {showModal &&
        submittedData &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            onClick={() => setShowModal(false)}
            className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.8)",
              backdropFilter: "blur(8px)",
              zIndex: 99999,
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="rounded-4 p-4 p-md-5 max-w-lg w-100 position-relative"
              style={{
                maxWidth: "500px",
                backgroundColor: "#141416",
                color: "#ffffff",
                border: "1px solid #2a2a2e",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7)",
              }}
            >
              <button
                type="button"
                className="position-absolute top-0 end-0 m-3 bg-transparent border-0 text-white"
                onClick={() => setShowModal(false)}
                aria-label="Close dialog"
                style={{
                  cursor: "pointer",
                  opacity: 0.8,
                  fontSize: "1.25rem",
                  color: "#ffffff",
                }}
              >
                ✕
              </button>

              <div className="text-center mb-4">
                <div
                  className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                  style={{
                    width: "68px",
                    height: "68px",
                    backgroundColor: "rgba(240, 70, 14, 0.15)",
                    border: "2px solid #F0460E",
                  }}
                >
                  <svg
                    width="36"
                    height="36"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F0460E"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <h4
                  id="contact-modal-title"
                  className="fw-700 mb-2"
                  style={{ color: "#ffffff" }}
                >
                  {deliveryMode === "delivered"
                    ? "Message Sent!"
                    : "Inquiry Ready for Direct Email"}
                </h4>
                <p className="fz-14 mb-0" style={{ color: "#a1a1aa" }}>
                  {deliveryMode === "delivered" ? (
                    <>
                      Thank you,{" "}
                      <strong style={{ color: "#ffffff" }}>
                        {submittedData.name}
                      </strong>
                      ! Your inquiry has been delivered to{" "}
                      <strong style={{ color: "#F0460E" }}>
                        hello@hmoni.com
                      </strong>
                      .
                    </>
                  ) : (
                    <>
                      Thanks,{" "}
                      <strong style={{ color: "#ffffff" }}>
                        {submittedData.name}
                      </strong>
                      . Live form relay is temporarily unavailable, so your
                      details were saved locally. Click below to send directly to{" "}
                      <strong style={{ color: "#F0460E" }}>
                        hello@hmoni.com
                      </strong>
                      .
                    </>
                  )}
                </p>
              </div>

              <div
                className="rounded-3 p-3 mb-4"
                style={{
                  backgroundColor: "#1e1e24",
                  border: "1px solid #2d2d35",
                }}
              >
                <h6
                  className="fz-12 text-uppercase tracking-wider mb-3"
                  style={{ color: "#F0460E" }}
                >
                  Inquiry Details Summary
                </h6>
                <div className="d-flex flex-column gap-2 fz-14">
                  <div className="d-flex justify-content-between">
                    <span style={{ color: "#a1a1aa" }}>Name:</span>
                    <span className="fw-600" style={{ color: "#ffffff" }}>
                      {submittedData.name}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span style={{ color: "#a1a1aa" }}>Email:</span>
                    <span className="fw-600" style={{ color: "#ffffff" }}>
                      {submittedData.email}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span style={{ color: "#a1a1aa" }}>Phone:</span>
                    <span className="fw-600" style={{ color: "#ffffff" }}>
                      {submittedData.phone}
                    </span>
                  </div>
                  <div
                    className="pt-2 mt-1"
                    style={{ borderTop: "1px solid #2d2d35" }}
                  >
                    <span className="d-block mb-1" style={{ color: "#a1a1aa" }}>
                      Message:
                    </span>
                    <p
                      className="fw-500 mb-0 fz-13 fst-italic"
                      style={{ whiteSpace: "pre-wrap", color: "#e4e4e7" }}
                    >
                      &ldquo;{submittedData.message}&rdquo;
                    </p>
                  </div>
                </div>
              </div>

              <div className="d-flex flex-column gap-2">
                {deliveryMode === "fallback" && (
                  <a
                    href={mailtoHref}
                    className="at-btn text-white rounded-3 w-100 py-3 fw-600 border-0 text-center text-decoration-none justify-content-center"
                    style={{ backgroundColor: "#F0460E", cursor: "pointer" }}
                  >
                    Open in Email App (hello@hmoni.com)
                  </a>
                )}
                <button
                  type="button"
                  className="at-btn text-white rounded-3 w-100 py-3 fw-600 border-0 justify-content-center"
                  style={{
                    backgroundColor:
                      deliveryMode === "delivered" ? "#F0460E" : "#27272a",
                    cursor: "pointer",
                  }}
                  onClick={() => setShowModal(false)}
                >
                  {deliveryMode === "delivered" ? "Done" : "Close"}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
