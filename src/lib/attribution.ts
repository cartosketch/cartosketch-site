const FIRST_TOUCH_KEY = "cs_first_touch_attribution";
const LAST_TOUCH_KEY = "cs_last_touch_attribution";
const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

type UtmKey = (typeof UTM_KEYS)[number];

export type AttributionProperties = Partial<
  Record<UtmKey | `first_${UtmKey}`, string>
> & {
  landing_page?: string;
  first_landing_page?: string;
  referrer?: string;
  first_referrer?: string;
};

type StoredAttribution = Partial<Record<UtmKey, string>> & {
  landing_page: string;
  referrer?: string;
  captured_at: string;
};

function readStored(key: string): StoredAttribution | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as StoredAttribution) : null;
  } catch {
    return null;
  }
}

function writeStored(key: string, value: StoredAttribution): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* Storage is optional in private browsing. */
  }
}

function hasUtm(params: URLSearchParams): boolean {
  return UTM_KEYS.some((key) => params.has(key));
}

export function captureAttribution(): void {
  if (typeof window === "undefined") return;

  const url = new URL(window.location.href);
  const params = url.searchParams;
  if (!hasUtm(params)) return;

  const attribution: StoredAttribution = {
    landing_page: `${url.pathname}${url.search}`,
    referrer: document.referrer || undefined,
    captured_at: new Date().toISOString(),
  };

  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) attribution[key] = value;
  }

  if (!readStored(FIRST_TOUCH_KEY)) writeStored(FIRST_TOUCH_KEY, attribution);
  writeStored(LAST_TOUCH_KEY, attribution);
}

export function attributionProperties(): AttributionProperties {
  const first = readStored(FIRST_TOUCH_KEY);
  const last = readStored(LAST_TOUCH_KEY);
  const properties: AttributionProperties = {};

  if (last) {
    for (const key of UTM_KEYS) {
      if (last[key]) properties[key] = last[key];
    }
    properties.landing_page = last.landing_page;
    if (last.referrer) properties.referrer = last.referrer;
  }

  if (first) {
    for (const key of UTM_KEYS) {
      if (first[key]) properties[`first_${key}`] = first[key];
    }
    properties.first_landing_page = first.landing_page;
    if (first.referrer) properties.first_referrer = first.referrer;
  }

  return properties;
}
