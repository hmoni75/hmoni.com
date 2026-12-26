import PageMeta from "@/seo/PageMeta";
import PricingPlans from "@/pages/pricing/sections/PricingPlans";
import ServiceDetails from "@/pages/pricing/sections/ServiceDetails";
import AboutFaqSection from "@/shared/sections/AboutFaqSection";

export default function PricingPage() {
  return (
    <>
      <PageMeta
        title="Pricing & Engagement Plans | H Moni"
        description="Transparent UI/UX design, brand identity, and full-stack web development engagement plans tailored to your business goals."
      />
      <PricingPlans className="pt-100" showNoise={false} />
      <ServiceDetails />
      <AboutFaqSection />
    </>
  );
}

