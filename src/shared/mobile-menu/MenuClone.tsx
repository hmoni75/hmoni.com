import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useMobileMenuCloneRefs } from "@/shared/mobile-menu/MobileMenuCloneContext";

/**
 * Clone desktop menu (.at-mobile-menu-active > ul) into ALL offcanvas navs
 * and bind submenu toggle behavior and SPA navigation with auto-sidebar-close.
 */
export default function MenuClone() {
  const { menuSourceRef, offcanvasRootRef } = useMobileMenuCloneRefs();
  const navigate = useNavigate();

  useEffect(() => {
    const sourceUl = menuSourceRef.current;
    const root = offcanvasRootRef.current;
    if (!sourceUl || !root) return;

    const targetNavs = root.querySelectorAll(
      ".at-offcanvas .at-offcanvas-menu nav, .at-offcanvas-2-area .at-offcanvas-menu nav",
    );
    if (!targetNavs.length) return;

    const slideDown = (el: HTMLElement) => {
      el.style.display = "block";
      el.style.overflow = "hidden";
      el.style.transition = "height 0.3s linear";
      const h = el.scrollHeight;
      el.style.height = "0px";
      void el.offsetHeight;
      requestAnimationFrame(() => {
        el.style.height = `${h}px`;
        const onEnd = () => {
          el.style.transition = "none";
          el.style.height = "";
          el.style.overflow = "";
          el.removeEventListener("transitionend", onEnd);
        };
        el.addEventListener("transitionend", onEnd);
      });
    };

    const slideUp = (el: HTMLElement) => {
      el.style.overflow = "hidden";
      el.style.transition = "height 0.3s linear";
      const h = el.scrollHeight;
      el.style.height = `${h}px`;
      void el.offsetHeight;
      requestAnimationFrame(() => {
        el.style.height = "0px";
        const onEnd = () => {
          el.style.display = "none";
          el.style.transition = "none";
          el.style.height = "";
          el.style.overflow = "";
          el.removeEventListener("transitionend", onEnd);
        };
        el.addEventListener("transitionend", onEnd);
      });
    };

    const setupClone = (
      clone: HTMLElement,
      opts?: { flattenLinkSwap?: boolean },
    ) => {
      if (opts?.flattenLinkSwap) {
        clone.querySelectorAll<HTMLElement>(".at-link-swap").forEach((swap) => {
          const text =
            swap.querySelector<HTMLElement>(".text-1")?.textContent ??
            swap.textContent ??
            "";
          const replacement = document.createTextNode(text);
          swap.replaceWith(replacement);
        });
      }

      const submenus = clone.querySelectorAll(".at-submenu");
      submenus.forEach((sub) => {
        const parentLi = sub.parentElement;
        if (!parentLi) return;
        const existingBtn = parentLi.querySelector("button.at-menu-close");
        if (existingBtn) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "at-menu-close";
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Toggle submenu");
        btn.innerHTML =
          '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M6 1v10M1 6h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
        parentLi.appendChild(btn);
      });

      const toggleSubmenu = (li: Element) => {
        const sub = li.querySelector(".at-submenu") as HTMLElement | null;
        if (!sub) return;
        const isOpen = li.classList.contains("active");
        li.classList.toggle("active");
        const menuCloseBtn = li.querySelector("button.at-menu-close");
        if (menuCloseBtn)
          menuCloseBtn.setAttribute("aria-expanded", String(!isOpen));
        if (isOpen) slideUp(sub);
        else slideDown(sub);
      };

      clone.querySelectorAll(".at-submenu").forEach((sub) => {
        (sub as HTMLElement).style.display = "none";
      });

      const handleToggle = (e: Event) => {
        e.preventDefault();
        const target = e.target as HTMLElement;
        const btn = target.closest("button.at-menu-close");
        const link =
          target.closest(".has-dropdown > a") ||
          target.closest("li.has-dropdown ul li.menu-item-has-children > a");
        const li = (btn?.parentElement ||
          link?.closest("li.has-dropdown") ||
          link?.closest("li")) as Element | null;
        if (!li) return;
        const sub = li.querySelector(".at-submenu");
        if (!sub) return;
        toggleSubmenu(li);
      };

      const handleNavClick = (e: Event) => {
        const target = e.target as HTMLElement;
        const anchor = target.closest("a") as HTMLAnchorElement | null;
        if (!anchor) return;

        // Skip dropdown toggles or hash links
        if (
          anchor.closest(".has-dropdown > a") ||
          anchor.closest("li.has-dropdown ul li.menu-item-has-children > a")
        ) {
          return;
        }

        const href = anchor.getAttribute("href");
        if (
          href &&
          href !== "#" &&
          !href.startsWith("http") &&
          !href.startsWith("mailto:") &&
          !href.startsWith("tel:")
        ) {
          e.preventDefault();
          navigate(href);

          // Close sidebar overlays
          const overlay = document.querySelector(
            ".sidebar-overlay",
          ) as HTMLElement | null;
          if (overlay) {
            overlay.click();
          }
        }
      };

      const toggleTargets = clone.querySelectorAll(
        "button.at-menu-close, ul > li.has-dropdown > a, li.has-dropdown ul li.menu-item-has-children > a",
      );
      toggleTargets.forEach((el) => el.addEventListener("click", handleToggle));

      const linkTargets = clone.querySelectorAll("a");
      linkTargets.forEach((el) => el.addEventListener("click", handleNavClick));

      return () => {
        toggleTargets.forEach((el) =>
          el.removeEventListener("click", handleToggle),
        );
        linkTargets.forEach((el) =>
          el.removeEventListener("click", handleNavClick),
        );
      };
    };

    const cleanups: Array<() => void> = [];

    targetNavs.forEach((targetNav) => {
      const clone = sourceUl.cloneNode(true) as HTMLElement;
      targetNav.innerHTML = "";
      targetNav.appendChild(clone);
      const insideOffcanvas2 = !!(targetNav as HTMLElement).closest(
        ".at-offcanvas-2-area",
      );
      const cleanup = setupClone(clone, { flattenLinkSwap: insideOffcanvas2 });
      if (cleanup) cleanups.push(cleanup);
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  return null;
}
