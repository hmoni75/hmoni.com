import { useEffect, useRef, useState } from "react";
import Swiper from "swiper";
import { Autoplay, Controller } from "swiper/modules";
import RevealText from "@/shared/effects/RevealText";
import { getTestimonials, type Testimonial } from "@/services/api";

type SlideItem = {
    img: string;
    fallbackImg: string;
    text: string;
    name: string;
    project: string;
};

const FALLBACK_PORTRAITS = [
    "/assets/imgs/pages/img-130.webp",
    "/assets/imgs/pages/img-131.webp",
    "/assets/imgs/pages/img-132.webp",
];

const DEFAULT_SLIDES: SlideItem[] = [
    {
        img: "/assets/imgs/pages/home-13/sec-7-client-1.webp",
        fallbackImg: FALLBACK_PORTRAITS[0],
        text: "H Moni didn't just redesign our interface; they architected a complete digital product experience. Their command of typography, clean UX flows, and React performance doubled our qualified conversions within weeks.",
        name: "Alexander Wright",
        project: "Noirform Studio",
    },
    {
        img: "/assets/imgs/pages/home-13/sec-7-client-2.webp",
        fallbackImg: FALLBACK_PORTRAITS[1],
        text: "From the first Figma wireframe to production TypeScript code, every sprint ran with remarkable clarity. Complex multi-step workflows now feel effortless for our customers across desktop and mobile.",
        name: "Elena Rostova",
        project: "Nebula Labs",
    },
    {
        img: "/assets/imgs/pages/home-13/sec-7-client-3.webp",
        fallbackImg: FALLBACK_PORTRAITS[2],
        text: "We needed a flagship web presence that balanced expressive brand storytelling with sub-second load times. Every micro-interaction and component in the system speaks of precision and craft.",
        name: "Marcus Vance",
        project: "Nexora Collective",
    },
];

const StarSvg = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#FFC107" aria-hidden="true">
        <path d="M12 .587l3.668 7.431 8.2 1.193-5.934 5.78 1.402 8.181L12 18.896l-7.336 3.876 1.402-8.18L.132 9.21l8.2-1.192z" />
    </svg>
);

export default function Section7() {
    const [slides, setSlides] = useState<SlideItem[]>(DEFAULT_SLIDES);
    const mediaRef = useRef<HTMLDivElement | null>(null);
    const quoteRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        let active = true;
        getTestimonials()
            .then((data: Testimonial[]) => {
                if (!active || !Array.isArray(data) || data.length === 0) return;
                setSlides(
                    data.slice(0, 5).map((t, idx) => ({
                        img: t.avatar || DEFAULT_SLIDES[idx % DEFAULT_SLIDES.length].img,
                        fallbackImg: FALLBACK_PORTRAITS[idx % FALLBACK_PORTRAITS.length],
                        text: t.content,
                        name: t.author,
                        project: t.company || t.role,
                    })),
                );
            })
            .catch(() => {});
        return () => {
            active = false;
        };
    }, []);

    useEffect(() => {
        if (!mediaRef.current || !quoteRef.current || slides.length === 0) return;
        const canLoop = slides.length > 1;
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
    }, [slides]);

    return (
        <section className="sec-7-home-13" aria-label="Testimonial">
            <div className="sec-7-home-13__inner">
                <figure className="sec-7-home-13__media mb-0">
                    <div ref={mediaRef} className="swiper sec-7-home-13__media-slider">
                        <div className="swiper-wrapper">
                            {slides.map((t, i) => (
                                <div key={`${t.name}-${i}`} className="swiper-slide">
                                    <img
                                        src={t.img}
                                        alt={`${t.name} — ${t.project}`}
                                        onError={(e) => {
                                            if (
                                                e.currentTarget.src !==
                                                window.location.origin + t.fallbackImg
                                            ) {
                                                e.currentTarget.src = t.fallbackImg;
                                            }
                                        }}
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
                            See how I&rsquo;ve shaped brands through strategic insight, daring design, and high-impact engineering that resonates with audiences and delivers lasting results.
                        </p>
                    </div>

                    <div ref={quoteRef} className="swiper sec-7-home-13__quote-slider">
                        <div className="swiper-wrapper">
                            {slides.map((t, i) => (
                                <div key={`${t.name}-quote-${i}`} className="swiper-slide">
                                    <blockquote className="sec-7-home-13__quote">
                                        <span className="sec-7-home-13__quote-mark" aria-hidden="true">&ldquo;</span>
                                        <p className="sec-7-home-13__quote-text mb-0">{t.text}</p>
                                        <footer className="sec-7-home-13__quote-foot">
                                            <div className="sec-7-home-13__author">
                                                <cite className="sec-7-home-13__author-name">{t.name}</cite>
                                                <span className="sec-7-home-13__author-sep" aria-hidden="true"></span>
                                                <span className="sec-7-home-13__author-project">{t.project}</span>
                                            </div>
                                            <ul className="sec-7-home-13__stars list-unstyled mb-0" aria-label="Rated 5 out of 5">
                                                {[1, 2, 3, 4, 5].map((n) => (
                                                    <li key={n}>{StarSvg}</li>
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
