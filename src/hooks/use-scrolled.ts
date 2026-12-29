import { useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
};

/** True once the page is scrolled past `offset` pixels. Server renders false. */
export const useScrolled = (offset = 8) =>
  useSyncExternalStore(subscribe, () => window.scrollY > offset, () => false);
