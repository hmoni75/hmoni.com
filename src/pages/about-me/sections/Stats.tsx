import { useEffect, useState } from "react";
import RevealText from "@/shared/effects/RevealText";
import OdometerCounter from "@/shared/elements/OdometerCounter";
import {
  getStatsSectionData,
  readCachedAboutConfig,
  readCachedStats,
  type AboutPageConfig,
  type StatItem,
} from "@/services/api";

export default function AboutStats() {
  const [stats, setStats] = useState<StatItem[]>(readCachedStats);
  const [config, setConfig] = useState<AboutPageConfig>(readCachedAboutConfig);

  useEffect(() => {
    let active = true;
    getStatsSectionData()
      .then(({ items, config: nextCfg }) => {
        if (!active) return;
        setStats((prev) =>
          JSON.stringify(prev) === JSON.stringify(items) ? prev : items,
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

  if (stats.length === 0) return null;

  return (
    <section className="sec-4-about pt-120 pb-120">
      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <h3 key={config.statsHeadline} className="reveal-text">
              <RevealText>{config.statsHeadline}</RevealText>
            </h3>
          </div>
          <div className="pt-100">
            <div className="d-flex flex-wrap align-items-center justify-content-lg-between justify-content-center gap-md-5 gap-4">
              {stats.map((item, i) => {
                const rawVal = String(item.number_value || "0").trim();
                const prefixMatch = rawVal.match(/^([^0-9-]+)/);
                const numMatch = rawVal.match(/(\d+)/);
                const prefix = prefixMatch ? prefixMatch[1] : undefined;
                const count = numMatch ? Number(numMatch[1]) : 0;
                return (
                  <div key={item.id || i} className="text-center">
                    <h1 className="fw-600 mb-0">
                      <OdometerCounter
                        count={count}
                        prefix={prefix}
                        suffix={item.suffix}
                      />
                    </h1>
                    <h6 className="fw-500 fz-font-md neutral-500 mb-0">
                      {item.label}
                    </h6>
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
