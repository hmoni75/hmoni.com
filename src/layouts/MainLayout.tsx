import { Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Header1 from "@/shared/header/Header1";
import Footer7 from "@/shared/footer/Footer7";
import SideBar from "@/shared/sidebar/SideBar";
import { MobileMenuCloneProvider } from "@/shared/mobile-menu/MobileMenuCloneContext";
import GlobalEffects from "@/shared/effects/GlobalEffects";
import ThemeRouteSync from "@/shared/effects/ThemeRouteSync";
import BackToTop from "@/shared/elements/BackToTop";
import SmoothScrollEffect from "@/shared/effects/SmoothScrollEffect";

export default function MainLayout() {
  const [hamburgerMenuOpen, setHamburgerMenuOpen] = useState(false);

  // Reset scroll on SPA route change. MainLayout is not remounted between sibling
  // routes, so without this the new page inherits the previous page's scroll offset
  // and you land mid-page (or at the very bottom, footer already on screen).
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, search]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setHamburgerMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <MobileMenuCloneProvider>
      <div className="px-blur-bottom" />
      <SmoothScrollEffect />
      <GlobalEffects />
      <ThemeRouteSync />
      <Header1 onOpenHamburgerMenu={() => setHamburgerMenuOpen(true)} />
      <SideBar
        hamburgerOpen={hamburgerMenuOpen}
        onClose={() => setHamburgerMenuOpen(false)}
      />

      <div id="smooth-wrapper">
        <div id="smooth-content" className="z-index-3">
          <main className="bg-neutral-0">
            <Outlet />
          </main>
          <Footer7 />
        </div>
      </div>

      <BackToTop />
    </MobileMenuCloneProvider>
  );
}
