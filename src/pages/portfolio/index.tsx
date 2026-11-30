import PageMeta from "@/seo/PageMeta";
import Projects from "@/pages/portfolio/sections/Projects";
import AboutFaqSection from "@/shared/sections/AboutFaqSection";

export default function PortfolioPage() {
  return (
    <>
      <PageMeta title="H Moni - Portfolio" />
      <Projects />
      <AboutFaqSection />
        
    </>
  );
}

