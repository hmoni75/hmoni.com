import React from "react";
import RevealText from "@/shared/effects/RevealText";
import OdometerCounter from "@/shared/elements/OdometerCounter";

// About 3 Section 4 - Stats (Years of Practice, Deployments, Partners)

const STATS = [
    { count: 120, prefix: undefined as React.ReactNode, suffix: "+", label: "Happy Global Clients" },
    { count: 300, prefix: undefined as React.ReactNode, suffix: "+", label: "Projects Delivered" },
    { count: 6, prefix: undefined as React.ReactNode, suffix: "+", label: "Years of Experience" },
    { count: 99, prefix: undefined as React.ReactNode, suffix: "%", label: "Client Satisfaction" },
    { count: 15, prefix: undefined as React.ReactNode, suffix: "+", label: "Design & Tech Awards" },
];

export default function AboutStats() {
    return (
        <section className="sec-4-about pt-120 pb-120">
            <div className="container">
                <div className="row">
                    <div className="col-lg-8">
                        <h3 className="reveal-text">
                            <RevealText>
                                Years of Craft, Hundreds of Launches, and Long-Term Global Partners
                            </RevealText>
                        </h3>
                    </div>
                    <div className="pt-100">
                        <div className="d-flex flex-wrap align-items-center justify-content-lg-between justify-content-center gap-md-5 gap-4">
                            {STATS.map((item, i) => (
                                <div key={i} className="text-center">
                                    <div className="h1 fw-600 mb-0">
                                        <OdometerCounter
                                            count={item.count}
                                            prefix={item.prefix}
                                            suffix={item.suffix}
                                        />
                                    </div>
                                    <h6 className="fw-500 fz-font-md neutral-500 mb-0">{item.label}</h6>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
