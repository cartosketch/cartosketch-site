import copy from "../i18n/Videos.json";
import { escape } from "./escape";
import { localize, type Language } from "./urls";

type Film = {
  id: string;
  duration: string;
  poster?: string;
  chapters?: number[];
};
export const videos = {
  london: {
    id: "YZxatXWDf-A",
    duration: "3:21",
    poster: "/video/london.jpg",
    chapters: [25, 80, 130],
  },
  skyline: { id: "SPIPDqWHh9s", duration: "0:19" },
  tower: { id: "Odo-onwbTg0", duration: "0:25" },
  venice: { id: "riNbtZWImgY", duration: "0:25" },
  cycling: { id: "UD63FpLoCyA", duration: "0:25" },
  boat: { id: "dbh2RT3NzOE", duration: "0:16" },
  pencil: { id: "DMXL6SAYwUg", duration: "0:25" },
  comic: { id: "ZOrF9tqwzEk", duration: "0:25" },
  ink: { id: "u9TJb7IkSU4", duration: "0:25" },
  rotate: { id: "SYL2ouNE9e8", duration: "0:25" },
  walk: { id: "XPRKTWwP7oc", duration: "0:25" },
  cities: {
    id: "_DQ-P41qVBQ",
    duration: "3:21",
    poster: "/video/cities.jpg",
    chapters: [0, 60, 120],
  },
} satisfies Record<string, Film>;
export type VideoKey = keyof typeof videos;
const featured = [
  ["Diorama", "london", "/guides/create-a-3d-city-diorama"],
  ["World", "tower", "/use-cases/minecraft-neighborhoods"],
  ["Map", "venice", "/gallery/watercolor-map-art"],
  ["Route", "cycling", "/use-cases/cycling-posters"],
  ["Photo", "boat", "/guides/turn-a-travel-photo-into-art"],
] as const;
export function lessons(lang: Language) {
  return featured.map(([product, key, path]) => ({
    product,
    key,
    title: copy[lang][key],
    href: localize(lang, path) + "#video-" + key,
  }));
}

export function videoCard(name: string, locale: string, note?: string) {
  if (!Object.hasOwn(videos, name)) throw Error("Unknown video: " + name);
  const key = name as VideoKey;
  const video: Film = videos[key];
  const t = copy[locale as Language] || copy.en;
  const title = escape(t[key]);
  const cue = escape(note || t.notes[key as keyof typeof t.notes]);
  if (!cue) throw Error("Missing viewing note: " + key);
  const watch =
    "https://www.youtube.com/" +
    (video.poster ? "watch?v=" : "shorts/") +
    video.id;
  const external = 'target="_blank" rel="noopener noreferrer"';
  const play =
    '<svg aria-hidden="true" class="size-5 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4a1 1 0 0 1 1.5-.85l13 8a1 1 0 0 1 0 1.7l-13 8A1 1 0 0 1 6 20z"/></svg>';
  const poster = video.poster
    ? `<div class="relative aspect-video bg-muted">
 <a data-player href="${watch}" ${external} aria-label="${escape(t.play)} · YouTube · ${title}" class="group absolute inset-0 grid place-items-center">
 <img src="${video.poster}" loading="lazy" alt="" class="absolute inset-0 size-full object-cover" width="960" height="540"/>
 <span class="relative grid size-14 place-items-center rounded-full bg-black/80 text-white shadow-lg ring-1 ring-white/70 group-hover:bg-primary group-hover:text-primary-foreground">${play}</span>
 </a></div>`
    : "";
  const chapters =
    video.chapters
      ?.map((seconds, i) => {
        const time = new Date(seconds * 1000).toISOString().slice(14, 19);
        const label = key === "london" ? t.chapters[i] : t.places[i];
        return `<a href="${watch}&amp;t=${seconds}s" ${external} data-chapter="${seconds}" class="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-2 text-xs font-medium hover:bg-muted"><bdi dir="ltr" class="font-mono">${time}</bdi>${escape(label)}<span class="sr-only">${escape(t.external)}</span></a>`;
      })
      .join("") || "";
  return `<aside data-video="${key}" data-yt-id="${video.id}" data-yt-title="${title}" id="video-${key}" aria-label="${title}" class="my-5 scroll-mt-24 overflow-hidden rounded-xl border border-border bg-card text-start text-card-foreground">
 ${poster}
 <div class="space-y-2 p-4 sm:p-5">
 <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-muted-foreground"><bdi dir="ltr">${video.poster ? "YouTube" : "YouTube Shorts"} · ${video.duration}</bdi><span>${escape(t.captions)}</span></div>
 <div class="font-heading text-lg font-semibold leading-snug">${title}</div>
 <div class="text-sm leading-relaxed text-muted-foreground">${cue}</div>
 ${chapters ? `<div class="flex flex-wrap gap-2 pt-1">${chapters}</div>` : ""}
 <a href="${watch}" ${external} class="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline">${video.poster ? "" : play}${escape(t.watch)}<span aria-hidden="true">↗</span><span class="sr-only">${title} · ${escape(t.external)}</span></a>
 </div></aside>`;
}
