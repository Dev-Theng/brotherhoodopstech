import Script from "next/script";

const cleanup = `(function () {
  var name = "bis_skin_checked";
  var strip = function (el) { el.removeAttribute(name); };
  new MutationObserver(function (changes) {
    changes.forEach(function (change) { strip(change.target); });
  }).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: [name] });
  document.querySelectorAll("[" + name + "]").forEach(strip);
})();`;

/**
 * Development only. Some browser extensions (e.g. Bitdefender) add attributes to every
 * <div> before React hydrates, which shows a false hydration error in the dev overlay.
 */
export function ExtensionCleanup() {
  if (process.env.NODE_ENV !== "development") return null;
  // Pages Router rule; the App Router allows this in the root layout.
  // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document
  return <Script id="extension-cleanup" strategy="beforeInteractive">{cleanup}</Script>;
}
