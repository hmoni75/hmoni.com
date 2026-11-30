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
      <PageMeta title="H Moni - About" />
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
