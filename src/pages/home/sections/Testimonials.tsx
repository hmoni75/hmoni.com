import { useEffect, useRef, useState } from "react";
import Swiper from "swiper";
import { Autoplay, Controller } from "swiper/modules";
import RevealText from "@/shared/effects/RevealText";
import {
  getImgSrc,
  getTestimonialsSectionData,
  readCachedSocialProofConfig,
  readCachedTestimonials,
  type SocialProofSectionConfig,
  type Testimonial,
} from "@/services/api";

const StarSvg = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="#FFC107"
    aria-hidden="true"
  >
    <path d="M12 .587l3.668 7.431 8.2 1.193-5.934 5.78 1.402 8.181L12 18.896l-7.336 3.876 1.402-8.18L.132 9.21l8.2-1.192z" />
  </svg>
);

export default function HomeTestimonials() {
  const [items, setItems] = useState<Testimonial[]>(readCachedTestimonials);
  const [config, setConfig] = useState<SocialProofSectionConfig>(
    readCachedSocialProofConfig,
  );
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const quoteRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let active = true;
    getTestimonialsSectionData()
      .then(({ items: nextItems, config: nextCfg }) => {
        if (!active) return;
        setItems((prev) =>
          JSON.stringify(prev) === JSON.stringify(nextItems) ? prev : nextItems,
        );
        setConfig((prev) =>
          JSON.stringify(prev) === JSON.stringify(nextCfg) ? prev : nextCfg,
        );
      })
      .catch(() => {});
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

  if (items.length === 0) return null;

  const sliderKey = items
    .map((t) => `${t.id}-${t.author}-${t.stars}-${t.avatar.slice(0, 24)}`)
    .join("|");

  return (
    <section className="sec-7-home-13" aria-label="Testimonial">
      <div className="sec-7-home-13__inner">
        <figure className="sec-7-home-13__media mb-0">
          <div
            key={`media-${sliderKey}`}
            ref={mediaRef}
            className="swiper sec-7-home-13__media-slider"
          >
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
            <div
              className="sec-7-home-13__label at_fade_anim"
              data-fade-from="left"
              data-delay=".05"
            >
              <span
                className="sec-7-home-13__label-dot"
                aria-hidden="true"
              ></span>
              <span className="sec-7-home-13__label-text">
                {config.homeTestimonialsEyebrow}
              </span>
            </div>
            <h2
              key={config.homeTestimonialsTitle}
              className="sec-7-home-13__title mb-0 reveal-text"
            >
              <RevealText>{config.homeTestimonialsTitle}</RevealText>
            </h2>
            <p className="sec-7-home-13__lede mb-0 at_fade_anim">
              {config.homeTestimonialsLede}
            </p>
          </div>

          <div
            key={`quote-${sliderKey}`}
            ref={quoteRef}
            className="swiper sec-7-home-13__quote-slider"
          >
            <div className="swiper-wrapper">
              {items.map((t, i) => {
                const roleLine =
                  t.role && t.company
                    ? `${t.role}, ${t.company}`
                    : t.company || t.role;
                return (
                  <div key={`${t.id}-${i}`} className="swiper-slide">
                    <blockquote className="sec-7-home-13__quote">
                      <span
                        className="sec-7-home-13__quote-mark"
                        aria-hidden="true"
                      >
                        &ldquo;
                      </span>
                      <p className="sec-7-home-13__quote-text mb-0">
                        {t.content}
                      </p>
                      <footer className="sec-7-home-13__quote-foot">
                        <div className="sec-7-home-13__author">
                          <cite className="sec-7-home-13__author-name">
                            {t.author}
                          </cite>
                          {roleLine ? (
                            <>
                              <span
                                className="sec-7-home-13__author-sep"
                                aria-hidden="true"
                              ></span>
                              <span className="sec-7-home-13__author-project">
                                {roleLine}
                              </span>
                            </>
                          ) : null}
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
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
