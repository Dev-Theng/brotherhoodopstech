import type { ReactNode } from "react";

/** Re-mounts on each navigation to give a soft page transition. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
