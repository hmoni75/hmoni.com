import { useEffect, useRef } from "react";
import Swiper from "swiper";
import { Autoplay, FreeMode } from "swiper/modules";
import RevealText from "@/shared/effects/RevealText";

const BRANDS = [1, 2, 3, 4, 5, 6, 7];

export default function Section6() {
  const slides = [...BRANDS, ...BRANDS, ...BRANDS];
  const sliderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;
    const instance = new Swiper(el, {
      modules: [Autoplay, FreeMode],
      slidesPerView: 6,
      spaceBetween: 64,
      loop: true,
      centeredSlides: false,
      speed: 6000,
      autoplay: {
        delay: 0,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      allowTouchMove: true,
      grabCursor: true,
      freeMode: { enabled: true, momentum: false },
      breakpoints: {
        1400: { slidesPerView: 6, spaceBetween: 64 },
        1200: { slidesPerView: 5, spaceBetween: 48 },
        992: { slidesPerView: 5, spaceBetween: 40 },
        768: { slidesPerView: 4, spaceBetween: 32 },
        576: { slidesPerView: 3, spaceBetween: 24 },
        0: { slidesPerView: 2.5, spaceBetween: 20 },
      },
    });
    return () => {
      instance.destroy(true, true);
    };
  }, []);

  return (
    <section className="sec-6-home-12 changeless" aria-label="About H Moni">
      <div className="sec-6-home-12__topbar">
        <span className="sec-6-home-12__topline" aria-hidden="true"></span>
        <div className="container-fluid px-3 px-lg-5">
          <div className="sec-6-home-12__topbar-row">
            <span className="sec-6-home-12__topbar-label">[ About Me ]</span>
            <span className="sec-6-home-12__topbar-label">
              &copy; <span className="text-scramble">2026</span> H Moni
            </span>
          </div>
        </div>
      </div>

      <div className="container-fluid px-3 px-lg-5">
        <div className="sec-6-home-12__lede-wrap">
          <p className="sec-6-home-12__lede reveal-text mb-0">
            <RevealText>
              I’m a UI/UX designer and full-stack engineer driven by a passion
              for creating intuitive, high-impact digital products. By blending
              thoughtful strategy, refined visual design, and scalable code, I
              help ambitious businesses turn complex ideas into seamless
              experiences that users enjoy and trust.
            </RevealText>
          </p>
        </div>
      </div>

      <div className="sec-6-home-12__brands-strip">
        <div ref={sliderRef} className="swiper sec-6-home-12-slider">
          <div className="swiper-wrapper">
            {slides.map((n, i) => {
              const fallbackBrand = `/assets/imgs/template/logo/logo-brand-0${n}.webp`;
              return (
                <div key={i} className="swiper-slide sec-6-home-12__brand-slide">
                  <img
                    className="sec-6-home-12__brand-img"
                    src={`/assets/imgs/pages/home-12/sec-6-brand-${n}.svg`}
                    alt={`Partner brand ${n}`}
                    onError={(e) => {
                      if (
                        e.currentTarget.src !==
                        window.location.origin + fallbackBrand
                      ) {
                        e.currentTarget.src = fallbackBrand;
                        e.currentTarget.style.filter = "brightness(0) invert(1)";
                      }
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
