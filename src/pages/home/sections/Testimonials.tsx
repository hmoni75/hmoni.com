import { useEffect, useRef, useState } from "react";
import Swiper from "swiper";
import { Autoplay, Controller } from "swiper/modules";
import RevealText from "@/shared/effects/RevealText";
import { getImgSrc, getTestimonials, type Testimonial } from "@/services/api";

const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    author: "Julian Thorne",
    role: "Founder",
    company: "The Obsidian Villa",
    content:
      "They didn't just design a house; they sculpted a sanctuary of light. Their mastery of minimalist volumes and natural integration transformed our vision into a timeless experience.",
    avatar: "/assets/imgs/pages/home-13/sec-7-client-1.webp",
    stars: 5,
  },
  {
    id: 2,
    author: "Mariko Hayashi",
    role: "Director",
    company: "Atrium of Quiet Light",
    content:
      "From the first sketch to launch, the studio handled every detail with extraordinary care, balancing clarity, motion, and performance seamlessly.",
    avatar: "/assets/imgs/pages/home-13/sec-7-client-2.webp",
    stars: 5,
  },
  {
    id: 3,
    author: "Elena Conti",
    role: "Curator",
    company: "Stratum Cultural Pavilion",
    content:
      "Every detail speaks of patience and conviction. The final digital platform elevated our brand perception and measurably increased engagement.",
    avatar: "/assets/imgs/pages/home-13/sec-7-client-3.webp",
    stars: 5,
  },
];

const StarSvg = (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#FFC107" aria-hidden="true">
    <path d="M12 .587l3.668 7.431 8.2 1.193-5.934 5.78 1.402 8.181L12 18.896l-7.336 3.876 1.402-8.18L.132 9.21l8.2-1.192z" />
  </svg>
);

export default function HomeTestimonials() {
  const [items, setItems] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const quoteRef = useRef<HTMLDivElement | null>(null);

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

  useEffect(() => {
    if (!mediaRef.current || !quoteRef.current || items.length === 0) return;
    const canLoop = items.length > 1;
    const media = new Swiper(mediaRef.current, {
      modules: [Autoplay, Controller],
      slidesPerView: 1,
      loop: canLoop,
      autoplay: canLoop ? { delay: 5000, disableOnInteraction: false } : false,
    });
    const quote = new Swiper(quoteRef.current, {
      modules: [Controller],
      slidesPerView: 1,
      loop: canLoop,
    });
    media.controller.control = quote;
    quote.controller.control = media;
    return () => {
      media.destroy(true, true);
      quote.destroy(true, true);
    };
  }, [items]);

  return (
    <section className="sec-7-home-13" aria-label="Testimonial">
      <div className="sec-7-home-13__inner">
        <figure className="sec-7-home-13__media mb-0">
          <div ref={mediaRef} className="swiper sec-7-home-13__media-slider">
            <div className="swiper-wrapper">
              {items.map((t, i) => (
                <div key={`${t.id}-${i}`} className="swiper-slide">
                  <img
                    src={getImgSrc(
                      t.avatar,
                      `/assets/imgs/pages/home-13/sec-7-client-${(i % 3) + 1}.webp`,
                    )}
                    alt={t.author}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </figure>

        <div className="sec-7-home-13__content">
          <div className="sec-7-home-13__head">
            <div className="sec-7-home-13__label at_fade_anim" data-fade-from="left" data-delay=".05">
              <span className="sec-7-home-13__label-dot" aria-hidden="true"></span>
              <span className="sec-7-home-13__label-text">TESTIMONIAL</span>
            </div>
            <h2 className="sec-7-home-13__title mb-0 reveal-text">
              <RevealText>Kind words from the people I&rsquo;ve worked with</RevealText>
            </h2>
            <p className="sec-7-home-13__lede mb-0 at_fade_anim">
              See how I&rsquo;ve shaped brands through strategic insight, daring design, and high-impact work that resonates with audiences and delivers lasting results.
            </p>
          </div>

          <div ref={quoteRef} className="swiper sec-7-home-13__quote-slider">
            <div className="swiper-wrapper">
              {items.map((t, i) => (
                <div key={`${t.id}-${i}`} className="swiper-slide">
                  <blockquote className="sec-7-home-13__quote">
                    <span className="sec-7-home-13__quote-mark" aria-hidden="true">&ldquo;</span>
                    <p className="sec-7-home-13__quote-text mb-0">{t.content}</p>
                    <footer className="sec-7-home-13__quote-foot">
                      <div className="sec-7-home-13__author">
                        <cite className="sec-7-home-13__author-name">{t.author}</cite>
                        <span className="sec-7-home-13__author-sep" aria-hidden="true"></span>
                        <span className="sec-7-home-13__author-project">
                          {t.company || t.role}
                        </span>
                      </div>
                      <ul
                        className="sec-7-home-13__stars list-unstyled mb-0"
                        aria-label={`Rated ${t.stars || 5} out of 5`}
                      >
                        {Array.from({ length: t.stars || 5 }, (_, idx) => (
                          <li key={idx}>{StarSvg}</li>
                        ))}
                      </ul>
                    </footer>
                  </blockquote>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
