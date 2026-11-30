import { useLocation } from "react-router-dom";
import { useDataBackground } from "@/shared/hooks/useDataBackground";
import useCollapse from "@/shared/hooks/useCollapse";
import useImageHoverEffects from "@/shared/utils/ImageHoverEffects";
import ParallaxEffect from "@/shared/effects/ParallaxEffect";
import ParallaxSceneEffect from "@/shared/effects/ParallaxSceneEffect";
import RevealTextEffect from "@/shared/effects/RevealTextEffect";
import AboutSvgEffect from "@/shared/effects/AboutSvgEffect";
import ScrollMoveUpEffect from "@/shared/effects/ScrollMoveUpEffect";
import ScrollSectionEffects from "@/shared/effects/ScrollSectionEffects";
import ScrollRotateMoveEffect from "@/shared/effects/ScrollRotateMoveEffect";
import ScrollRotateIdleEffect from "@/shared/effects/ScrollRotateIdleEffect";
import AtItemAnimeEffect from "@/shared/effects/AtItemAnimeEffect";
import FadeAnimEffect from "@/shared/effects/FadeAnimEffect";
import CharAnimEffect from "@/shared/effects/CharAnimEffect";
import ScaleImageScrollEffect from "@/shared/effects/ScaleImageScrollEffect";
import ThrowableEffect from "@/shared/effects/ThrowableEffect";
import CarouselTickerEffect from "@/shared/effects/CarouselTickerEffect";
import TextScrambleEffect from "@/shared/effects/TextScrambleEffect";
import AnimZoominEffect from "@/shared/effects/AnimZoominEffect";
import Home12Sec2StackEffect from "@/shared/effects/Home12Sec2StackEffect";
import CursorTrailEffect from "@/shared/effects/CursorTrailEffect";

/**
 * Remount effects on route change so new page DOM is initialized.
 * Mirrors Next.js `components/layout/ClientEffects.tsx`.
 * SPA navigation doesn't remount MainLayout like Next App Router does, so we key by pathname.
 */
export default function GlobalEffects() {
  const location = useLocation();
  const key = location.pathname;

  // Hook-based effects: bind document-level handlers fresh on each route.
  useDataBackground();
  useCollapse();
  useImageHoverEffects();

  return (
    <>
      <ParallaxSceneEffect key={`scene-${key}`} />
      <ParallaxEffect key={`parallax-${key}`} />
      <RevealTextEffect key={`reveal-${key}`} />
      <AboutSvgEffect key={`about-svg-${key}`} />
      <ScrollMoveUpEffect key={`move-${key}`} />
      <ScrollSectionEffects key={`scroll-sections-${key}`} />
      <ScrollRotateMoveEffect key={`rotate-move-${key}`} />
      <ScrollRotateIdleEffect key={`rotate-idle-${key}`} />
      <AtItemAnimeEffect key={`at-item-anime-${key}`} />
      <FadeAnimEffect key={`fade-${key}`} />
      <ScaleImageScrollEffect key={`scale-img-${key}`} />
      <CharAnimEffect key={`char-anim-${key}`} />
      <ThrowableEffect key={`throwable-${key}`} />
      <CarouselTickerEffect key={`carousel-ticker-${key}`} />
      <TextScrambleEffect key={`text-scramble-${key}`} />
      <AnimZoominEffect key={`anim-zoomin-${key}`} />
      <Home12Sec2StackEffect key={`h12s2stack-${key}`} />
      <CursorTrailEffect key={`cursor-trail-${key}`} />
    </>
  );
}
