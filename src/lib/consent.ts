export const CONSENT_STORAGE_KEY = "cs-analytics-consent";
export const CONSENT_EVENT = "cs-analytics-consent-change";

export type ConsentValue = "granted" | "denied";

// Safari and other privacy-restricted contexts can expose localStorage while
// throwing SecurityError for every operation. Keep the current document's
// choice in memory so consent controls still work without persistent storage.
let volatileConsent: ConsentValue | null = null;

export function readConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return volatileConsent;
  }
}

export function writeConsent(value: ConsentValue): void {
  if (typeof window === "undefined") return;
  volatileConsent = value;
  try {
    if (value === "denied")
      window.localStorage.setItem("cs-consent-epoch", String(Date.now()));
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    /* Storage is optional in private browsing. */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}

export function clearConsent(): void {
  if (typeof window === "undefined") return;
  volatileConsent = null;
  try {
    window.localStorage.setItem("cs-consent-epoch", String(Date.now()));
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
  } catch {
    /* Storage is optional in private browsing. */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: null }));
}
