import { CONSENT_EVENT, CONSENT_STORAGE_KEY, readConsent } from "./consent";

// Same tab across Site → Login. No persistent identity, full URL or provider token.
const key = "cs-visit";
const worldPages = new Map([
  ["real-world-minecraft-generator", "world_product"],
  ["guides/turn-any-location-into-a-minecraft-world", "world_create"],
  ["guides/choose-the-right-area-for-your-minecraft-world", "world_area"],
  ["guides/minecraft-world-java-vs-bedrock", "world_import"],
  ["use-cases/minecraft-neighborhoods", "world_neighborhood"],
  ["use-cases/minecraft-landmark-builds", "world_landmark"],
  ["use-cases/minecraft-real-terrain", "world_terrain"],
]);

function source() {
  if (!document.referrer) return "direct";
  try {
    const url = new URL(document.referrer);
    if (url.origin === location.origin) return "internal";
    const domain = url.hostname.replace(/^www\./, "");
    if (
      ["google.com", "google.com.hk", "bing.com", "chatgpt.com"].includes(
        domain,
      )
    )
      return domain;
  } catch {
    /* opaque referrer */
  }
  return "other";
}

export function setupMarketingMetrics() {
  const parts = location.pathname.split("/").filter(Boolean);
  const locale = /^(ar|de|es|fr|it|ja|ko|pt|zh)$/.test(parts[0] || "")
    ? parts.shift()
    : "en";
  const section = parts[0] || "home";
  const page = [
    "home",
    "pricing",
    "blog",
    "guides",
    "gallery",
    "use-cases",
  ].includes(section)
    ? section
    : "other";
  let viewed = false;
  function track(event: string, subject?: string) {
    try {
      if (readConsent() !== "granted") return;
      const visit = sessionStorage.getItem(key) || crypto.randomUUID();
      sessionStorage.setItem(key, visit);
      void fetch("/api/v1/analytics/site", {
        method: "POST",
        keepalive: true,
        credentials: "omit",
        referrerPolicy: "no-referrer",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event,
          subject,
          visit,
          id: crypto.randomUUID(),
          page,
          source: source(),
          landing: worldPages.get(parts.join("/")),
          locale,
          consent: true,
        }),
      }).catch(() => {});
    } catch {
      /* Storage and telemetry must never block navigation. */
    }
  }
  function sync() {
    if (readConsent() !== "granted") {
      viewed = false;
      try {
        sessionStorage.removeItem(key);
      } catch {
        /* Optional storage. */
      }
    } else if (!viewed) {
      viewed = true;
      track("Marketing Page Viewed");
      if (page === "pricing") track("pricing_page_view");
    }
  }
  sync();
  window.addEventListener(CONSENT_EVENT, sync);
  window.addEventListener("storage", (event) => {
    if (!event.key || event.key === CONSENT_STORAGE_KEY) sync();
  });
  return (subject: string) => track("marketing_cta_click", subject);
}
