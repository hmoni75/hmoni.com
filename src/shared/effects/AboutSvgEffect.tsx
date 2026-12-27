import { useEffect } from "react";

const SELECTOR = ".at-about-svg-wrap";

/**
 * GSAP ScrollTrigger animation for .at-about-svg-wrap:
 * - 1st SVG: from x -100 -> 0, transformOrigin left center
 * - 2nd SVG: from y -100 -> 0, transformOrigin center center
 * - 3rd SVG: from x 100 -> 0, transformOrigin right center
 *
 * Uses gsap.context() + explicit fromTo() so persistent elements inside
 * <Footer7 /> cleanly revert their inline transforms on every SPA route change
 * instead of locking into -100 -> -100.
 */
export default function AboutSvgEffect() {
  useEffect(() => {
    let mounted = true;
    let revertCtx: (() => void) | null = null;
    let refreshTimer: number | null = null;

    const init = async () => {
      const gsap = (await import("gsap")).default;
      const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
      gsap.registerPlugin(ScrollTrigger);

      if (!mounted) return;

      const ctx = gsap.context(() => {
        const wraps = document.querySelectorAll<HTMLElement>(SELECTOR);

        wraps.forEach((svgWrap) => {
          const svgLeft =
            svgWrap.querySelector<SVGSVGElement>("svg:nth-child(1)");
          const svgCenter =
            svgWrap.querySelector<SVGSVGElement>("svg:nth-child(2)");
          const svgRight =
            svgWrap.querySelector<SVGSVGElement>("svg:nth-child(3)");

          const targets = [svgLeft, svgCenter, svgRight].filter(
            (el): el is SVGSVGElement => Boolean(el),
          );
          if (targets.length === 0) return;

          // Clear any residual inline transforms from previous route transitions
          gsap.set(targets, { clearProps: "transform,x,y" });

          const footerEl = svgWrap.closest<HTMLElement>("footer");
          const tl = gsap.timeline({
            scrollTrigger: footerEl
              ? {
                  trigger: footerEl,
                  start: "top 92%",
                  end: "bottom-=40 bottom",
                  scrub: 1,
                  invalidateOnRefresh: true,
                }
              : {
                  trigger: svgWrap,
                  start: "top 90%",
                  end: "bottom center",
                  scrub: 1,
                  invalidateOnRefresh: true,
                },
          });

          if (svgLeft) {
            tl.fromTo(
              svgLeft,
              { x: -100 },
              {
                x: 0,
                duration: 1,
                ease: "power2.out",
                transformOrigin: "left center",
              },
              0,
            );
          }

          if (svgCenter) {
            tl.fromTo(
              svgCenter,
              { y: -100 },
              {
                y: 0,
                duration: 1,
                ease: "power2.out",
                transformOrigin: "center center",
              },
              0,
            );
          }

          if (svgRight) {
            tl.fromTo(
              svgRight,
              { x: 100 },
              {
                x: 0,
                duration: 1,
                ease: "power2.out",
                transformOrigin: "right center",
              },
              0,
            );
          }
        });
      });

      revertCtx = () => ctx.revert();
      ScrollTrigger.refresh();
      refreshTimer = window.setTimeout(() => {
        if (mounted) ScrollTrigger.refresh();
      }, 350);
    };

    const raf1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        void init();
      });
    });

    return () => {
      mounted = false;
      cancelAnimationFrame(raf1);
      if (refreshTimer !== null) {
        window.clearTimeout(refreshTimer);
      }
      revertCtx?.();
      revertCtx = null;
    };
  }, []);

  return null;
}
