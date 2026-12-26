import { useEffect, useMemo, useState } from "react";
import RevealText from "@/shared/effects/RevealText";
import OdometerCounter from "@/shared/elements/OdometerCounter";
import {
  getExperience,
  getImgSrc,
  getTechStack,
  type ExperienceItem,
  type TechStackItem,
} from "@/services/api";

const ARROW_SVG = (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
      fill="currentColor"
    />
  </svg>
);

const CARD_THUMBS = [
  "/assets/imgs/pages/img-148.webp",
  "/assets/imgs/pages/img-149.webp",
  "/assets/imgs/pages/img-150.webp",
  "/assets/imgs/pages/img-151.webp",
  "/assets/imgs/pages/img-152.webp",
];

function parseProficiencyScore(raw?: string): number {
  const num = Number.parseInt(String(raw || ""), 10);
  if (Number.isFinite(num) && num > 0 && num <= 100) return num;
  const lower = String(raw || "").toLowerCase();
  if (lower.includes("expert")) return 98;
  if (lower.includes("advanced")) return 92;
  if (lower.includes("intermediate")) return 82;
  return 95;
}

export default function AboutSkills() {
  const [techItems, setTechItems] = useState<TechStackItem[]>([]);
  const [experience, setExperience] = useState<ExperienceItem[]>([]);

  useEffect(() => {
    let active = true;
    getTechStack().then((data) => {
      if (active && Array.isArray(data)) setTechItems(data);
    });
    getExperience().then((data) => {
      if (active && Array.isArray(data)) setExperience(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const skillCards = useMemo(() => {
    const groups = new Map<string, TechStackItem[]>();
    for (const item of techItems) {
      const cat = item.category || "Development";
      const bucket = groups.get(cat) || [];
      bucket.push(item);
      groups.set(cat, bucket);
    }
    return Array.from(groups.entries()).map(([category, items], idx) => {
      const avg = Math.round(
        items.reduce((sum, t) => sum + parseProficiencyScore(t.proficiency), 0) /
          Math.max(1, items.length),
      );
      return {
        thumb: CARD_THUMBS[idx % CARD_THUMBS.length],
        title: category,
        tags: items.map((t, j) => ({
          icon: getImgSrc(
            t.icon_url,
            `/assets/imgs/icons/logo-${((idx * 3 + j) % 15) + 1}.svg`,
          ),
          label: t.name,
        })),
        score: avg,
      };
    });
  }, [techItems]);

  return (
    <section className="sec-6-about pt-120 pb-80 p-relative bg-neutral-50">
      <div className="container p-relative z-1">
        <div className="row pb-100 align-items-lg-end">
          <div className="col-lg-4">
            <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase">
                <span className="text-1">my skills</span>
                <span className="text-2">my skills</span>
              </span>
              <i>
                {ARROW_SVG}
                {ARROW_SVG}
              </i>
            </span>
            <h3 className="reveal-text">
              <RevealText>Tech Stack / Tools</RevealText>
            </h3>
          </div>
          <div className="col-xxl-5 col-lg-7 text-lg-end ms-auto">
            <h6 className="fw-600 fz-font-lg">
              I fuse modern product UI/UX systems, TypeScript engineering, and
              performant full-stack architecture to ship reliable digital
              experiences.
            </h6>
          </div>
        </div>
      </div>

      <div className="container p-relative z-1">
        <div className="row">
          <div className="col-12">
            <div className="skill-cards">
              {skillCards.map((card, i) => (
                <div key={`${card.title}-${i}`} className="skill-card scroll-move-up">
                  <div className="skill-card__thumb">
                    <img
                      className="img-cover"
                      src={card.thumb}
                      alt={card.title}
                      width={400}
                      height={300}
                      loading="lazy"
                    />
                  </div>
                  <h6 className="skill-card__title">{card.title}</h6>
                  <div className="skill-card__content">
                    <div className="skill-card__tags">
                      {card.tags.map((tag, j) => (
                        <span key={`${tag.label}-${j}`} className="skill-card__tag">
                          <img
                            src={tag.icon}
                            alt={tag.label}
                            width={24}
                            height={24}
                            className="skill-card__tag-icon"
                            style={{ height: 24, width: "auto" }}
                            loading="lazy"
                          />
                          {tag.label}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="skill-card__score">
                    <span className="skill-card__score-value">
                      <OdometerCounter count={card.score} />
                    </span>
                    /100
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {experience.length > 0 ? (
          <div className="row pt-100">
            <div className="col-lg-4 mb-4 mb-lg-0">
              <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                <span className="text-uppercase">
                  <span className="text-1">experience</span>
                  <span className="text-2">experience</span>
                </span>
                <i>
                  {ARROW_SVG}
                  {ARROW_SVG}
                </i>
              </span>
              <h4>Career Timeline</h4>
            </div>
            <div className="col-lg-8">
              {experience.map((exp, idx) => (
                <div
                  key={exp.id || idx}
                  className="d-flex flex-column flex-md-row justify-content-between gap-3 py-4 border-bottom-100"
                >
                  <div>
                    <h5 className="fw-600 mb-1">{exp.role}</h5>
                    <p className="fz-font-md neutral-700 fw-500 mb-2">
                      {exp.company}
                    </p>
                    {exp.description ? (
                      <p className="fz-font-md neutral-500 mb-0">
                        {exp.description}
                      </p>
                    ) : null}
                  </div>
                  <div className="text-md-end flex-shrink-0">
                    <span className="fz-font-md fw-600 neutral-900">
                      {exp.period}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
