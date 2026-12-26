import PageMeta from "@/seo/PageMeta";
import HeroSection from "@/pages/home/sections/Hero";
import SelectedProjectsSection from "@/pages/home/sections/SelectedProjects";
import ServiceSection from "@/pages/home/sections/Services";
import ProcessPhilosophySection from "@/pages/home/sections/Process";
import AboutMeSection from "@/pages/home/sections/About";
import FaqSection from "@/pages/home/sections/Faq";
import TestimonialsSection from "@/pages/home/sections/Testimonials";
export default function HomePage() {
  return (
    <>
      <PageMeta
        title="H Moni — Creative Designer, Full-Stack Engineer & Digital Studio"
        description="H Moni is an elite creative designer, full-stack engineer, and digital strategist crafting high-converting web applications, bespoke UI/UX design systems, and cinematic brand identities."
      />
      <HeroSection />
      <SelectedProjectsSection />
      <ServiceSection />
      <ProcessPhilosophySection />
      <AboutMeSection />
      <TestimonialsSection />
      <FaqSection />
    </>
  );
}
