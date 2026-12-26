import PageMeta from "@/seo/PageMeta";
import Projects from "@/pages/portfolio/sections/Projects";
import AboutFaqSection from "@/shared/sections/AboutFaqSection";

export default function PortfolioPage() {
  return (
    <>
      <PageMeta
        title="Portfolio & Selected Works | H Moni"
        description="Explore selected UI/UX design, brand identity, SaaS product interfaces, and full-stack web engineering projects by H Moni."
      />
      <Projects />
      <AboutFaqSection />
    </>
  );
}

