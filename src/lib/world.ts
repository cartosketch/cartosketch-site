import copy from "../i18n/World.json";

export const worldGuide = "/real-world-minecraft-generator";
export const createWorld = "/dash/worlds/new";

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
  ];
  return { t, cases };
}
