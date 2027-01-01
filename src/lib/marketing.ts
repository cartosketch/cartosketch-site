import { CONSENT_EVENT, CONSENT_STORAGE_KEY, readConsent } from "./consent";
import { clearEntry, clearLegacyAttribution, entry } from "./attribution";

const pages = new Map([
  ["real-world-minecraft-generator", "world_product"],
  ["guides/turn-any-location-into-a-minecraft-world", "world_create"],
  ["guides/choose-the-right-area-for-your-minecraft-world", "world_area"],
  ["guides/minecraft-world-java-vs-bedrock", "world_import"],
  ["use-cases/minecraft-neighborhoods", "world_neighborhood"],
  ["use-cases/minecraft-landmark-builds", "world_landmark"],
  ["use-cases/minecraft-real-terrain", "world_terrain"],
  ["guides/how-to-read-a-3d-city-diorama", "diorama_read"],
  ["guides/create-a-3d-city-diorama", "diorama_create"],
  ["gallery/watercolor-map-art", "watercolor"],
  ["blog/lucerne-chapel-bridge-diorama-or-world", "diorama_world"],
  ["new-year-2027", "new_year"],
]);

export function setupMarketingMetrics() {
  clearLegacyAttribution();
  const parts = location.pathname.split("/").filter(Boolean);
  const locale = /^(ar|de|es|fr|it|ja|ko|pt|zh)$/.test(parts[0] || "")
    ? parts.shift()!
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
  const landing = pages.get(parts.join("/"));
  let current: ReturnType<typeof entry> | undefined;
  function track(event: string, subject?: string) {
    try {
      if (readConsent() !== "granted") return;
      if (current && Date.now() - current.at >= 1800000) current = undefined;
      current ??= entry(locale, landing || page);
      const { visit, context } = current;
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
          source: context.session_source,
          context,
          landing,
          locale,
          consent: true,
        }),
      }).catch(() => {});
    } catch {
      /* Telemetry must not block navigation. */
    }
  }
  function sync() {
    if (readConsent() !== "granted") {
      current = undefined;
      clearEntry();
    } else if (!current) {
      track("Marketing Page Viewed");
      if (page === "pricing") track("pricing_page_view");
    }
  }
  sync();
  window.addEventListener(CONSENT_EVENT, sync);
  window.addEventListener("storage", (e) => {
    if (!e.key || e.key === "cs-consent-epoch") {
      clearEntry();
      current = undefined;
      return;
    }
    if (e.key === CONSENT_STORAGE_KEY) sync();
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) {
      current = undefined;
      sync();
    }
  });
  return (subject: string) => track("marketing_cta_click", subject);
}
