import { useEffect, useState } from "react";
import RevealText from "@/shared/effects/RevealText";
import {
  getFaqsSectionData,
  readCachedFaqs,
  readCachedSocialProofConfig,
  type FaqItem,
  type SocialProofSectionConfig,
} from "@/services/api";

export default function HomeFaq() {
  const [faqs, setFaqs] = useState<FaqItem[]>(readCachedFaqs);
  const [config, setConfig] = useState<SocialProofSectionConfig>(
    readCachedSocialProofConfig,
  );

  useEffect(() => {
    let active = true;
    getFaqsSectionData()
      .then(({ items: nextFaqs, config: nextCfg }) => {
        if (!active) return;
        setFaqs((prev) =>
          JSON.stringify(prev) === JSON.stringify(nextFaqs) ? prev : nextFaqs,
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

  if (faqs.length === 0) return null;

  return (
    <section
      className="sec-8-home-12"
      aria-label="Frequently Asked Questions"
    >
      <div className="container">
        <header className="sec-8-home-12__header">
          <p
            className="sec-8-home-12__eyebrow at_fade_anim"
            data-fade-from="bottom"
            data-delay=".05"
          >
            {config.homeFaqEyebrow}
          </p>
          <h2
            key={config.homeFaqTitle}
            className="sec-8-home-12__title reveal-text mb-0"
          >
            <RevealText>{config.homeFaqTitle}</RevealText>
          </h2>
        </header>

        <div className="sec-8-home-12__list">
          {faqs.map((f, i) => (
            <details
              key={f.id || i}
              className="sec-8-home-12__item at_fade_anim"
              data-fade-from="bottom"
              data-delay={`.${String(Math.min(45, (i + 1) * 5)).padStart(2, "0")}`}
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
                <span
                  className="sec-8-home-12__divider"
                  aria-hidden="true"
                ></span>
                <p className="mb-0">{f.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
