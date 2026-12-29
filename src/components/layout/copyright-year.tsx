"use client";

/** Rendered on the client so a statically built page never shows last year. */
export function CopyrightYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
