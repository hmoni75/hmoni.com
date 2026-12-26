import { useEffect, useState } from "react";
import RevealText from "@/shared/effects/RevealText";
import SwiperDynamic from "@/shared/components/SwiperDynamic";
import { getImgSrc, getTestimonials, type Testimonial } from "@/services/api";

const ARROW_SVG = (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
      fill="currentColor"
    />
  </svg>
);

const ARROW_PREV_SVG = (
  <svg xmlns="http://www.w3.org/2000/svg" width="27" height="27" viewBox="0 0 27 27" fill="none">
    <path
      d="M11.3481 7.47314L5.25879 13.2856L11.3481 19.0981"
      stroke="currentColor"
      strokeWidth="1.66071"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M21.3124 13.2856H5.53564"
      stroke="currentColor"
      strokeWidth="1.66071"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ARROW_NEXT_SVG = (
  <svg xmlns="http://www.w3.org/2000/svg" width="27" height="27" viewBox="0 0 27 27" fill="none">
    <path
      d="M15.2234 7.47314L21.3126 13.2856L15.2234 19.0981"
      stroke="currentColor"
      strokeWidth="1.66071"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5.259 13.2856H21.0358"
      stroke="currentColor"
      strokeWidth="1.66071"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SINGLE_STAR_SVG = (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="16" viewBox="0 0 24 24" fill="#FFB618" aria-hidden="true">
    <path d="M12 .587l3.668 7.431 8.2 1.193-5.934 5.78 1.402 8.181L12 18.896l-7.336 3.876 1.402-8.18L.132 9.21l8.2-1.192z" />
  </svg>
);

const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    avatar: "/assets/imgs/template/avatar/avatar-6.webp",
    content:
      "They delivered not just a design, but a complete brand experience. Strategic, creative, and incredibly detail-oriented.",
    author: "Amelia Wright",
    role: "Head of Marketing",
    company: "London, United Kingdom",
    stars: 5,
  },
  {
    id: 2,
    avatar: "/assets/imgs/template/avatar/avatar-7.webp",
    content:
      "The collaboration was seamless from start to finish. Their UX decisions significantly improved our product engagement.",
    author: "Marcus Vance",
    role: "VP of Product",
    company: "California, USA",
    stars: 5,
  },
  {
    id: 3,
    avatar: "/assets/imgs/template/avatar/avatar-8.webp",
    content:
      "A rare combination of technical expertise and artistic vision. The final result felt premium and purposeful.",
    author: "Hannah Lee",
    role: "Creative Director",
    company: "Studio Kinetic",
    stars: 5,
  },
];

const SECTION_ID = "sec-3-about-testimonials";

export default function AboutTestimonials() {
  const [items, setItems] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);

  useEffect(() => {
    let active = true;
    getTestimonials().then((data) => {
      if (active && Array.isArray(data) && data.length > 0) {
        setItems(data);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id={SECTION_ID} className="sec-3-about pt-120 pb-120 border-bottom-100">
      <div className="container">
        <div className="row align-items-end mb-50 g-3 z-index-2">
          <div className="col-lg-7 col-md-7">
            <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase">
                <span className="text-1">TESTIMONIALS</span>
                <span className="text-2">TESTIMONIALS</span>
              </span>
              <i>
                {ARROW_SVG}
                {ARROW_SVG}
              </i>
            </span>
            <h3 className="reveal-text">
              <RevealText>Hear From My Happy Customers</RevealText>
            </h3>
          </div>
          <div className="col-lg-2 ms-auto">
            <div className="swiper-button-wrapper justify-content-end">
              <button
                type="button"
                className="swiper-btn-prev bg-neutral-50 neutral-900 border-0"
                aria-label="Previous"
              >
                {ARROW_PREV_SVG}
              </button>
              <button
                type="button"
                className="swiper-btn-next bg-neutral-50 neutral-900 border-0"
                aria-label="Next"
              >
                {ARROW_NEXT_SVG}
              </button>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12 scroll-move-up2 z-index-2">
            <SwiperDynamic
              key={items.map((t) => t.id).join("-")}
              className="swiper slider-testimonial"
              slidesPerView={1}
              spaceBetween={24}
              loop={items.length > 3}
              navigation={{
                prevEl: `#${SECTION_ID} .swiper-btn-prev`,
                nextEl: `#${SECTION_ID} .swiper-btn-next`,
              }}
              breakpoints={{
                768: { slidesPerView: 1 },
                992: { slidesPerView: 2 },
                1200: { slidesPerView: 3 },
              }}
            >
              {items.map((item, i) => (
                <div
                  key={`${item.id}-${i}`}
                  className="testimonial-cart-wrap style-2 p-xxl-5 p-4 bg-neutral-50"
                >
                  <div className="testimonial-content-rating mb-3">
                    <div
                      className="testimonial-content-rating-stars d-flex gap-1"
                      aria-label={`Rated ${item.stars || 5} out of 5`}
                    >
                      {Array.from({ length: item.stars || 5 }, (_, idx) => (
                        <span key={idx}>{SINGLE_STAR_SVG}</span>
                      ))}
                    </div>
                  </div>
                  <div className="testimonial-bottom-wrap">
                    <div className="testimonial-content">
                      <p className="testimonial-content-text fz-font-3xl fw-400 lh-sm text-truncate-4 neutral-900">
                        &quot;{item.content}&quot;
                      </p>
                      <div className="testimonial-author pt-100 d-flex mb-0">
                        <div className="testimonial-left-img">
                          <img
                            src={getImgSrc(
                              item.avatar,
                              `/assets/imgs/template/avatar/avatar-${6 + (i % 3)}.webp`,
                            )}
                            alt={item.author}
                            width={64}
                            height={64}
                            className="img-cover"
                            loading="lazy"
                          />
                        </div>
                        <div className="testimonial-content">
                          <h6 className="testimonial-content-author-name fw-600 mb-0">
                            {item.author}
                          </h6>
                          <p className="testimonial-content-author-position m-0">
                            {item.role}
                          </p>
                          <p className="testimonial-content-author-company m-0">
                            {item.company}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </SwiperDynamic>
          </div>
        </div>
      </div>
    </section>
  );
}
