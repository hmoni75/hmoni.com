import { useEffect, useState } from "react";
import RevealText from "@/shared/effects/RevealText";
import { getFaqs, type FaqItem } from "@/services/api";

const INITIAL_FAQS: FaqItem[] = [
  {
    id: 1,
    question: "How long does a typical project take?",
    answer:
      "Most requests are turned around within 48 hours, though full landing pages or branded systems typically take 1–4 weeks with clear milestones upfront.",
    category: "Timeline",
  },
  {
    id: 2,
    question: "What does the collaboration process look like?",
    answer:
      "I start with a kickoff call to align on goals, then move into structured sprints with weekly reviews so you always know what is shipping next.",
    category: "Process",
  },
  {
    id: 3,
    question: "Who will be my main point of contact?",
    answer:
      "You work with me directly from kickoff through launch — no account managers, no handoffs, no waiting on a queue.",
    category: "General",
  },
  {
    id: 4,
    question: "What is included in the final delivery?",
    answer:
      "You receive production-ready files, a documented design system, clean source code with handoff notes, and a 30-day post-launch support window.",
    category: "Delivery",
  },
];

export default function HomeFaq() {
  const [faqs, setFaqs] = useState<FaqItem[]>(INITIAL_FAQS);

  useEffect(() => {
    let active = true;
    getFaqs().then((data) => {
      if (active && Array.isArray(data) && data.length > 0) {
        setFaqs(data);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="sec-8-home-12" aria-label="Frequently Asked Questions">
      <div className="container">
        <header className="sec-8-home-12__header">
          <p className="sec-8-home-12__eyebrow at_fade_anim" data-fade-from="bottom" data-delay=".05">
            FAQ
          </p>
          <h2 className="sec-8-home-12__title reveal-text mb-0">
            <RevealText>Frequently Asked Questions.</RevealText>
          </h2>
        </header>

        <div className="sec-8-home-12__list">
          {faqs.map((f, i) => (
            <details
              key={f.id || i}
              className="sec-8-home-12__item at_fade_anim"
              data-fade-from="bottom"
              data-delay={`.${String((i + 1) * 5).padStart(2, "0")}`}
              name="H Moni-home-12-faq"
              open={i === 0}
            >
              <summary className="sec-8-home-12__summary">
                <span className="sec-8-home-12__question">{f.question}</span>
                <span className="sec-8-home-12__toggle" aria-hidden="true">
                  <span className="sec-8-home-12__bar sec-8-home-12__bar--h"></span>
                  <span className="sec-8-home-12__bar sec-8-home-12__bar--v"></span>
                </span>
              </summary>
              <div className="sec-8-home-12__answer">
                <span className="sec-8-home-12__divider" aria-hidden="true"></span>
                <p className="mb-0">{f.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
