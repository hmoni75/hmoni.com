import { useEffect, useRef } from "react";

const SELECTOR = ".at-about-svg-wrap";

type GsapContext = { revert: () => void };

export default function AboutSvgEffect() {
  const ctxRef = useRef<GsapContext | null>(null);

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      const gsap = (await import("gsap")).default;
      const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
      gsap.registerPlugin(ScrollTrigger);

      if (!mounted) return;

      const ctx = (
        gsap as unknown as { context: (fn: () => void) => GsapContext }
      ).context(() => {
        const wraps = document.querySelectorAll<HTMLElement>(SELECTOR);

        wraps.forEach((svgWrap) => {
          if (svgWrap.hasAttribute("data-about-svg-done")) return;
          const svgLeft =
            svgWrap.querySelector<SVGSVGElement>("svg:nth-child(1)");
          const svgCenter =
            svgWrap.querySelector<SVGSVGElement>("svg:nth-child(2)");
          const svgRight =
            svgWrap.querySelector<SVGSVGElement>("svg:nth-child(3)");

          const stOpts = {
            trigger: svgWrap,
            start: "top 90%",
            end: "bottom center",
            scrub: 1,
          };

          if (svgLeft) {
            gsap.from(svgLeft, {
              transformOrigin: "left center",
              duration: 1,
              ease: "power2.out",
              x: "-100px",
              scrollTrigger: stOpts,
            });
          }

          if (svgCenter) {
            gsap.from(svgCenter, {
              transformOrigin: "center center",
              duration: 1,
              ease: "power2.out",
              y: "-100px",
              scrollTrigger: stOpts,
            });
          }

          if (svgRight) {
            gsap.from(svgRight, {
              transformOrigin: "right center",
              duration: 1,
              ease: "power2.out",
              x: "100px",
              scrollTrigger: stOpts,
            });
          }

          svgWrap.setAttribute("data-about-svg-done", "true");
        });
      });

      if (!mounted) {
        ctx.revert();
        return;
      }
      ctxRef.current = ctx;
    };

    requestAnimationFrame(() => {
      requestAnimationFrame(() => void init());
    });

    return () => {
      mounted = false;
      ctxRef.current?.revert();
      ctxRef.current = null;
      document
        .querySelectorAll(SELECTOR)
        .forEach((el) => el.removeAttribute("data-about-svg-done"));
    };
  }, []);

  return null;
}

