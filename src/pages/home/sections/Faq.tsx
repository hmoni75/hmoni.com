import { useEffect, useState } from "react";
import RevealText from "@/shared/effects/RevealText";
import { getFaqs, type FaqItem } from "@/services/api";

type HomeFaq = {
    q: string;
    a: string;
    delay: string;
    open?: boolean;
};

const DEFAULT_FAQS: HomeFaq[] = [
    { q: "How long does a typical project take?", a: "Most requests are turned around within 48 hours, though more complex tasks like full landing pages or branded systems can take 2–4 weeks. You'll always get a clear timeline upfront.", delay: ".05", open: true },
    { q: "What does the collaboration process look like?", a: "I start with a kickoff call to align on goals, then move into structured sprints with weekly reviews. You'll always know what's shipping next and when.", delay: ".1" },
    { q: "Who will be my main point of contact?", a: "That's me. You'll work with me directly from kickoff through launch — no account managers, no handoffs, no waiting on a queue.", delay: ".15" },
    { q: "How do you handle revisions and feedback?", a: "Every milestone includes structured review rounds. Feedback flows through a single shared channel so nothing slips, and revisions are always scoped before I ship.", delay: ".2" },
    { q: "What is included in the final delivery?", a: "You receive production-ready Figma files, a documented design system, clean source code with handoff notes, and a 30-day post-launch support window.", delay: ".25" },
    { q: "Can we scale the project as we grow?", a: "Absolutely. Every system I build is structured for expansion, with a clear upgrade path from initial launch onward.", delay: ".3" },
    { q: "What technologies and frameworks do you use?", a: "Figma for design, React, TypeScript, and Next.js for production web apps, and Webflow or Framer for marketing sites — picked to fit your goals and scale.", delay: ".35" },
    { q: "How do I initiate a new project?", a: "Send me a brief through the contact form and I'll get back to you within 1–2 business days to align on scope, timeline, and budget.", delay: ".4" },
];

export default function Section8() {
    const [faqs, setFaqs] = useState<HomeFaq[]>(DEFAULT_FAQS);
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    useEffect(() => {
        let active = true;
        getFaqs()
            .then((data: FaqItem[]) => {
                if (!active || !Array.isArray(data) || data.length < 4) return;
                setFaqs(
                    data.map((f, idx) => ({
                        q: f.question,
                        a: f.answer,
                        delay: `.${Math.min(45, (idx + 1) * 5).toString().padStart(2, "0")}`,
                        open: idx === 0,
                    })),
                );
            })
            .catch(() => {});
        return () => {
            active = false;
        };
    }, []);

    return (
        <section className="sec-8-home-12" aria-label="Frequently Asked Questions">
            <div className="container">
                <header className="sec-8-home-12__header">
                    <p className="sec-8-home-12__eyebrow at_fade_anim" data-fade-from="bottom" data-delay=".05">FAQ</p>
                    <h2 className="sec-8-home-12__title reveal-text mb-0"><RevealText>Frequently Asked Questions.</RevealText></h2>
                </header>

                <div className="sec-8-home-12__list">
                    {faqs.map((f, i) => (
                        <details
                            key={`${f.q}-${i}`}
                            className="sec-8-home-12__item at_fade_anim"
                            data-fade-from="bottom"
                            data-delay={f.delay}
                            open={openIndex === i}
                        >
                            <summary
                                className="sec-8-home-12__summary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setOpenIndex((prev) => (prev === i ? null : i));
                                }}
                            >
                                <span className="sec-8-home-12__question">{f.q}</span>
                                <span className="sec-8-home-12__toggle" aria-hidden="true">
                                    <span className="sec-8-home-12__bar sec-8-home-12__bar--h"></span>
                                    <span className="sec-8-home-12__bar sec-8-home-12__bar--v"></span>
                                </span>
                            </summary>
                            <div className="sec-8-home-12__answer">
                                <span className="sec-8-home-12__divider" aria-hidden="true"></span>
                                <p className="mb-0">{f.a}</p>
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
