"use client";

import { ThemeProvider, useTheme } from "next-themes";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { MotionProvider } from "@/components/animations/reveal";

function ThemedToaster() {
  const { resolvedTheme } = useTheme();
  return <Toaster position="top-center" richColors theme={resolvedTheme === "dark" ? "dark" : "light"} />;
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      // The theme script only needs to run from the server HTML; this silences React 19's client warning.
      scriptProps={typeof window === "undefined" ? undefined : { type: "application/json" }}
      attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <MotionProvider>{children}</MotionProvider>
      <ThemedToaster />
    </ThemeProvider>
  );
}
