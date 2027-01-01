// Store only a consented, tab-scoped entry. Never store referrers or URLs.
const domains: Record<string, string> = {
  "google.com": "google.com",
  "google.com.hk": "google.com.hk",
  "bing.com": "bing.com",
  "chatgpt.com": "chatgpt.com",
  "brave.com": "brave.com",
  "search.brave.com": "brave.com",
  "youtube.com": "youtube",
  "m.youtube.com": "youtube",
  "youtu.be": "youtube",
  "instagram.com": "instagram",
  "l.instagram.com": "instagram",
  "pinterest.com": "pinterest",
  "pin.it": "pinterest",
  "github.com": "github",
  "reddit.com": "reddit",
  "old.reddit.com": "reddit",
  "x.com": "x",
  "twitter.com": "x",
  "t.co": "x",
};
const tagged = new Map(
  Object.entries({
    ...domains,
    google: "google.com",
    bing: "bing.com",
    chatgpt: "chatgpt.com",
    youtube: "youtube",
    instagram: "instagram",
    pinterest: "pinterest",
    github: "github",
    reddit: "reddit",
    x: "x",
    twitter: "x",
  }),
);
function referral() {
  if (!document.referrer) return "direct";
  try {
    const url = new URL(document.referrer);
    if (url.origin === location.origin) return "internal";
    const host = url.hostname.replace(/^www\./, "");
    if (Object.hasOwn(domains, host)) return domains[host];
  } catch {
    /* no usable referrer */
  }
  return "other";
}

export function clearEntry() {
  try {
    sessionStorage.removeItem("cs-visit");
    sessionStorage.removeItem("cs-entry");
  } catch {
    /* optional storage */
  }
}
export function clearLegacyAttribution() {
  try {
    localStorage.removeItem("cs_first_touch_attribution");
    localStorage.removeItem("cs_last_touch_attribution");
  } catch {
    /* optional storage */
  }
}
export function entry(locale: string, landing: string) {
  const q = new URLSearchParams(location.search);
  const ref = referral();
  const source = tagged.get(q.get("utm_source")?.toLowerCase() || "");
  const placement = q.get("cs_placement") || "";
  const medium = q.get("utm_medium") || "";
  const campaign = q.get("utm_campaign");
  const content = q.get("utm_content") || "";
  const rssPin =
    source === "pinterest" &&
    placement === "pin" &&
    (content === "rss_blog" || content === "rss_gallery");
  const valid =
    source &&
    campaign === "cs_2027q1" &&
    medium === "organic_social" &&
    ["youtube", "instagram", "pinterest", "github", "reddit", "x"].includes(
      source,
    ) &&
    (placement === "profile" ||
      rssPin ||
      (["video", "story", "pin"].includes(placement) &&
        /^c(0[1-9]|10)$/.test(content)));
  const context = {
    session_source: source || ref,
    entry_locale: locale,
    entry_landing: landing,
    ...(valid
      ? {
          utm_campaign: campaign,
          utm_medium: medium,
          placement,
          ...(placement !== "profile" ? { utm_content: content } : {}),
        }
      : {}),
  };
  const now = Date.now();
  const epoch = localStorage.getItem("cs-consent-epoch");
  let previous;
  try {
    previous = JSON.parse(sessionStorage.getItem("cs-entry") || "null");
  } catch {
    clearEntry();
  }
  const active =
    previous &&
    previous.epoch === epoch &&
    previous.visit === sessionStorage.getItem("cs-visit") &&
    previous.at <= now &&
    now - previous.at < 1800000;
  // Internal navigation and reloads keep the original external entry.
  const reuse = active && !source && (ref === "internal" || ref === "direct");
  const result = {
    visit: reuse ? previous.visit : crypto.randomUUID(),
    context: reuse ? previous.context : context,
    at: now,
    epoch,
  };
  sessionStorage.setItem("cs-visit", result.visit);
  sessionStorage.setItem("cs-entry", JSON.stringify(result));
  return result as { visit: string; context: typeof context; at: number };
}
