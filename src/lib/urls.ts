export const origin = "https://cartosketch.com";
export const og: Record<string, string> = {
  ar: "ar_AR",
  de: "de_DE",
  en: "en_US",
  es: "es_ES",
  fr: "fr_FR",
  it: "it_IT",
  ja: "ja_JP",
  ko: "ko_KR",
  pt: "pt_PT",
  zh: "zh_CN",
};
export const languages = Object.keys(og);
export const localize = (locale: string, path: string) =>
  locale === "en" ? path : "/" + locale + (path === "/" ? "" : path);
export const canonical = (lang: string, path: string) =>
  origin + localize(lang, path);
export function asset(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  if (
    !/^\/[\w./-]+$/.test(path) ||
    path.startsWith("//") ||
    path.includes("..")
  )
    throw Error("Invalid asset " + path);
  return path.startsWith("/examples/")
    ? "https://cdn.cartosketch.com" + path
    : path;
}
export const absolute = (path: string) => new URL(asset(path), origin).href;
export const structured = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c");
