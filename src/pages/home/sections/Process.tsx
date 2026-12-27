import { useEffect, useState } from "react";
import RevealText from "@/shared/effects/RevealText";
import {
  getImgSrc,
  getProcessSectionData,
  readCachedProcessSteps,
  readCachedServicesProcessConfig,
  type ProcessStep,
  type ServicesProcessSectionConfig,
} from "@/services/api";

const DEFAULT_HOME_PROCESS_IMGS = [
  "/assets/imgs/pages/home-12/sec-4-process-10.png",
  "/assets/imgs/pages/home-12/sec-4-process-12.png",
  "/assets/imgs/pages/home-12/sec-4-process-11.png",
  "/assets/imgs/pages/img-141.webp",
];

function resolveStepImage(step: ProcessStep, idx: number): string {
  const raw = (step.img || step.image_url || "").trim();
  const fallback =
    DEFAULT_HOME_PROCESS_IMGS[idx % DEFAULT_HOME_PROCESS_IMGS.length];
  if (!raw) return fallback;
  if (
    raw.startsWith("http://") ||
    raw.startsWith("https://") ||
    raw.startsWith("data:") ||
    raw.startsWith("/") ||
    raw.startsWith("uploads/") ||
    raw.startsWith("storage/")
  ) {
    return getImgSrc(raw, fallback);
  }
  return `/assets/imgs/pages/home-12/${raw}`;
}

export default function Section4() {
  const [steps, setSteps] = useState<ProcessStep[]>(readCachedProcessSteps);
  const [config, setConfig] = useState<ServicesProcessSectionConfig>(
    readCachedServicesProcessConfig,
  );

  useEffect(() => {
    let isMounted = true;
    getProcessSectionData()
      .then(({ steps: nextSteps, config: nextCfg }) => {
        if (!isMounted) return;
        setSteps((prev) =>
          JSON.stringify(prev) === JSON.stringify(nextSteps) ? prev : nextSteps,
        );
        setConfig((prev) =>
          JSON.stringify(prev) === JSON.stringify(nextCfg) ? prev : nextCfg,
        );
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="sec-4-home-12" aria-label="Process Philosophy">
      <div className="container">
        <header className="sec-4-home-12__header">
          <p
            className="sec-4-home-12__eyebrow at_fade_anim"
            data-fade-from="bottom"
            data-delay=".05"
          >
            {config.processEyebrow}
          </p>
          <h2
            key={config.processHeadline}
            className="sec-4-home-12__title reveal-text mb-0"
          >
            <RevealText>{config.processHeadline}</RevealText>
          </h2>
        </header>

        <div className="sec-4-home-12__row">
          {steps.map((p, idx) => (
            <div
              key={p.id || p.title || idx}
              className="card-home-12-process at_fade_anim"
              data-fade-from="bottom"
              data-delay={p.delay || `${(0.05 + idx * 0.1).toFixed(2)}`}
            >
              <div className="card-home-12-process__image anim-zoomin-wrap">
                <img
                  className="card-home-12-process__img anim-zoomin"
                  src={resolveStepImage(p, idx)}
                  alt={p.title}
                  loading="lazy"
                />
              </div>
              <div className="card-home-12-process__text">
                <h3 className="card-home-12-process__title">
                  {p.step_num ? `${p.step_num}. ` : ""}
                  {p.title}
                </h3>
                <p className="card-home-12-process__desc">
                  {p.desc || p.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
