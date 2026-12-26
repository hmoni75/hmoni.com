import { useEffect } from "react";

const processedContainers = new WeakSet<HTMLElement>();

function createZoomMorphEffect(container: HTMLElement, img: HTMLImageElement) {
    if (processedContainers.has(container)) return;
    processedContainers.add(container);

    let overlayTimeout: number | null = null;

    const handleMouseEnter = () => {
        img.style.transform = "scale(1.05) rotate(1deg)";
        img.style.filter = "brightness(1.1) contrast(1.1) saturate(1.2)";
        img.style.borderRadius = "16px";

        const overlay = document.createElement("div");
        overlay.className = "zoom-overlay";
        overlay.style.position = "absolute";
        overlay.style.top = "0";
        overlay.style.left = "0";
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.background = "linear-gradient(45deg, rgba(255,255,255,0.1), rgba(0,0,0,0.1))";
        overlay.style.opacity = "0";
        overlay.style.transition = "opacity 0.6s";
        overlay.style.pointerEvents = "none";
        overlay.style.borderRadius = "inherit";

        container.appendChild(overlay);

        overlayTimeout = window.setTimeout(() => {
            overlay.style.opacity = "1";
        }, 100);
    };

    const handleMouseLeave = () => {
        if (overlayTimeout) {
            window.clearTimeout(overlayTimeout);
            overlayTimeout = null;
        }

        img.style.transform = "";
        img.style.filter = "";
        img.style.borderRadius = "";

        container.querySelectorAll(".zoom-overlay").forEach((overlay) => overlay.remove());
    };

    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
        if (overlayTimeout) {
            window.clearTimeout(overlayTimeout);
            overlayTimeout = null;
        }

        container.removeEventListener("mouseenter", handleMouseEnter);
        container.removeEventListener("mouseleave", handleMouseLeave);
        container.querySelectorAll(".zoom-overlay").forEach((overlay) => overlay.remove());
        processedContainers.delete(container);
    };
}

function addCustomCSS() {
    if (document.getElementById("creative-hover-effects-css")) return;

    const style = document.createElement("style");
    style.id = "creative-hover-effects-css";
    style.textContent = `
    .hover-effect-1 {
      position: relative;
      overflow: hidden;
      cursor: pointer;
    }

    .hover-effect-1 img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      filter: brightness(1) contrast(1);
    }
  `;

    document.head.appendChild(style);
}

export default function useImageHoverEffects(routeKey?: string) {
    useEffect(() => {
        if (typeof window === "undefined") return;

        const cleanupFunctions: Array<() => void> = [];
        let initialized = false;

        const initEffects = () => {
            if (initialized) return;
            initialized = true;

            addCustomCSS();

            document.querySelectorAll<HTMLElement>(".hover-effect-1").forEach((container) => {
                const img = container.querySelector<HTMLImageElement>("img");
                if (!img) return;
                const cleanup = createZoomMorphEffect(container, img);
                if (typeof cleanup === "function") {
                    cleanupFunctions.push(cleanup);
                }
            });
        };

        const handleLoad = () => {
            window.removeEventListener("load", handleLoad);
            initEffects();
        };

        if (document.readyState === "complete") {
            initEffects();
        } else {
            window.addEventListener("load", handleLoad, { once: true });
        }

        return () => {
            window.removeEventListener("load", handleLoad);
            cleanupFunctions.forEach((cleanup) => cleanup());
        };
    }, [routeKey]);
}
