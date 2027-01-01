import stories from "../i18n/WorldStories.json";
import common from "../i18n/Common.json";
import { localize, type Language } from "./urls";
import copy from "../i18n/World.json";

export const worldGuide = "/real-world-minecraft-generator";
export const createWorld = "/dash/worlds/new";

// Square side lengths in blocks, metres on Earth and kilometres on the Moon and Mars.
export const worldSizes = [
  { blocks: 256, earth: 512, moon: 51.2, mars: 128, credits: 1 },
  { blocks: 512, earth: 1024, moon: 102.4, mars: 256, credits: 2 },
  { blocks: 1024, earth: 2048, moon: 204.8, mars: 512, credits: 3 },
] as const;

export const worldGuides = [
  "/guides/turn-any-location-into-a-minecraft-world",
  "/guides/choose-the-right-area-for-your-minecraft-world",
  "/guides/minecraft-world-java-vs-bedrock",
];

export function worldContent(lang: string) {
  const t = copy[lang as keyof typeof copy];
  const cases = [
    {
      path: "/use-cases/minecraft-neighborhoods",
      title: t.neighborhood,
      tip: t.neighborhoodTip,
      city: "Prague",
      image: "prague",
    },
    {
      path: "/use-cases/minecraft-landmark-builds",
      title: t.landmark,
      tip: t.landmarkTip,
      city: "New York",
      image: "nyc",
    },
    {
      path: "/use-cases/minecraft-real-terrain",
      title: t.terrain,
      tip: t.terrainTip,
      city: "Lucerne",
      image: "lucerne",
    },
  ] as const;
  return { t, cases };
}

export function worldStory(lang: Language) {
  return lang === "en" || lang === "pt" || lang === "es"
    ? stories[lang]
    : undefined;
}

export function worldTrail(lang: Language, path: string) {
  const story = worldStory(lang);
  if (!story) return [];
  const { cases } = worldContent(lang);
  const example = cases.find((c) => c.path === path);
  if (path !== worldGuide && !example) return [];
  return [
    { name: common[lang].home, href: localize(lang, "/") },
    { name: story.generator, href: localize(lang, worldGuide) },
    ...(example ? [{ name: example.title, href: localize(lang, path) }] : []),
  ];
}
