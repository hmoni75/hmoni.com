import PageMeta from "@/seo/PageMeta";
import PricingPlans from "@/pages/pricing/sections/PricingPlans";
import ServiceDetails from "@/pages/pricing/sections/ServiceDetails";
import AboutFaqSection from "@/shared/sections/AboutFaqSection";

export default function PricingPage() {
  return (
    <>
      <PageMeta title="H Moni - Pricing" />
      <PricingPlans className="pt-100" showNoise={false} />
      <ServiceDetails />
      <AboutFaqSection />
            
    </>
  );
}

