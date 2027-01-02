import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { load } from "cheerio";
import { lessons, videos, type VideoKey } from "../src/lib/videos";
import { article } from "../src/lib/markdown";
import { languages, localize, origin } from "../src/lib/urls";
import homeCopy from "../src/i18n/Home.json";
import baseline from "./baseline.json";
import history from "../src/data/pinterest-history.json";
import { renderFeed } from "../src/lib/rss";
import {
  worldContent,
  worldGuide,
  worldGuides,
  worldStory,
} from "../src/lib/world";
import routes from "../pages/generated.json";

const read = (file: string) => readFileSync("dist/" + file, "utf8");
for (const path of baseline.paths)
  assert(Object.hasOwn(routes.files, path), "Lost route " + path);
const sitemap = new Set(
  [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]),
);
for (const url of baseline.sitemap)
  assert(sitemap.has(url), "Lost sitemap entry " + url);
for (const url of sitemap) {
  const path = new URL(url).pathname;
  assert.equal(new URL(url).origin, origin);
  assert(routes.files[path]?.file.endsWith(".html"), url);
  assert(!routes.files[path].headers["x-robots-tag"], url);
}
const worldArticles = [
  ...worldGuides,
  "/blog/cartosketch-vs-buildtheearth",
  "/blog/cartosketch-vs-worldpainter",
  "/blog/cartosketch-vs-mapsmith",
];
const importGuide = "/guides/minecraft-world-java-vs-bedrock";
const chatGuide = "/guides/create-with-ai-chat";
for (const path of [...worldArticles, chatGuide]) {
  assert(read("llms.txt").includes(origin + path + ")"), path);
}
for (const lang of languages) {
  const { t, cases } = worldContent(lang);
  const searchRoutes = [
    worldGuide,
    ...worldGuides,
    ...cases.map((c) => c.path),
  ];
  assert.equal(new Set(searchRoutes).size, 7);
  const links = new Set<string>();
  for (const path of ["/", "/guides", "/use-cases"]) {
    const $ = load(read(routes.files[localize(lang, path)].file));
    $("a[href]").each((_, a) => {
      links.add($(a).attr("href")!);
    });
  }
  for (const path of [
    "/",
    "/gallery",
    "/guides",
    worldGuide,
    ...cases.map((c) => c.path),
    ...worldArticles,
    "/gallery/minecraft-style-map-art",
    chatGuide,
    "/changelog",
  ]) {
    const key = localize(lang, path);
    const $ = load(read(routes.files[key].file));
    if (searchRoutes.includes(path)) {
      assert(links.has(key), "Missing localized entry " + key);
      assert(sitemap.has(origin + key), key);
      assert.equal($("link[rel=canonical]").attr("href"), origin + key, key);
      for (const locale of languages)
        assert.equal(
          $('link[hreflang="' + locale + '"]').attr("href"),
          origin + localize(locale, path),
          key,
        );
      $('meta[name="robots" i],meta[name="googlebot" i]').each((_, tag) => {
        assert.doesNotMatch(
          $(tag).attr("content") || "",
          /\b(noindex|none)\b/i,
          key,
        );
      });
    }
    const story = worldStory(lang);
    if (story && (searchRoutes.includes(path) || path === "/")) {
      const schemas = $('script[type="application/ld+json"]')
        .toArray()
        .map((el) => JSON.parse($(el).html()!));
      assert(
        read("sitemap.xml").includes(
          "<loc>" + origin + key + "</loc><lastmod>",
        ),
        key,
      );
      if (path === "/") {
        const faq = schemas.find((item) => item["@type"] === "FAQPage");
        assert(
          faq.mainEntity.some(
            (q: { name: string; acceptedAnswer: { text: string } }) =>
              q.name === story.expand && q.acceptedAnswer.text === story.answer,
          ),
          key,
        );
        assert($("#faq").text().includes(story.answer), key);
        assert(
          $('[data-home-hero] a[href="' + localize(lang, worldGuides[0]) + '"]')
            .length,
          key,
        );
      } else if (worldGuides.includes(path)) {
        assert(
          $("article [data-world-area-pricing]").prevAll().find("h2").length,
          key,
        );
        assert(!$("article header").text().includes("Mapbox"), key);
        if (path !== importGuide)
          assert($("article").text().includes("Expand"), key);
      } else {
        const crumbs = schemas.find(
          (item) => item["@type"] === "BreadcrumbList",
        ).itemListElement;
        assert.equal(crumbs.at(-1).item, origin + key, key);
        assert.deepEqual(
          $("main nav li")
            .toArray()
            .map((el) => $(el).children("a,span[aria-current]").text()),
          crumbs.map((c: { name: string }) => c.name),
          key,
        );
        if (path === worldGuide)
          assert($("main").text().includes(story.answer), key);
        else {
          const study = story[cases.find((c) => c.path === path)!.image];
          assert.equal($("[data-world-walk] .pin").length, 3, key);
          study.points.forEach(([, text], i) =>
            assert(
              $("#stop-" + (i + 1))
                .text()
                .includes(text),
              key,
            ),
          );
        }
      }
    }
    const price = $("main [data-world-pricing]");
    assert.equal(price.length, 1, key);
    const formats = price.find("[data-world-formats]");
    for (const name of [
      "Java Edition 1.20.4",
      "Luanti / Mineclonia",
      "Bedrock · .mcworld",
    ])
      assert(formats.text().includes(name), key);
    const badge = formats.find("[data-experimental]");
    assert.equal(badge.length, 1, key);
    assert.equal(badge.text(), t.experimental, key);
    assert.equal(badge.prev().text(), "Bedrock · .mcworld", key);
    assert.equal(
      price.find('a[href="/dash/worlds/new"]').text(),
      t.create,
      key,
    );
    const sizes = price
      .find("tbody tr")
      .toArray()
      .map((row) =>
        $(row)
          .find("th, td")
          .toArray()
          .map((cell) => Number($(cell).text().trim().replace(/[٫,]/, "."))),
      );
    assert.deepEqual(
      sizes,
      [
        [256, 512, 51.2, 128, 1],
        [512, 1024, 102.4, 256, 2],
        [1024, 2048, 204.8, 512, 3],
      ],
      key,
    );
    for (const label of [t.earth, t.moon, t.mars, t.credits])
      assert(price.find("thead").text().includes(label), key);
    if (path === worldGuide) {
      assert.equal($("main h1").text().trim(), t.title, key);
      assert.equal($('meta[name="description"]').attr("content"), t.intro, key);
      for (const [body, lat, lng, size, name, price] of [
        ["moon", "9.62", "-20.08", "204800", t.copernicus, t.threeCredits],
        ["moon", "9.62", "-20.08", "51200", t.copernicus, t.oneCredit],
        ["mars", "18.65", "-133.8", "512000", t.olympus, t.threeCredits],
        ["mars", "18.65", "-133.8", "128000", t.olympus, t.oneCredit],
      ] as const) {
        const sample = $(
          'main a[href^="/dash/worlds/new?celestialBody=' +
            body +
            '&"][href*="&size=' +
            size +
            '&"]',
        );
        assert.equal(sample.length, 1, key);
        assert(sample.text().includes(price), key);
        const params = new URL(sample.attr("href")!, origin).searchParams;
        assert.deepEqual(
          Object.fromEntries(params),
          { celestialBody: body, lat, lng, size, title: name },
          key,
        );
        assert(
          sample.closest("figure").find("img").attr("alt")?.includes(name),
          key,
        );
      }
    }
    assert(price.text().includes(t.billing), key);
    if (worldArticles.includes(path)) {
      assert(sitemap.has(origin + key), key);
      assert.equal($("article details").length, 0, key);
      assert.equal($("link[hreflang]").length, languages.length + 1, key);
      const cover = $("article figure img").attr("src") || "";
      assert.match(
        cover,
        /^\/content-examples\/2026-12\/world\/\w+\.webp$/,
        key,
      );
      assert.equal(
        $('meta[property="og:image"]').attr("content"),
        origin + cover,
        key,
      );
      assert($("article").text().includes("Java Edition 1.20.4"), key);
      assert.equal($("article [data-world-formats]").length, 1, key);
    }
    if (path === importGuide) {
      const instructions = $("#bedrock-luanti").nextAll().text();
      for (const name of [".mcworld", "Mineclonia", "world.mt", "map.sqlite"])
        assert(instructions.includes(name), key);
      assert($("article").text().includes("level.dat"), key);
    }
    if (path === chatGuide) {
      const link = $('article a[href$="#bedrock-luanti"]').attr("href");
      assert(link && routes.files[link.split("#")[0]], key);
    }
    if (path === "/guides" || path === worldGuide) {
      for (const guide of worldGuides)
        assert(
          $('main a[href="' + localize(lang, guide) + '"]')
            .text()
            .trim(),
          key,
        );
    }
    if (path === worldGuide || cases.some((c) => c.path === path)) {
      assert(sitemap.has(origin + key), key);
      assert.equal($("main h1").length, 1, key);
      assert($("main").text().includes("1.20.4"), key);
      assert.equal($("link[hreflang]").length, languages.length + 1, key);
      assert.equal($("main a[href='/dash/dioramas/new']").length, 0, key);
    }
  }
}
// Diorama examples must open at the size advertised on each card.
const studioImages = "/content-examples/2026-12/studio/";
for (const lang of languages) {
  const page = (path: string) =>
    load(read(routes.files[localize(lang, path)].file));
  const choices = page("/use-cases");
  const guide = page("/guides/choose-your-first-project");
  for (const kind of ["dioramas", "worlds", "maps", "routes", "photos"]) {
    const selector = 'a[href^="/dash/' + kind + '/new"]';
    assert(choices("main " + selector).length, lang + kind);
    assert(guide("table " + selector).length, lang + kind);
  }
  assert.equal(guide('figure img[src*="lucerne"]').length, 2, lang);
  for (const sport of ["cycling", "marathon"]) {
    const poster = page("/use-cases/" + sport + "-posters");
    assert.equal(poster("#paris").length, 1, lang + sport);
    if (sport === "marathon") {
      const florence = poster(
        'img[src$="/da-vinci-florence-marathon.jpg"]',
      ).closest("[data-image-comparison]");
      assert.equal(florence.length, 1, lang);
      assert.equal(
        florence.find("img").first().attr("src"),
        "https://cdn.cartosketch.com/examples/route/marathon/input/da-vinci-florence-marathon.png",
        lang,
      );
    }
    for (const path of ["/dash/routes/new", "/dash/chats"]) {
      assert(poster('main a[href="' + path + '"]').length, lang + sport + path);
    }
  }
  const changes = page("/changelog");
  assert.equal(
    changes('time[datetime="2026-12-28"]')
      .closest("li")
      .find("[data-world-pricing]").length,
    1,
    lang,
  );
  const prices = page("/pricing");
  const home = page("/");
  const hero = home("[data-home-hero]");
  assert(
    hero.find("h1").text().includes(homeCopy.miniatureHeadline[lang]),
    lang,
  );
  assert(hero.find("h1").text().includes(homeCopy.worldHeadline[lang]), lang);
  const { t } = worldContent(lang);
  assert.equal(hero.find("[data-experimental]").text(), t.experimental, lang);
  assert.equal(choices("[data-experimental]").text(), t.experimental, lang);
  assert.match(home("title").text(), /Minecraft/, lang);
  assert.match(home("title").text(), /Luanti/, lang);
  assert.match(
    page("/about")('meta[name="description"]').attr("content")!,
    /Luanti/,
    lang,
  );
  for (const path of [
    worldGuide,
    worldGuides[0],
    chatGuide,
    "/gallery/minecraft-style-map-art",
  ]) {
    const doc = page(path);
    const prose = doc("main").clone();
    prose.find("[data-world-pricing], [data-world-area-pricing]").remove();
    assert.match(prose.text(), /Luanti/, path + lang);
    if (path !== "/gallery/minecraft-style-map-art")
      assert.match(prose.text(), /Bedrock|基岩版/, path + lang);
  }
  for (const path of worldArticles.filter((key) => key.startsWith("/blog/"))) {
    const link = page(path)(
      'article a[href$="/guides/minecraft-world-java-vs-bedrock"]',
    );
    assert.match(link.text(), /Luanti/, path + lang);
  }
  const holiday = localize(lang, "/new-year-2027");
  assert.equal(home("#new-year-invite").attr("href"), holiday);
  const postcard = page("/new-year-2027");
  assert(sitemap.has(origin + holiday), holiday);
  assert.equal(postcard("link[hreflang]").length, languages.length + 1);
  assert.equal(postcard('main a[href="/dash/dioramas/new"]').length, 1);
  assert.equal(
    postcard("main .example a").attr("href"),
    localize(lang, "/guides/create-a-3d-city-diorama"),
  );
  assert.equal(
    postcard('meta[property="og:image"]').attr("content"),
    origin + "/og/new-year-2027.jpg",
  );
  assert(routes.files["/og/new-year-2027.jpg"]);
  const stamps = postcard("#city-picker button");
  assert.equal(stamps.length, 5, holiday);
  assert.equal(
    stamps.filter('[aria-pressed="true"]').attr("data-src"),
    postcard("#miniature").attr("src"),
  );
  for (const stamp of stamps) {
    assert(routes.files[postcard(stamp).attr("data-src")!], holiday);
    for (const attr of ["data-story", "data-alt", "aria-label"])
      assert(postcard(stamp).attr(attr), holiday);
  }
  const footer = home("#site-footer");
  assert.equal(footer.find("nav").length, 3, lang);
  assert.equal(footer.find('a[target="_blank"][aria-label]').length, 4, lang);
  const destinations = footer
    .find("a")
    .toArray()
    .map((a) => home(a).attr("href"));
  assert.equal(new Set(destinations).size, destinations.length, lang);
  for (const section of [hero, footer]) {
    assert.deepEqual(
      section
        .find('a[href^="/dash/"]')
        .toArray()
        .map((a) => home(a).attr("href")),
      [
        "/dash/dioramas/new",
        "/dash/worlds/new",
        "/dash/maps/new",
        "/dash/routes/new",
        "/dash/photos/new",
        "/dash/chats",
      ],
      lang,
    );
  }
  for (const path of [
    "/guides/create-a-3d-city-diorama",
    worldGuide + "#planet-samples",
  ]) {
    assert.equal(
      hero.find('a[href="' + localize(lang, path) + '"]').length,
      1,
      lang,
    );
  }
  assert.equal(hero.find("img").length, 2, lang);
  assert.equal(
    home('#gallery a[href^="/dash/photos/new?style="]').length,
    5,
    lang,
  );
  const amounts = ["1", "5", "30", "100"];
  for (const [$, section] of [
    [prices, "main"],
    [home, "#pricing"],
  ] as const) {
    const plans = $(section);
    assert(!plans.text().includes(homeCopy.textArtStyles[lang]), lang);
    assert.doesNotMatch(
      plans.text(),
      /Diorama|World|256 × 256|512 × 512/i,
      lang,
    );
    assert.deepEqual(
      plans
        .find("[data-plan-credits]")
        .map((_, el) => {
          const credit = $(el).text();
          return credit.includes("واحد") ? "1" : credit.match(/\d+/)?.[0];
        })
        .get(),
      amounts,
      lang,
    );
  }
  assert.deepEqual(
    prices("#compare-plans [data-plan-allowances] td")
      .map((_, el) => prices(el).text().match(/\d+/)?.[0])
      .get(),
    amounts,
    lang,
  );
  const compare = localize(lang, "/pricing#compare-plans");
  assert(home(`#pricing a[href="${compare}"]`).length, lang);
  assert(page(worldGuide)(`main a[href="${compare}"]`).length, lang);
  for (const path of ["/", "/gallery", "/guides"]) {
    const $ = page(path);
    const examples = $("[data-city-views]");
    assert.equal(examples.length, 3, lang + path);
    for (const card of examples) {
      const link = $(card).find('a[href^="/dash/dioramas/new"]').attr("href");
      assert(link, lang + path);
      const url = new URL(link, origin);
      const small = url.searchParams.get("lat") === "51.5129";
      assert.equal(url.searchParams.get("size"), small ? "256" : "512", link);
      assert.match(
        $(card).text(),
        small ? /256 × 256.*2.*5/ : /512 × 512.*3.*8/,
        lang + path,
      );
      for (const key of ["lat", "lng"])
        assert(
          url.searchParams.has(key) &&
            Number.isFinite(Number(url.searchParams.get(key))),
          link,
        );
    }
  }
  assert.match(
    home('meta[name="description"]').attr("content") || "",
    /26/,
    lang,
  );
  for (const [path, image] of [
    ["/guides/create-a-3d-city-diorama", "quote-256"],
    ["/guides/choose-a-diorama-area", "quote-256"],
    ["/guides/create-with-ai-chat", "map"],
    ["/guides/edit-map-art-with-ai-chat", "edit"],
    ["/guides/turn-your-marathon-gpx-into-wall-art", "route"],
    ["/guides/turn-a-travel-photo-into-art", "wide"],
    ["/use-cases/travel-photo-illustration", "square"],
  ]) {
    const $ = page(path);
    assert(
      $('main img[src="' + studioImages + image + '.png"]').length,
      lang + path,
    );
    const text = $("main").text();
    if (image === "quote-256") {
      for (const label of [
        "Get quote",
        "Change view",
        "Confirm 2 credits",
        "Confirm 8 credits",
        "Astra",
        "Download ZIP",
      ])
        assert(text.includes(label), lang + path + label);
      assert(
        $('main img[src="' + studioImages + 'quote-512.png"]').length,
        lang + path,
      );
    }
    if (image === "edit")
      assert(
        text.includes("Edit selected version") && text.includes("Make current"),
        lang + path,
      );
    if (image === "route")
      assert(/25[ ]?(MB|Mo|ميغابايت)/.test(text), lang + path);
    if (image === "wide")
      assert(
        /20 (megapixels|MP)|2000 万像素/.test(text) &&
          text.includes("Compare original"),
        lang + path,
      );
  }
}
const missing = new Set();
let pages = 0;
const ids = Object.values(videos).map((v) => v.id);
assert.equal(new Set(ids).size, ids.length);
for (const id of ids) assert.match(id, /^[\w-]{11}$/);
assert.throws(
  () => article(':::youtube key="unknown"\n:::', "en"),
  /Unknown video/,
);
const videoPages = new Set<string>();
for (const [key, entry] of Object.entries(routes.files)) {
  if (!entry.file.endsWith(".html")) continue;
  const html = read(entry.file);
  assert.doesNotMatch(
    html,
    /world-eiffel-plan\.jpg|\/examples\/world\/|New Worlds and edits are closed/i,
    key,
  );
  if (html.includes("data-world-area-pricing"))
    assert.doesNotMatch(html, /km²|平方公里|平方千米|㎢|0[,.]01[–-]1/i, key);
  assert(
    !/csrf-token|translation missing|localhost:|<%[=#]|\{year\}|\/@vite\/client|x-(?:[a-z0-9]+-)*origin-key/i.test(
      html,
    ),
    key,
  );
  assert.doesNotMatch(
    html,
    /map-watercolor-plan\.jpg|chat-edit-applied\.jpg|diorama\/(?:choose|checked|download)\.png|diorama\/squares\.svg|2026-12\/photo-(?:wide|frame)\.png|dioramas\/new\?sample=|six illustration styles|route stats card|edit proposal|AI inpainting|Edit all settings|Confirm and generate/i,
    key,
  );
  const $ = load(html);
  const locale = $("html").attr("lang");
  assert(languages.includes(locale!), key);
  assert.equal($('iframe[src*="youtube"], [src*="ytimg.com"]').length, 0, key);
  const used = new Set<string>();
  for (const card of $("[data-video]")) {
    const name = $(card).attr("data-video") as VideoKey;
    const film = videos[name];
    assert(film && !used.has(name), key);
    used.add(name);
    assert.equal($(card).attr("data-yt-id"), film.id, key);
    assert.equal($(card).attr("id"), "video-" + name, key);
    const long = "poster" in film;
    const direct = $(card).find("a:not([data-chapter],[data-player])");
    assert.equal(direct.length, 1, key);
    assert.equal(
      direct.attr("href"),
      "https://www.youtube.com/" + (long ? "watch?v=" : "shorts/") + film.id,
      key,
    );
    assert.equal(direct.attr("target"), "_blank", key);
    if (long) {
      assert.equal(
        $(card).find("[data-player] img").attr("src"),
        film.poster,
        key,
      );
      assert.deepEqual(
        $(card)
          .find("[data-chapter]")
          .toArray()
          .map((a) => $(a).attr("href")),
        film.chapters.map((s) => direct.attr("href") + "&t=" + s + "s"),
        key,
      );
    }
    videoPages.add(key + "#video-" + name);
  }
  assert.equal($("html").attr("dir"), locale === "ar" ? "rtl" : "ltr", key);
  assert(
    $("title").text() &&
      $("h1").length &&
      $("meta[name=description]").attr("content"),
    key,
  );
  const localPath = locale === "en" ? key : key.slice(3) || "/";
  if (
    locale !== "en" &&
    [
      "/privacy",
      "/terms",
      "/refund",
      "/changelog",
      "/ai-map-art-generator",
      "/gpx-route-art-generator",
    ].includes(localPath)
  ) {
    const original = load(read(routes.files[localPath].file));
    const body = localPath === "/changelog" ? "main ol" : "main";
    const paragraphs = (dom: typeof $) =>
      dom(body)
        .find("p, li")
        .toArray()
        .map((node) => dom(node).text().trim())
        .filter((s) => s.length > 85);
    const english = new Set(paragraphs(original));
    assert(
      !paragraphs($).some((s) => english.has(s)),
      key + " contains English paragraphs",
    );
    if (["/privacy", "/terms", "/refund"].includes(localPath))
      assert.equal($('main a[href="' + localPath + '"]').length, 1, key);
  }
  for (const lang of languages) {
    const path = localize(lang, localPath);
    assert.equal(
      $('link[hreflang="' + lang + '"]').attr("href"),
      origin + path,
      key,
    );
    assert(routes.files[path], path);
    if (sitemap.has(origin + key)) assert(sitemap.has(origin + path), path);
  }
  if ($("main article[lang]").length)
    assert.equal($("main article[lang]").first().attr("lang"), locale, key);
  assert.doesNotMatch(html, /ZXT\d+X|\{year\}|\b(?:ZQA|ZQB|ZQC)\b/i, key);
  const canonical = $("link[rel=canonical]").attr("href");
  assert.equal(canonical, origin + key, key);
  assert.equal($("link[rel=canonical]").length, 1, key);
  assert.equal(canonical, $('meta[property="og:url"]').attr("content"), key);
  assert(
    canonical?.startsWith(origin + "/") &&
      routes.files[new URL(canonical).pathname],
    key,
  );
  if (sitemap.has(origin + key)) assert.equal(canonical, origin + key);
  for (const script of $('script[type="application/ld+json"]'))
    assert(JSON.parse($(script).text())["@type"], key);
  for (const el of $(
    'link[hreflang],link[rel="stylesheet"],script[src],img[src],source[src],video[src],a[href]',
  )) {
    const link = $(el).attr("href") || $(el).attr("src") || "";
    assert(!/^\s*(javascript|data):/i.test(link), key);
    if (!link.startsWith("/") && !link.startsWith(origin + "/")) continue;
    const url = new URL(link, origin);
    const path = url.pathname.replace(/\/$/, "") || "/";
    if (
      url.origin !== origin ||
      routes.files[path] ||
      routes.redirects[path] ||
      routes.reserved.some((d) => path === d || path.startsWith(d + "/"))
    )
      continue;
    missing.add(path);
  }
  pages++;
}
assert.deepEqual([...missing], []);
for (const lang of languages) {
  const guide = load(read(routes.files[localize(lang, "/guides")].file));
  for (const { href } of lessons(lang)) {
    assert.equal(guide('a[href="' + href + '"]').length, 1, href);
    assert(videoPages.has(href), href);
  }
}
for (const name of Object.keys(videos))
  assert(
    [...videoPages].some((page) => page.endsWith("#video-" + name)),
    name,
  );
for (const lang of languages)
  for (const path of ["/blog/feed", "/gallery/feed.xml"]) {
    const entry = routes.files[localize(lang, path)];
    assert.match(entry.headers["content-type"], /^application\/rss\+xml/);
    const $ = load(read(entry.file), { xml: true });
    assert.equal(
      $("channel > language").text(),
      lang === "en" ? "en-us" : lang,
    );
    assert.equal(
      $("channel > link").text(),
      origin + localize(lang, path.split("/feed")[0]),
    );
    assert($("item").length > 0);
    for (const item of $("item")) {
      assert(!$(item).find("pubDate").text().includes("Invalid"));
      const link = new URL($(item).find("link").text());
      assert.equal(link.search, "");
      assert.equal($(item).find("guid").text(), link.href);
      assert(
        link.pathname.startsWith(localize(lang, path.split("/feed")[0]) + "/"),
      );
      assert(routes.files[link.pathname]);
    }
  }
// Exercise both empty feeds and the first cutover with synthetic articles only.
const pinPaths = new Set(history.paths);
const pinImages = new Set(history.images);
const afterCutover = (days: number) =>
  new Date(Date.parse(history.through) + days * 86400000)
    .toISOString()
    .slice(0, 10);
const fixture = (path: string, image: string, date = afterCutover(1)) => ({
  path,
  image: origin + image,
  date,
  title: "A & B",
  description: "A < B",
});
const samples = [
  fixture(history.paths[0], "/changed.jpg"),
  fixture("/blog/renamed", history.images[0] + "?v=2"),
  fixture("/gallery/old", "/old.jpg", history.through),
  fixture("/blog/later", "/future.jpg", afterCutover(3)),
  fixture("/blog/new", "/unique.jpg"),
  fixture("/gallery/other", "/unique.jpg", afterCutover(2)),
  fixture("/gallery/new", "/second.jpg"),
];
for (const group of ["blog", "gallery"] as const) {
  const path = "/pinterest/" + group + ".xml";
  const entry = routes.files[path];
  assert.match(entry.headers["content-type"], /^application\/rss\+xml/);
  assert(!sitemap.has(origin + path));
  const query =
    "?utm_source=pinterest&utm_medium=organic_social&utm_campaign=cs_2027q1&cs_placement=pin&utm_content=rss_" +
    group;
  const xml = read(entry.file);
  const $ = load(xml, { xml: true });
  assert.equal($("channel > language").text(), "en-us");
  assert.equal($("channel > [rel=self]").attr("href"), origin + path);
  assert(!xml.includes("Invalid Date"));
  for (const item of $("item")) {
    const guid = $(item).find("guid").text();
    const url = new URL(guid);
    const image = new URL($(item).find("enclosure").attr("url")!).pathname;
    assert.equal(url.origin, origin);
    assert(
      url.pathname.startsWith("/" + group + "/") &&
        !url.search &&
        routes.files[url.pathname],
    );
    assert(!pinPaths.has(url.pathname) && !pinImages.has(image));
    pinPaths.add(url.pathname);
    pinImages.add(image);
    assert.equal($(item).find("link").text(), guid + query);
    assert(
      Date.parse($(item).find("pubDate").text()) > Date.parse(history.through),
    );
  }
  const build = async (date: string) =>
    renderFeed(group, "en", samples, "pinterest", date).text();
  const empty = await build(history.through);
  assert(!empty.includes("<item>") && !empty.includes("Invalid Date"));
  const first = await build(afterCutover(2));
  assert.equal(first, await build(afterCutover(2)));
  assert(first.includes("&amp;utm_medium="));
  const parsed = load(first, { xml: true });
  const canonical = origin + "/" + group + "/new";
  assert.equal(parsed("item").length, 1);
  assert.equal(parsed("item > guid").text(), canonical);
  assert.equal(parsed("item > link").text(), canonical + query);
  assert.equal(
    parsed("item > pubDate").text(),
    new Date(afterCutover(1)).toUTCString(),
  );
}
const safe = article(
  "<script>bad()</script> [foo](javascript:bad) [test](//external.invalid) [price](/pricing)",
  "zh",
).html;
assert(
  !safe.includes("<script>") &&
    !safe.includes('href="javascript') &&
    !safe.includes('href="//'),
);
assert(safe.includes('href="/zh/pricing"'));
assert.throws(() => article(":::invalid\n:::", "en"));
console.log(
  "PASS",
  pages,
  "HTML pages,",
  sitemap.size,
  "sitemap entries, feeds, structured data, links and safe Markdown",
);
