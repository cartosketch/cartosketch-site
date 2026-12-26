// Google Analytics (gtag.js) loader, shared by the React console and the
// marketing site's vanilla JS entrypoint. Loading is idempotent and must be
// gated on analytics consent by the caller — this module does not read consent
// itself so it can be reused outside the React tree.

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __csGaLoaded?: boolean;
    __CS_GA_ID?: string;
  }
}

export function loadGA(measurementId: string | null | undefined): void {
  if (typeof window === "undefined") return;
  if (!measurementId) return;
  if (window.__csGaLoaded) return;
  window.__csGaLoaded = true;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", measurementId);
}

function gaEventName(event: string): string {
  return event
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 40);
}

export function trackGA(
  event: string,
  properties?: Record<string, unknown>,
): void {
  if (typeof window === "undefined" || !window.gtag) return;
  const name = gaEventName(event);
  if (!name) return;
  window.gtag("event", name, properties || {});
}
