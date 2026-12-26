import { useEffect, useState } from "react";
import RevealText from "@/shared/effects/RevealText";
import OdometerCounter from "@/shared/elements/OdometerCounter";
import { getStats, type StatItem } from "@/services/api";

const INITIAL_STATS: StatItem[] = [
  { id: 1, stat_key: "happy_clients", label: "Happy Global Clients", number_value: "120", suffix: "+" },
  { id: 2, stat_key: "completed_projects", label: "Completed Projects", number_value: "300", suffix: "+" },
  { id: 3, stat_key: "experience_years", label: "Years of Experience", number_value: "6", suffix: "+" },
  { id: 4, stat_key: "awards_won", label: "Design & Tech Recognition", number_value: "15", suffix: "+" },
];

export default function AboutStats() {
  const [stats, setStats] = useState<StatItem[]>(INITIAL_STATS);

  useEffect(() => {
    let active = true;
    getStats().then((data) => {
      if (active && Array.isArray(data) && data.length > 0) {
        setStats(data);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="sec-4-about pt-120 pb-120">
      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <h3 className="reveal-text">
              <RevealText>
                Years of Craft, Hundreds of Launches, and Trusted Global Partners
              </RevealText>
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
