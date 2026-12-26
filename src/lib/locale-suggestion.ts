// Only suggest a real translation on the first visit. No automatic redirect,
// even when the browser language differs from an explicitly linked page.
export function suggestLocale() {
  try {
    const key = "cs-locale-visited";
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    return;
  }

  if (document.documentElement.lang !== "en") return;
  const toggle = document.querySelector(".locale-dropdown-btn");
  const links = toggle?.nextElementSibling?.querySelectorAll("a");
  if (!links) return;

  for (const language of navigator.languages) {
    const lang = language.toLowerCase().split(/[-_]/)[0];
    if (lang === "en") return;
    const alternate = Array.from(
      document.querySelectorAll<HTMLLinkElement>("link[hreflang]"),
    ).find((link) => link.hreflang === lang);
    if (!alternate) continue;
    const path = new URL(alternate.href).pathname;
    const translation = Array.from(links).find(
      (link) => link.pathname === path,
    );
    if (!translation) return;

    const hint = document.createElement("div");
    hint.className =
      "absolute end-0 top-full flex items-center whitespace-nowrap rounded-md border bg-card text-sm text-foreground shadow-lg";
    const link = document.createElement("a");
    link.className = "px-3 py-2 hover:underline";
    link.lang = lang;
    link.textContent = translation.textContent?.trim() || lang;
    link.href = path + location.search + location.hash;
    const close = document.createElement("button");
    close.type = "button";
    close.className = "px-3 py-2";
    close.setAttribute("aria-label", "Dismiss language suggestion");
    close.textContent = "×";
    close.addEventListener("click", () => hint.remove());
    toggle?.addEventListener("click", () => hint.remove(), { once: true });
    hint.append(link, close);
    toggle?.parentElement?.append(hint);
    return;
  }
}
