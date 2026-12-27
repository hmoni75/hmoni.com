import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

type ScrollSmootherInstance = {
  kill?: () => void;
  scrollTop?: (offset?: number) => number | void;
  effects?: (
    targets: string | Element | Element[],
    config?: {
      speed?: unknown;
      lag?: unknown;
      effectsPadding?: number;
      refresh?: boolean;
    },
  ) => unknown;
  refresh?: (safe?: boolean) => void;
};

/**
 * Smooth scroll (ScrollSmoother).
 *
 * Re-scans `[data-speed]` / `[data-lag]`, resets smoother scroll offset on SPA route
 * changes, and refreshes ScrollTrigger whenever `#smooth-content` height changes
 * as async CMS sections or lazy images settle.
 */
export default function SmoothScrollEffect() {
  const scrollSmootherRef = useRef<ScrollSmootherInstance | null>(null);
  const { pathname } = useLocation();

  // One-time init of ScrollSmoother + ResizeObserver to keep footer ScrollTriggers accurate.
  useEffect(() => {
    let mounted = true;
    let resizeObserver: ResizeObserver | null = null;
    let debounceTimer: number | null = null;

    const init = async () => {
      const gsap = (await import("gsap")).default;
      const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
      gsap.registerPlugin(ScrollTrigger);

      if (!mounted) return;

      const smoothWrapper = document.getElementById("smooth-wrapper");
      const smoothContent = document.getElementById("smooth-content");
      if (!mounted) return;

      if (smoothWrapper && smoothContent) {
        const ScrollSmootherMod = await import("gsap/ScrollSmoother");
        const ScrollSmoother = ScrollSmootherMod.default as unknown as {
          create: (opts: object) => ScrollSmootherInstance;
        };
        gsap.registerPlugin(ScrollSmoother as never);
        if (!mounted) return;
        scrollSmootherRef.current = ScrollSmoother.create({
          wrapper: smoothWrapper,
          content: smoothContent,
          smooth: 1.35,
          effects: true,
          smoothTouch: 0.15,
          ignoreMobileResize: true,
        });

        if (typeof ResizeObserver !== "undefined") {
          let lastHeight = smoothContent.offsetHeight;
          resizeObserver = new ResizeObserver(() => {
            if (!mounted) return;
            const nextHeight = smoothContent.offsetHeight;
            if (Math.abs(nextHeight - lastHeight) < 4) return;
            lastHeight = nextHeight;
            if (debounceTimer !== null) window.clearTimeout(debounceTimer);
            debounceTimer = window.setTimeout(() => {
              if (!mounted) return;
              ScrollTrigger.refresh();
            }, 140);
          });
          resizeObserver.observe(smoothContent);
        }
      }
    };

    void init();

    return () => {
      mounted = false;
      if (debounceTimer !== null) window.clearTimeout(debounceTimer);
      resizeObserver?.disconnect();
      scrollSmootherRef.current?.kill?.();
      scrollSmootherRef.current = null;
    };
  }, []);

  // Re-sync ScrollSmoother & ScrollTrigger on SPA route changes.
  const firstRenderRef = useRef(true);
  useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return;
    }
    let cancelled = false;
    let attempts = 0;

    const apply = async () => {
      if (cancelled) return;
      const smoother = scrollSmootherRef.current;
      if (!smoother?.effects) {
        if (attempts++ < 60) {
          requestAnimationFrame(() => {
            void apply();
          });
        }
        return;
      }

      // Immediately sync ScrollSmoother's internal scroll offset to top on route navigation
      smoother.scrollTop?.(0);

      const els = Array.from(
        document.querySelectorAll<HTMLElement>(
          "#smooth-content [data-speed], #smooth-content [data-lag]",
        ),
      );
      if (els.length > 0) {
        smoother.effects(els, { refresh: false });
      }
      smoother.refresh?.(true);

      const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    };

    requestAnimationFrame(() => {
      void apply();
    });
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}
