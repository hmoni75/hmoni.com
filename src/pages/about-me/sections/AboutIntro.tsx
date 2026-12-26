import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";
import { downloadCv, getExperience, type ExperienceItem } from "@/services/api";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const ARROW_CIRCLE_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none" aria-hidden="true">
        <path
            d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z"
            fill="currentColor"
        />
    </svg>
);

type JourneyEntry = {
    date: string;
    title: string;
    desc: string;
};

const DEFAULT_JOURNEY_ITEMS: JourneyEntry[] = [
    {
        date: "2022 — Present",
        title: "Lead Full-Stack Engineer & Product Designer [ H Moni Digital Studio ]",
        desc: "Architecting bespoke UI/UX design systems, high-converting marketing platforms, and production React & TypeScript applications for global clients.",
    },
    {
        date: "2020 — 2022",
        title: "Senior UI/UX & Frontend Specialist [ IT Incubation Center KUET ]",
        desc: "Designed SaaS dashboards, component libraries, and responsive product workflows while mentoring early-stage startup engineering teams.",
    },
    {
        date: "2019 — 2020",
        title: "Product Designer & Web Developer [ Kinetic Interactive ]",
        desc: "Delivered brand identity systems, interactive prototypes, and motion-driven web experiences across fintech and e-commerce.",
    },
    {
        date: "2018 — 2019",
        title: "Frontend Web Engineer [ PixelCraft Digital ]",
        desc: "Built accessible, performance-optimized web interfaces and custom CMS integrations for creative agencies and digital studios.",
    },
];

export default function AboutIntro() {
    const [journeyItems, setJourneyItems] = useState<JourneyEntry[]>(DEFAULT_JOURNEY_ITEMS);

    useEffect(() => {
        let active = true;
        getExperience()
            .then((data: ExperienceItem[]) => {
                if (!active || !Array.isArray(data) || data.length === 0) return;
                setJourneyItems(
                    data.map((e) => ({
                        date: e.period,
                        title: e.company ? `${e.role} [ ${e.company} ]` : e.role,
                        desc: e.description,
                    })),
                );
            })
            .catch(() => {});
        return () => {
            active = false;
        };
    }, []);

    return (
        <section className="sec-1-about pt-150 overflow-hidden">
            <div className="container pb-70">
                <div className="row align-items-end g-4">
                    <div className="col-xxl-6 col-lg-7 h-100">
                        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">hi, i&apos;m H Moni</span>
                                <span className="text-2">hi, i&apos;m H Moni</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                        <h1 className="section-title fw-600 fz-ds-1 lh-1 reveal-text">
                            <RevealText>About me</RevealText>
                        </h1>
                        <p className="mb-0 fz-font-lg fw-600 neutral-900">
                            I design, architect, and engineer digital products that turn ambitious ideas into measurable growth <br /> —
                            from bespoke UI/UX design systems to full-stack web applications.
                        </p>
                    </div>
                    <div className="col-lg-5 ms-auto">
                        <div className="d-flex flex-wrap justify-content-lg-end align-items-center gap-4">
                            <div
                                className="at-btn-group at_fade_anim"
                                data-delay=".4"
                                data-fade-from="bottom"
                                data-ease="bounce"
                            >
                                <Link className="at-btn-circle" to="/portfolio" aria-label="See my work">
                                    {ARROW_CIRCLE_SVG}
                                </Link>
                                <Link className="at-btn z-index-1" to="/portfolio">
                                    See my work
                                </Link>
                                <Link className="at-btn-circle" to="/portfolio" aria-label="See my work">
                                    {ARROW_CIRCLE_SVG}
                                </Link>
                            </div>
                            <button
                                type="button"
                                onClick={() => downloadCv()}
                                className="at-btn common-black border-bottom-900 text-uppercase bg-transparent rounded-0 p-0 pb-2 border-0"
                                style={{ cursor: "pointer" }}
                            >
                                <span className="text-uppercase">
                                    <span className="text-1">Download CV</span>
                                    <span className="text-2">Download CV</span>
                                </span>
                                <i>
                                    {ARROW_SVG}
                                    {ARROW_SVG}
                                </i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="at-banner-thumb overflow-hidden scale-up-img">
                <img
                    className="img-cover scale-up"
                    data-speed=".4"
                    src="/assets/imgs/pages/img-137.webp"
                    alt="H Moni studio workspace"
                    width={1400}
                    height={700}
                    onError={(e) => {
                        const fallback =
                            "data:image/svg+xml;utf8," +
                            encodeURIComponent(
                                '<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="700" viewBox="0 0 1400 700"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#141418"/><stop offset="60%" stop-color="#1f1f26"/><stop offset="100%" stop-color="#F0460E" stop-opacity="0.45"/></linearGradient></defs><rect width="1400" height="700" fill="url(#g)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" fill-opacity="0.22" font-family="sans-serif" font-size="48" font-weight="700" letter-spacing="8">H MONI DIGITAL STUDIO</text></svg>',
                            );
                        if (e.currentTarget.src !== fallback) {
                            e.currentTarget.src = fallback;
                        }
                    }}
                />
            </div>
            <div className="container pt-100 pb-100">
                <div className="row g-5">
                    <div className="col-lg-3">
                        <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">My journey</span>
                                <span className="text-2">My journey</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                        <h3 className="mb-0">Experience</h3>
                        <h6 className="fz-font-lg reveal-text">
                            <RevealText>
                                Crafting expressive brand identities and resilient web applications with
                                design clarity and engineering rigor
                            </RevealText>
                        </h6>
                    </div>
                    <div className="col-lg-8 ms-lg-auto block-journey">
                        <div className="journey-list-wrap">
                            <div className="journey-list-line" aria-hidden />
                            <ul className="journey-list" role="list">
                                {journeyItems.map((item, i) => (
                                    <li key={`${item.title}-${i}`} className="journey-list__item border-bottom-100">
                                        <span className="journey-list__date neutral-900">{item.date}</span>
                                        <div className="journey-list__body">
                                            <h6 className="journey-list__title neutral-900">{item.title}</h6>
                                            <p className="journey-list__desc neutral-500">{item.desc}</p>
                                        </div>
                                        <Link
                                            to="/portfolio"
                                            className="journey-list__link neutral-900"
                                            aria-label={`Explore portfolio projects from ${item.title}`}
                                        >
                                            {ARROW_SVG}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

