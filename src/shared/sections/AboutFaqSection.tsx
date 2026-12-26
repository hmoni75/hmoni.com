import { useEffect, useState } from "react";
import RevealText from "@/shared/effects/RevealText";
import { getFaqs, type FaqItem } from "@/services/api";

// Shared FAQ Section used on About, Portfolio, and Pricing pages

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

type AccordionEntry = {
    id: string;
    num: string;
    question: string;
    answer: string;
};

const DEFAULT_FAQ_ITEMS: AccordionEntry[] = [
    {
        id: "collapseOne",
        num: "1",
        question: "How does your design process work?",
        answer: "My process includes discovery, strategy, design, feedback, and delivery — ensuring clarity, collaboration, and results at every stage.",
    },
    {
        id: "collapseTwo",
        num: "2",
        question: "How long does a typical project take?",
        answer: "Timelines vary by scope, but most projects take between 2–6 weeks — with clear milestones to keep everything on track.",
    },
    {
        id: "collapseThree",
        num: "3",
        question: "Do you work with startups or only established brands?",
        answer: "I work with both startups and established brands — tailoring my approach to fit each stage of growth.",
    },
    {
        id: "collapseFour",
        num: "4",
        question: "Can you handle custom or complex requests?",
        answer: "Yes — I specialize in custom full-stack applications and bespoke design systems, creating flexible solutions to meet unique needs.",
    },
];

function getInitialFaqItems(): AccordionEntry[] {
    try {
        const cached = localStorage.getItem("hmoni_faqs");
        if (cached) {
            const parsed = JSON.parse(cached);
            if (Array.isArray(parsed) && parsed.length >= 3) {
                return parsed.slice(0, 6).map((f: FaqItem, idx: number) => ({
                    id: `collapseFaq${f.id || idx + 1}`,
                    num: String(idx + 1),
                    question: f.question,
                    answer: f.answer,
                }));
            }
        }
    } catch {
        // Ignore invalid cache
    }
    return DEFAULT_FAQ_ITEMS;
}

export default function AboutFaqSection({ classList = "" }: { classList?: string }) {
    const [items, setItems] = useState<AccordionEntry[]>(getInitialFaqItems);
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    useEffect(() => {
        let active = true;
        getFaqs()
            .then((data: FaqItem[]) => {
                if (!active || !Array.isArray(data) || data.length < 3) return;
                const mapped = data.slice(0, 6).map((f, idx) => ({
                    id: `collapseFaq${f.id || idx + 1}`,
                    num: String(idx + 1),
                    question: f.question,
                    answer: f.answer,
                }));
                setItems(mapped);
            })
            .catch(() => {});
        return () => {
            active = false;
        };
    }, []);

    return (
        <section className={`sec-7-about py-5 overflow-hidden ${classList ?? ""}`.trim()}>
            <div className="container py-5">
                <div className="row g-5">
                    <div className="col-lg-4">
                        <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">FAQ</span>
                                <span className="text-2">FAQ</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                        <h3 className="section-title lh-1 reveal-text">
                            <RevealText>
                                Frequently <br />Asked Questions
                            </RevealText>
                        </h3>
                        <h6 className="fz-font-lg fw-500">
                            Your questions about my process, services, <br className="d-none d-xxl-block" />and workflow—answered.
                        </h6>
                    </div>
                    <div className="col-lg-7 ms-lg-auto">
                        <div className="accordion pt-80 at_fade_anim" id="accordionExample">
                            {items.map((item, idx) => {
                                const isOpen = openIndex === idx;
                                return (
                                    <div
                                        key={`${item.id}-${idx}`}
                                        className="at-faq-item bg-neutral-0 border-100 rounded-4 p-relative"
                                    >
                                        <div className="at-faq-header d-flex gap-2">
                                            <div className="box-number">
                                                <span className="at-faq-number">{item.num}</span>
                                            </div>
                                            <button
                                                className={`at-faq-button border-0${isOpen ? "" : " collapsed"}`}
                                                type="button"
                                                aria-expanded={isOpen}
                                                aria-controls={item.id}
                                                onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                                            >
                                                {item.question}
                                            </button>
                                        </div>
                                        <div
                                            id={item.id}
                                            className={`at-faq-collapse collapse${isOpen ? " show" : ""}`}
                                            style={{ display: isOpen ? "block" : "none" }}
                                        >
                                            <div className="at-faq-body">
                                                <p>{item.answer}</p>
                                            </div>
                                        </div>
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
