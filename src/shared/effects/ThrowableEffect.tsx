import { useEffect } from "react";

type WindowWithGlobals = Window & {
    gsap?: unknown;
    jQuery?: ((selector: string) => { tThrowable: () => unknown }) & {
        fn?: Record<string, unknown>;
    };
    Matter?: unknown;
};

const SCRIPTS = [
    "/assets/scripts/jquery-3.7.1.min.js",
    "/assets/scripts/matter.js",
    "/assets/scripts/throwable.js",
];

const loadScript = (src: string) =>
    new Promise<void>((resolve, reject) => {
        const existing = document.querySelector<HTMLScriptElement>(
            `script[data-throwable-src="${src}"]`
        );
        if (existing) {
            if (existing.dataset.loaded === "true") {
                resolve();
                return;
            }
            existing.addEventListener("load", () => resolve(), { once: true });
            existing.addEventListener("error", () => reject(new Error(`Failed: ${src}`)), { once: true });
            return;
        }
        const s = document.createElement("script");
        s.src = src;
        s.async = false;
        s.dataset.throwableSrc = src;
        s.addEventListener("load", () => {
            s.dataset.loaded = "true";
            resolve();
        });
        s.addEventListener("error", () => reject(new Error(`Failed: ${src}`)));
        document.body.appendChild(s);
    });

export default function ThrowableEffect() {
    useEffect(() => {
        const sceneEl = document.querySelector("[data-t-throwable-scene]");
        if (!sceneEl) return;

        let cancelled = false;

        (async () => {
            // throwable.js calls gsap.to / gsap.quickSetter / gsap.utils — expose globally
            const gsap = (await import("gsap")).default;
            (window as WindowWithGlobals).gsap = gsap;

            if (cancelled) return;

            try {
                for (const src of SCRIPTS) {
                    await loadScript(src);
                    if (cancelled) return;
                }
            } catch {
                return;
            }

            const w = window as WindowWithGlobals;
            const $ = w.jQuery;
            if ($ && $.fn && typeof $.fn.tThrowable === "function") {
                $("[data-t-throwable-scene]").tThrowable();
            }
        })();

        return () => {
            cancelled = true;
            const w = window as WindowWithGlobals & {
                jQuery?: (el: Element) => {
                    data?: (key: string) => { destroy?: () => void } | undefined;
                };
            };
            const plugin = w.jQuery?.(sceneEl)?.data?.("plugin_tThrowable");
            plugin?.destroy?.();
        };
    }, []);

    return null;
}
