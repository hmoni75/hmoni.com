import PageMeta from "@/seo/PageMeta";
import AboutIntro from "@/pages/about-me/sections/AboutIntro";
import Process from "@/pages/about-me/sections/Process";
import Testimonials from "@/pages/about-me/sections/Testimonials";
import Stats from "@/pages/about-me/sections/Stats";
import Gallery from "@/pages/about-me/sections/Gallery";
import Skills from "@/pages/about-me/sections/Skills";
import AboutFaqSection from "@/shared/sections/AboutFaqSection";

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Me | H Moni"
        description="Learn about H Moni — Creative Designer & Full-Stack Engineer specializing in bespoke UI/UX design systems, React & TypeScript applications, and digital brand strategy."
      />
      <AboutIntro />
      <Process />
      <Testimonials />
      <Stats />
      <Gallery />
      <Skills />
      <AboutFaqSection />
    </>
  );
}
