import { createContext, type RefObject, useContext } from "react";

export type MobileMenuCloneContextValue = {
  menuSourceRef: RefObject<HTMLUListElement | null>;
  offcanvasRootRef: RefObject<HTMLDivElement | null>;
};

export const MobileMenuCloneContext =
  createContext<MobileMenuCloneContextValue | null>(null);

export function useMobileMenuCloneRefs() {
  const ctx = useContext(MobileMenuCloneContext);
  if (!ctx) {
    throw new Error(
      "useMobileMenuCloneRefs must be used within MobileMenuCloneProvider",
    );
  }
  return ctx;
}
