import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  getPricingPlans,
  readCachedPricingPlans,
  type PricingPlan,
} from "@/services/api";

const ARROW_SVG = (
  <svg
    width="11"
    height="11"
    viewBox="0 0 11 11"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
      fill="currentColor"
    />
  </svg>
);

const FEATURE_ICON_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
  >
    <path
      d="M9 0C13.9706 0 18 4.02944 18 9C18 13.9706 13.9706 18 9 18C4.02944 18 0 13.9706 0 9C0 4.02944 4.02944 0 9 0ZM8 5V8H5V10H8V13H10V10H13V8H10V5H8Z"
      fill="currentColor"
    />
  </svg>
);

type Section12PricingProps = {
  plans?: PricingPlan[];
  titleSlot?: ReactNode;
  footerSlot?: ReactNode;
};

function PlanCtaButton({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  const isExternalOrProtocol =
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:");
  const opensNewTab =
    href.startsWith("http://") || href.startsWith("https://");

  const inner = (
    <>
      <span>
        <span className="text-1 text-capitalize">{label}</span>
        <span className="text-2 text-capitalize">{label}</span>
      </span>
      <i>
        {ARROW_SVG}
        {ARROW_SVG}
      </i>
    </>
  );

  if (isExternalOrProtocol) {
    return (
      <a
        className="at-btn px-5"
        href={href}
        target={opensNewTab ? "_blank" : undefined}
        rel={opensNewTab ? "noreferrer" : undefined}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link className="at-btn px-5" to={href || "/contact"}>
      {inner}
    </Link>
  );
}

export default function Section12Pricing({
  plans: externalPlans,
  titleSlot,
  footerSlot,
}: Section12PricingProps) {
  const [internalPlans, setInternalPlans] = useState<PricingPlan[]>(
    readCachedPricingPlans,
  );

  useEffect(() => {
    if (externalPlans) return;
    let isMounted = true;
    getPricingPlans()
      .then((data) => {
        if (!isMounted || !Array.isArray(data)) return;
        setInternalPlans((prev) =>
          JSON.stringify(prev) === JSON.stringify(data) ? prev : data,
        );
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, [externalPlans]);

  const plans = externalPlans ?? internalPlans;

  const getPriceClass = (idx: number, isPop: boolean) => {
    if (isPop) return "text-price-growth";
    if (idx % 3 === 2) return "text-price-scale";
    if (idx % 3 === 1) return "text-price-growth";
    return "text-price-starter";
  };

  return (
    <>
      <div className="row align-items-end mb-60 g-4">
        <div className="col-lg-9">{titleSlot}</div>
        <div className="col-lg-3 ms-lg-auto" />
      </div>

      <div className="row justify-content-center g-4">
        {plans.map((plan, idx) => {
          const isPop = Boolean(plan.is_popular);
          const badgeLabel = (plan.badge || "").trim();
          return (
            <div
              key={plan.id || plan.plan_key || idx}
              className="col-lg-4 col-md-6"
            >
              <div
                className={`home-2-pricing-card ${
                  isPop ? "home-2-pricing-card--popular" : ""
                }`.trim()}
              >
                {(isPop || Boolean(badgeLabel)) && (
                  <span className="home-2-pricing-card__badge">
                    {badgeLabel || "Most popular"}
                  </span>
                )}
                <div className="home-2-pricing-card__body">
                  <h4 className="home-2-pricing-card__title">{plan.title}</h4>
                  <div className="home-2-pricing-card__price">
                    <span
                      className={`home-2-pricing-card__price-value ${getPriceClass(
                        idx,
                        isPop,
                      )}`}
                    >
                      {plan.price}
                    </span>
                    {plan.billing_period ? (
                      <span className="home-2-pricing-card__price-period">
                        {plan.billing_period}
                      </span>
                    ) : null}
                  </div>
                  <p className="home-2-pricing-card__desc">
                    {plan.description}
                  </p>
                  <PlanCtaButton
                    href={plan.button_link || "/contact"}
                    label={plan.button_text || "Get Started"}
                  />
                </div>
                {plan.features.length > 0 ? (
                  <ul className="home-2-pricing-card__features">
                    {plan.features.map((feature, i) => (
                      <li key={i}>
                        <span className="home-2-pricing-card__feature-icon">
                          {FEATURE_ICON_SVG}
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          );
        })}
        {footerSlot}
      </div>
    </>
  );
}
