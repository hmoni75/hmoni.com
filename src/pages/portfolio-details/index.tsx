import PageMeta from "@/seo/PageMeta";
import ProjectOverview from "@/pages/portfolio-details/sections/ProjectOverview";
import ProjectGallery from "@/pages/portfolio-details/sections/ProjectGallery";

export default function PortfolioDetailsPage() {
  return (
    <>
      <PageMeta title="H Moni - Project Details" />
      <ProjectOverview />
      <ProjectGallery />
            
    </>
  );
}

