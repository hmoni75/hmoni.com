import { type ReactNode, useRef } from "react";
import {
  MobileMenuCloneContext,
  type MobileMenuCloneContextValue,
  useMobileMenuCloneRefs,
} from "@/shared/mobile-menu/useMobileMenuCloneRefs";

export function MobileMenuCloneProvider({ children }: { children: ReactNode }) {
  const menuSourceRef = useRef<HTMLUListElement>(null);
  const offcanvasRootRef = useRef<HTMLDivElement>(null);
  const value: MobileMenuCloneContextValue = { menuSourceRef, offcanvasRootRef };
  return (
    <MobileMenuCloneContext.Provider value={value}>
      {children}
    </MobileMenuCloneContext.Provider>
  );
}

/** Root desktop menu list; ref is used by MenuClone instead of document.querySelector. */
export function MainMenuRootList({ children }: { children: ReactNode }) {
  const { menuSourceRef } = useMobileMenuCloneRefs();
  return <ul ref={menuSourceRef}>{children}</ul>;
}

/** Scopes offcanvas menu queries to this subtree for MenuClone. */
export function OffcanvasMenuMount({ children }: { children: ReactNode }) {
  const { offcanvasRootRef } = useMobileMenuCloneRefs();
  return (
    <div ref={offcanvasRootRef} style={{ display: "contents" }}>
      {children}
    </div>
  );
}

