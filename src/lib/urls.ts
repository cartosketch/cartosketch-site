import labels from "../i18n/articles.json";
export const origin = "https://cartosketch.com";
export const og = {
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
export type Language = keyof typeof og;
export const languages = Object.keys(og) as Language[];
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

export function channelTitle(group: "blog" | "gallery", lang: Language) {
  const key = group === "blog" ? "common.nav.blog" : "common.nav.gallery";
  return "Cartosketch " + labels[lang][key];
}
