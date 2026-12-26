import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Swiper from "swiper";
import { Autoplay, FreeMode } from "swiper/modules";
import {
  CMS_ORIGIN,
  DEFAULT_HERO_CONFIG,
  getHeroSectionData,
  type HeroSectionConfig,
  type HeroTile,
} from "@/services/api";

export type HeroTileItem = HeroTile;

const getInitialTilesCache = (): HeroTile[] => {
  try {
    const cached = localStorage.getItem("hmoni_hero_tiles");
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Ignore invalid cache
  }
  return [];
};

const getInitialConfigCache = (): HeroSectionConfig => {
  try {
    const cached = localStorage.getItem("hmoni_hero_config");
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed && typeof parsed === "object") {
        return { ...DEFAULT_HERO_CONFIG, ...parsed };
      }
    }
  } catch {
    // Ignore invalid cache
  }
  return DEFAULT_HERO_CONFIG;
};

function isExternalHref(href: string): boolean {
  return (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  );
}

export default function Hero() {
  const [tiles, setTiles] = useState<HeroTile[]>(getInitialTilesCache);
  const [config, setConfig] = useState<HeroSectionConfig>(getInitialConfigCache);
  const [isLoading, setIsLoading] = useState<boolean>(() => tiles.length === 0);
  const [isLoaded, setIsLoaded] = useState<boolean>(() => tiles.length > 0);
  const sliderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let isMounted = true;

    const syncFromCms = () => {
      getHeroSectionData()
        .then(({ tiles: nextTiles, config: nextConfig }) => {
          if (!isMounted) return;
          if (nextConfig) {
            setConfig((prev) =>
              JSON.stringify(prev) === JSON.stringify(nextConfig)
                ? prev
                : nextConfig,
            );
          }
          if (Array.isArray(nextTiles) && nextTiles.length > 0) {
            setTiles((prev) =>
              JSON.stringify(prev) === JSON.stringify(nextTiles)
                ? prev
                : nextTiles,
            );
            setIsLoading(false);
            setTimeout(() => {
              if (isMounted) setIsLoaded(true);
            }, 50);
          } else {
            setIsLoading(false);
          }
        })
        .catch(() => {
          if (isMounted) setIsLoading(false);
        });
    };

    syncFromCms();

    window.addEventListener("hmoni_hero_tiles_updated", syncFromCms);
    window.addEventListener("storage", syncFromCms);
    return () => {
      isMounted = false;
      window.removeEventListener("hmoni_hero_tiles_updated", syncFromCms);
      window.removeEventListener("storage", syncFromCms);
    };
  }, []);

  const marqueeSpeed = Math.max(
    2000,
    Number(config.heroMarqueeSpeed) || 6000,
  );
  const pauseOnHover = config.heroPauseOnHover !== "false";
  const showCaptions = config.heroShowCaptions !== "false";

  // Deterministic signature so React mounts a fresh DOM container whenever tiles change,
  // preventing React reconciliation conflicts with Swiper v11 loop DOM node reordering.
  const swiperKey = useMemo(
    () =>
      `${marqueeSpeed}-${pauseOnHover}-${tiles
        .map((t) => `${t.id}:${t.mod}:${(t.img || "").slice(-32)}`)
        .join("|")}`,
    [tiles, marqueeSpeed, pauseOnHover],
  );

  useEffect(() => {
    const el = sliderRef.current;
    if (!el || tiles.length === 0) return;

    const instance = new Swiper(el, {
      modules: [Autoplay, FreeMode],
      slidesPerView: 6,
      spaceBetween: 16,
      loop: true,
      centeredSlides: true,
      speed: marqueeSpeed,
      autoplay: {
        delay: 0,
        disableOnInteraction: false,
        pauseOnMouseEnter: pauseOnHover,
      },
      allowTouchMove: true,
      grabCursor: true,
      freeMode: { enabled: true, momentum: false },
      breakpoints: {
        1700: { slidesPerView: 6, spaceBetween: 16 },
        1400: { slidesPerView: 5, spaceBetween: 16 },
        1200: { slidesPerView: 4.5, spaceBetween: 16 },
        992: { slidesPerView: 4, spaceBetween: 14 },
        768: { slidesPerView: 3, spaceBetween: 12 },
        576: { slidesPerView: 2.5, spaceBetween: 12 },
        0: { slidesPerView: 2, spaceBetween: 10 },
      },
    });

    return () => {
      instance.destroy(true, true);
    };
  }, [swiperKey, tiles.length, marqueeSpeed, pauseOnHover]);

  // Repeat tiles enough times (>= 18 slides) so Swiper v11 slidesPerView:6 loop is always seamless
  const repeatCount =
    tiles.length > 0 ? Math.max(3, Math.ceil(18 / tiles.length)) : 0;
  const slides =
    tiles.length > 0
      ? Array.from({ length: repeatCount }, () => tiles).flat()
      : [];

  const resolveHeroImg = (img: string) => {
    if (!img) return "/assets/imgs/pages/home-12/sec-1-tile-1.webp";
    if (
      img.startsWith("http://") ||
      img.startsWith("https://") ||
      img.startsWith("data:")
    ) {
      return img;
    }
    if (img.startsWith("/uploads/") || img.startsWith("/storage/")) {
      return `${CMS_ORIGIN}${img}`;
    }
    if (img.startsWith("uploads/") || img.startsWith("storage/")) {
      return `${CMS_ORIGIN}/${img}`;
    }
    if (img.startsWith("/")) {
      return img;
    }
    return `/assets/imgs/pages/home-12/${img}`;
  };

  const primaryHref = config.heroPrimaryCtaLink || "/contact";
  const secondaryHref = config.heroSecondaryCtaLink || "/pricing";

  const primaryBtnInner = (
    <>
      <span className="sec-1-home-12__btn-primary-label">
        {config.heroPrimaryCtaText || "Book a Call"}
      </span>
      <span className="sec-1-home-12__btn-primary-icon" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M7 17L17 7M17 7H8M17 7V16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </>
  );

  return (
    <section
      className="sec-1-home-12 pt-110"
      aria-label={`${config.heroTitleLine1} ${config.heroTitleLine2}`.trim()}
    >
      <style>{`
        @keyframes heroShimmerWave {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .hero-skeleton-card {
          width: 240px;
          height: 320px;
          border-radius: 16px;
          background: linear-gradient(90deg, #18181b 25%, #27272a 50%, #18181b 75%);
          background-size: 200% 100%;
          animation: heroShimmerWave 1.8s infinite linear;
          flex-shrink: 0;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
      `}</style>

      <div className="sec-1-home-12__hero">
        <div className="container">
          <div className="sec-1-home-12__hero-inner d-flex flex-column align-items-center text-center">
            {config.heroPillText ? (
              <div
                className="sec-1-home-12__pill at_fade_anim"
                data-fade-from="bottom"
                data-delay=".05"
              >
                <div className="sec-1-home-12__avatars" aria-hidden="true">
                  <img
                    className="sec-1-home-12__avatar"
                    src="/assets/imgs/pages/home-12/sec-1-avatar-1.webp"
                    alt="H Moni"
                    loading="lazy"
                  />
                  <img
                    className="sec-1-home-12__avatar"
                    src="/assets/imgs/pages/home-12/sec-1-avatar-2.webp"
                    alt="H Moni"
                    loading="lazy"
                  />
                  <img
                    className="sec-1-home-12__avatar"
                    src="/assets/imgs/pages/home-12/sec-1-avatar-3.webp"
                    alt="H Moni"
                    loading="lazy"
                  />
                  <img
                    className="sec-1-home-12__avatar"
                    src="/assets/imgs/pages/home-12/sec-1-avatar-4.webp"
                    alt="H Moni"
                    loading="lazy"
                  />
                </div>
                <span className="sec-1-home-12__pill-text">
                  {config.heroPillText}
                </span>
              </div>
            ) : null}

            <h1 className="sec-1-home-12__title mb-0 at-rise-animation">
              <span className="d-block">
                {config.heroTitleLine1 || "Pure Design."}
              </span>
              {config.heroTitleLine2 ? (
                <span className="d-block">{config.heroTitleLine2}</span>
              ) : null}
            </h1>

            {config.heroSubtitle ? (
              <p
                className="sec-1-home-12__sub mb-0 at_fade_anim"
                data-fade-from="bottom"
                data-delay=".2"
              >
                {config.heroSubtitle}
              </p>
            ) : null}

            <div
              className="sec-1-home-12__ctas at_fade_anim"
              data-fade-from="bottom"
              data-delay=".3"
            >
              {isExternalHref(primaryHref) ? (
                <a
                  className="sec-1-home-12__btn-primary"
                  href={primaryHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  {primaryBtnInner}
                </a>
              ) : (
                <Link className="sec-1-home-12__btn-primary" to={primaryHref}>
                  {primaryBtnInner}
                </Link>
              )}

              {config.heroSecondaryCtaText ? (
                isExternalHref(secondaryHref) ? (
                  <a
                    className="sec-1-home-12__btn-secondary"
                    href={secondaryHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>{config.heroSecondaryCtaText}</span>
                  </a>
                ) : (
                  <Link
                    className="sec-1-home-12__btn-secondary"
                    to={secondaryHref}
                  >
                    <span>{config.heroSecondaryCtaText}</span>
                  </Link>
                )
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div className="sec-1-home-12__strip">
        {isLoading && tiles.length === 0 ? (
          <div className="d-flex gap-3 justify-content-center overflow-hidden py-3">
            <div className="hero-skeleton-card"></div>
            <div className="hero-skeleton-card"></div>
            <div className="hero-skeleton-card"></div>
            <div className="hero-skeleton-card"></div>
            <div className="hero-skeleton-card"></div>
            <div className="hero-skeleton-card"></div>
          </div>
        ) : (
          <div
            key={swiperKey}
            ref={sliderRef}
            className="swiper sec-1-home-12-slider"
            style={{
              opacity: isLoaded ? 1 : 0.2,
              transition: "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <div className="swiper-wrapper">
              {slides.map((t, i) => {
                const tileHref = t.link_url || "/portfolio";
                const tileClasses = `swiper-slide sec-1-home-12__tile sec-1-home-12__tile--${t.mod || "brand-1"}`;
                const inner = (
                  <>
                    <img
                      className="sec-1-home-12__tile-img"
                      src={resolveHeroImg(t.img)}
                      alt={t.title || "Hero Showcase"}
                      loading="lazy"
                      style={{
                        objectFit: "cover",
                        width: "100%",
                        height: "100%",
                      }}
                    />
                    {showCaptions && (t.title || t.subtitle) ? (
                      <span className="sec-1-home-12__tile-caption">
                        {t.subtitle ? (
                          <span className="sec-1-home-12__tile-badge">
                            {t.subtitle}
                          </span>
                        ) : null}
                        {t.title ? (
                          <span className="sec-1-home-12__tile-title">
                            {t.title}
                          </span>
                        ) : null}
                      </span>
                    ) : null}
                  </>
                );

                return isExternalHref(tileHref) ? (
                  <a
                    key={`${t.id}-${i}`}
                    className={tileClasses}
                    href={tileHref}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${t.title || `showcase ${i + 1}`}`}
                  >
                    {inner}
                  </a>
                ) : (
                  <Link
                    key={`${t.id}-${i}`}
                    className={tileClasses}
                    to={tileHref}
                    aria-label={`View ${t.title || `showcase ${i + 1}`}`}
                  >
                    {inner}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
