import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const local = "http://127.0.0.1:8907";
const base = process.argv[2] || local;
assert(
  base === local ||
    /^https:\/\/[a-f0-9]+\.cartosketch-marketing\.pages\.dev$/.test(base),
);
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({ locale: "en-US" });
  const metrics = [];
  const errors = [];
  const videoRequests = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const critical = ["document", "script", "stylesheet"];
  page.on("response", (response) => {
    if (
      response.url().startsWith(base + "/") &&
      critical.includes(response.request().resourceType()) &&
      !response.ok()
    )
      errors.push(response.status() + " " + new URL(response.url()).pathname);
  });
  await page.route("**/*", async (route) => {
    const req = route.request();
    if (
      /^https:\/\/(?:[\w-]+\.)*(?:youtube(?:-nocookie)?|ytimg)\.com\//.test(
        req.url(),
      )
    ) {
      videoRequests.push(req.url());
      return route.fulfill({
        status: 503,
        contentType: "text/html",
        body: "Player unavailable",
      });
    }
    if (!req.url().startsWith(base + "/")) return route.abort();
    if (new URL(req.url()).pathname === "/api/v1/analytics/site") {
      assert.equal(req.method(), "POST");
      assert(!req.headers().referer);
      metrics.push(req.postDataJSON());
      return route.fulfill({ status: 204 });
    }
    if (
      base === local ||
      !critical.includes(req.resourceType()) ||
      req.method() !== "GET"
    )
      return route.continue();
    // Assets on a fresh Pages deployment can reach Chrome's edge after the HTML.
    for (let attempt = 0; ; attempt++) {
      const response = await route.fetch({ maxRedirects: 0, timeout: 12000 });
      if (response.status() !== 404 || attempt === 6)
        return route.fulfill({ response });
      console.warn(
        "Preview 404 in Chrome",
        new URL(req.url()).pathname,
        attempt + 1,
      );
      await response.dispose();
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  });
  await page.goto(base + "/zh/pricing?utm_source=private-marker");
  assert.equal(metrics.length, 0);
  await page.locator("button[data-consent=granted]").click();
  await page.waitForFunction(() => !!sessionStorage.getItem("cs-visit"));
  const id = await page.evaluate(() => sessionStorage.getItem("cs-visit"));
  const clicked = page.waitForResponse(
    (r) =>
      r.url().endsWith("/api/v1/analytics/site") &&
      r.request().postDataJSON().event === "marketing_cta_click",
  );
  await page.evaluate(() => {
    const a = document.querySelector('main a[href="/dash/billing"]');
    a.addEventListener("click", (e) => e.preventDefault());
    a.click();
  });
  await clicked;
  assert.deepEqual(metrics.map((x) => x.event).sort(), [
    "Marketing Page Viewed",
    "marketing_cta_click",
    "pricing_page_view",
  ]);
  assert(
    metrics.every(
      (x) => x.locale === "zh" && x.visit === id && x.page === "pricing",
    ),
  );
  assert.equal(
    metrics.find((x) => x.event === "marketing_cta_click").subject,
    "dashboard",
  );
  const view = page.waitForResponse(
    (r) =>
      r.url().endsWith("/api/v1/analytics/site") &&
      r.request().postDataJSON().landing === "world_product",
  );
  await page.goto(
    base + "/real-world-minecraft-generator?query=private-marker",
    { referer: "https://www.google.com/search?q=private-marker" },
  );
  await view;
  assert.equal(metrics.at(-1).source, "google.com");
  assert.notEqual(metrics.at(-1).visit, id);
  assert(!JSON.stringify(metrics).includes("private-marker"));
  await page.locator("#site-footer .cookie-preferences-link").click();
  assert(await page.locator("#cookie-consent").isVisible());
  assert.equal(
    await page.evaluate(() => sessionStorage.getItem("cs-visit")),
    null,
  );
  await page.goto(base + "/?utm_source=preview");
  assert.deepEqual(errors, []);
  await page.locator("button[data-consent=denied]").click({ timeout: 5000 });
  await page.waitForTimeout(100);
  assert.equal(metrics.length, 4);
  for (const locale of ["en", "pt", "es"]) {
    const landing =
      (locale === "en" ? "" : "/" + locale) + "/real-world-minecraft-generator";
    await page.evaluate(() =>
      localStorage.setItem("cs-analytics-consent", "granted"),
    );
    const viewed = () =>
      page.waitForRequest(
        (r) =>
          r.url().endsWith("/api/v1/analytics/site") &&
          r.postDataJSON().event === "Marketing Page Viewed",
      );
    const request = viewed();
    await page.goto(
      base +
        landing +
        "?utm_source=youtube&utm_medium=organic_social&utm_campaign=cs_2027q1&utm_content=c03&cs_placement=video&unused=private-marker",
    );
    const data = (await request).postDataJSON();
    assert.equal(data.locale, locale);
    assert.equal(data.context.session_source, "youtube");
    assert.equal(data.context.utm_content, "c03");
    assert.equal(data.context.entry_landing, "world_product");
    const follow = viewed();
    await page.goto(base + "/pricing", { referer: base + landing });
    const next = (await follow).postDataJSON();
    assert.equal(next.visit, data.visit);
    assert.deepEqual(next.context, data.context);
    const profile = viewed();
    await page.goto(
      base +
        landing +
        "?utm_source=instagram&utm_medium=organic_social&utm_campaign=cs_2027q1&cs_placement=profile&utm_content=private-marker",
    );
    const shared = (await profile).postDataJSON();
    assert.notEqual(shared.visit, data.visit);
    assert.equal(shared.context.placement, "profile");
    assert(!shared.context.utm_content);
    assert(!JSON.stringify(shared).includes("private-marker"));
    assert(
      !(
        await page.evaluate(() =>
          JSON.stringify([localStorage, sessionStorage]),
        )
      ).includes("private-marker"),
    );
  }
  for (const [group, source, placement, content, valid] of [
    ["blog", "pinterest", "pin", "rss_blog", true],
    ["gallery", "pinterest", "pin", "rss_gallery", true],
    ["blog", "pinterest", "pin", "c01", true],
    ["blog", "youtube", "pin", "rss_blog", false],
    ["gallery", "pinterest", "story", "rss_gallery", false],
    ["blog", "pinterest", "pin", "rss_private", false],
  ]) {
    const request = page.waitForRequest(
      (r) =>
        r.url().endsWith("/api/v1/analytics/site") &&
        r.postDataJSON().event === "Marketing Page Viewed",
    );
    await page.goto(
      base +
        "/" +
        group +
        "?utm_source=" +
        source +
        "&utm_medium=organic_social&utm_campaign=cs_2027q1&cs_placement=" +
        placement +
        "&utm_content=" +
        content,
    );
    const { context } = (await request).postDataJSON();
    assert.equal(context.session_source, source);
    assert.equal(context.utm_content, valid ? content : undefined);
    assert.equal(context.placement, valid ? placement : undefined);
  }
  await page.goto(base + "/real-world-minecraft-generator");
  await page.evaluate(() =>
    localStorage.setItem("cs-analytics-consent", "denied"),
  );
  console.log(
    "PASS anonymous Mixpanel consent, pricing, CTA, withdrawal and payload minimization",
  );
  assert.equal(
    await page.evaluate(() => localStorage.getItem("cs-analytics-consent")),
    "denied",
  );
  await page.locator(".theme-toggle").first().click();
  assert.equal(await page.locator("html").getAttribute("class"), "");
  for (const granted of [false, true]) {
    await page.goto(
      base + "/zh/guides/create-a-3d-city-diorama?test=private-marker",
    );
    const card = page.locator("#video-london");
    assert.equal(await card.locator("iframe").count(), 0);
    assert.equal(videoRequests.length, Number(granted));
    await page.evaluate((yes) => {
      if (yes) localStorage.setItem("cs-analytics-consent", "granted");
      window.videoEvents = [];
      window.gtag = (...event) => window.videoEvents.push(event);
    }, granted);
    const embed = page.waitForRequest((r) =>
      r.url().includes("youtube-nocookie.com/embed/"),
    );
    await card.locator("[data-player]").press("Enter");
    assert.equal(
      (await embed).url(),
      "https://www.youtube-nocookie.com/embed/YZxatXWDf-A?autoplay=1",
    );
    assert.equal(await card.locator("iframe").count(), 1);
    assert(await card.locator("a:not([data-chapter])").isVisible());
    await card
      .locator("[data-chapter]")
      .first()
      .evaluate((el) => {
        document.addEventListener("click", (e) => e.preventDefault(), {
          once: true,
        });
        el.click();
      });
    const events = await page.evaluate(() => window.videoEvents);
    assert.deepEqual(
      events.map((event) => event[1]),
      granted ? ["video_player_request", "video_link_click"] : [],
    );
    assert(!JSON.stringify(events).includes("private-marker"));
    await page.evaluate(() =>
      localStorage.setItem("cs-analytics-consent", "denied"),
    );
  }
  for (const path of [
    "/zh/blog/recognize-a-city-in-three-map-styles",
    "/ar/gallery/watercolor-map-art",
    "/zh/blog/lucerne-chapel-bridge-diorama-or-world",
    "/de/use-cases/cycling-posters",
    "/use-cases/minecraft-neighborhoods",
  ]) {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto(base + path);
    const cards = page.locator("[data-video]");
    assert(await cards.count(), path);
    assert(
      await cards.evaluateAll((nodes) =>
        nodes.every(
          (n) =>
            n.scrollWidth <= n.clientWidth + 1 &&
            n.getBoundingClientRect().right <= innerWidth + 1,
        ),
      ),
      path,
    );
  }
  assert.equal(videoRequests.length, 2);
  console.log(
    "PASS video consent, keyboard, deferred loading, unavailable player, fallback and mobile RTL",
  );
  await page.setViewportSize({ width: 1280, height: 800 });
  for (const locale of [
    "en",
    "zh",
    "ar",
    "de",
    "fr",
    "es",
    "it",
    "pt",
    "ko",
    "ja",
  ]) {
    await page.goto(base + (locale === "en" ? "/" : "/" + locale));
    const hero = page.locator("[data-home-hero]");
    for (const width of [1280, 390]) {
      await page.setViewportSize({ width, height: 844 });
      const paths = await hero.evaluate(async (section) => {
        const photos = Array.from(section.querySelectorAll("img"));
        await Promise.all(photos.map((img) => img.decode()));
        return [
          ...photos,
          ...section.querySelectorAll('a[href^="/dash/"]'),
        ].map((node) => {
          node.scrollIntoView({ block: "center", behavior: "instant" });
          const box = node.getBoundingClientRect();
          const hit = document.elementFromPoint(
            box.left + box.width / 2,
            box.top + box.height / 2,
          );
          return hit?.closest("a")?.getAttribute("href");
        });
      });
      const prefix = locale === "en" ? "" : "/" + locale;
      assert.deepEqual(
        paths,
        [
          prefix + "/guides/create-a-3d-city-diorama",
          prefix + "/real-world-minecraft-generator#planet-samples",
          "/dash/dioramas/new",
          "/dash/worlds/new",
          "/dash/maps/new",
          "/dash/routes/new",
          "/dash/photos/new",
          "/dash/chats",
        ],
        locale + " " + width,
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        locale + " " + width,
      );
    }
    const toggle = page.locator("#mobile-navigation summary");
    const menu = page.locator("#mobile-navigation nav");
    const prefix = locale === "en" ? "" : "/" + locale;
    await toggle.click();
    assert(await menu.isVisible(), locale);
    assert.deepEqual(
      await menu
        .locator("a:visible")
        .evaluateAll((links) => links.map((a) => a.pathname)),
      [
        prefix || "/",
        ...[
          "/gallery",
          "/use-cases",
          "/guides",
          "/blog",
          "/about",
          "/pricing",
          "/login",
        ].map((path) => prefix + path),
      ],
      locale,
    );
    await page.keyboard.press("Escape");
    assert(await menu.isHidden());
    assert(await toggle.evaluate((el) => el === document.activeElement));
    await page.setViewportSize({ width: 1280, height: 800 });
    assert(await toggle.isHidden());
    assert.equal(await page.locator("#site-header nav:visible a").count(), 6);
    const next = page.locator(".comparison-selector-btn").nth(1);
    const title = await next.getAttribute("data-title");
    const description = await next.getAttribute("data-desc");
    assert(title && description, locale);
    if (locale !== "en") assert(!title.startsWith("Stage 2:"), locale);
    await next.evaluate((button) => button.click());
    await page.waitForFunction(
      ([title, description]) =>
        document.querySelector("#comparison-title")?.textContent === title &&
        document.querySelector("#comparison-desc")?.textContent === description,
      [title, description],
      { timeout: 4000 },
    );
  }
  console.log(
    "PASS homepage examples, image links and creation targets in ten languages on desktop and mobile",
  );
  for (const [prefix, width] of [
    ["/zh", 390],
    ["/ar", 320],
  ]) {
    await page.setViewportSize({ width, height: 700 });
    await page.goto(base + prefix + "/new-year-2027");
    const toggle = page.locator("#mobile-navigation summary");
    const menu = page.locator("#mobile-navigation nav");
    const languages = page.locator("#site-languages");
    await toggle.click();
    await page.locator(".locale-dropdown-btn").click();
    assert(await menu.isHidden());
    assert(await languages.isVisible());
    await toggle.click();
    assert(await languages.isHidden());
    await menu.locator('a[href="' + prefix + '/guides"]').click();
    await page.waitForURL(base + prefix + "/guides");
    await toggle.click();
    assert.equal(
      await menu.locator('[aria-current="page"]').getAttribute("href"),
      prefix + "/guides",
    );
    await page.mouse.click(2, 100);
    assert(await menu.isHidden());
  }
  console.log(
    "PASS mobile navigation, local links, dropdowns, dismissal and RTL",
  );
  for (const [prefix, width] of [
    ["", 1280],
    ["/zh", 390],
    ["/ar", 320],
    ["/de", 768],
  ]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(base + prefix + "/new-year-2027");
    const stamps = page.locator("#city-picker button");
    await stamps.last().waitFor({ timeout: 5000 });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    assert.equal(
      await page.locator("#miniature").getAttribute("src"),
      "/new-year-2027/new-york.webp",
    );
    await stamps.first().click();
    await page
      .locator(
        '#city-picker button[aria-pressed=true][data-src$="sydney.webp"]',
      )
      .waitFor({ timeout: 4000 });
    await stamps.first().press(prefix === "/ar" ? "ArrowLeft" : "ArrowRight");
    await page
      .locator('#miniature[src$="rome.webp"]')
      .waitFor({ timeout: 4000 });
    assert.equal(
      await page.locator("#story").textContent(),
      await stamps.nth(1).getAttribute("data-story"),
    );
    assert.equal(
      await page.locator("#city-picker [aria-pressed=true]").count(),
      1,
    );
  }
  console.log(
    "PASS New Year postcards, city selection and keyboard navigation including RTL",
  );
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(base + "/gallery/watercolor-map-art");
  const slider = page.locator("[data-image-comparison-slider]").first();
  await slider.evaluate((e) => {
    e.value = "29";
    e.dispatchEvent(new Event("input"));
  });
  assert.equal(
    await page
      .locator("[data-image-comparison]")
      .first()
      .evaluate((e) => e.style.getPropertyValue("--comparison-position")),
    "29%",
  );
  await page.goto(base + "/guides");
  await page.locator("#guides-search").fill("youtube");
  assert.equal(await page.locator('a[href*="#video-"]:visible').count(), 5);
  await page.locator("#guides-search").fill("nonexistent-guides-fixture");
  assert.equal(
    await page.locator("[data-guides-search-item]:visible").count(),
    0,
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base + "/ar");
  assert.equal(await page.locator("html").getAttribute("dir"), "rtl");
  await page.locator("[data-marketing-lightbox-trigger]").first().click();
  await page
    .locator("[data-marketing-lightbox-close]")
    .first()
    .waitFor({ state: "visible", timeout: 4000 });
  await page.keyboard.press("Escape");
  for (const [prefix, width] of [
    ["/zh", 390],
    ["/ar", 390],
    ["", 1280],
  ]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(base + prefix + "/real-world-minecraft-generator");
    const intro = page.locator("#world");
    assert.equal(
      await intro.locator("[data-world-pricing] a").getAttribute("href"),
      "/dash/worlds/new",
    );
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    if (base === local) {
      await intro.locator("img").evaluate((img) => img.decode());
      await intro.locator("button").click();
      await page
        .locator("[data-marketing-lightbox-image]")
        .waitFor({ state: "visible" });
      await page.keyboard.press("Escape");
      const planets = page.locator(
        'section[aria-labelledby="planet-samples"] button',
      );
      assert.equal(await planets.count(), 2);
      for (const button of await planets.all()) {
        await button.scrollIntoViewIfNeeded();
        await button.locator("img").evaluate((img) => img.decode());
        await button.click();
        const zoom = page.locator("[data-marketing-lightbox-image]");
        await zoom.waitFor({ state: "visible" });
        assert.equal(
          await zoom.getAttribute("src"),
          await button.getAttribute("data-src"),
        );
        await page.keyboard.press("Escape");
      }
      const formats = page.locator("[data-world-pricing] [data-world-formats]");
      assert(await formats.getByText(/Luanti/).isVisible());
      const badge = formats.locator("[data-experimental]");
      assert(await badge.isVisible());
      assert.match(await badge.locator("..").innerText(), /Bedrock/);
      assert(await formats.evaluate((el) => el.scrollWidth <= el.clientWidth));
      await page.goto(base + prefix + "/guides/create-with-ai-chat");
      await page.locator('article a[href$="#bedrock-luanti"]').click();
      await page.locator("#bedrock-luanti").waitFor({ state: "visible" });
      await page.waitForLoadState("load");
      assert(
        await page
          .locator("article")
          .getByText("map.sqlite", { exact: true })
          .isVisible(),
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      const preview = page.locator("article figure img");
      await preview.scrollIntoViewIfNeeded();
      await preview.evaluate((img) => img.decode());
      await preview.click();
      await page
        .locator("[data-marketing-lightbox-image]")
        .waitFor({ state: "visible" });
      await page.keyboard.press("Escape");
    }
  }
  if (base === local) {
    for (const [prefix, width] of [
      ["", 1280],
      ["/zh", 390],
      ["/ar", 390],
    ]) {
      await page.setViewportSize({ width, height: 844 });
      for (const path of [
        "/guides/choose-your-first-project",
        "/use-cases",
        "/use-cases/travel-photo-illustration",
      ]) {
        await page.goto(base + prefix + path);
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          prefix + path,
        );
      }
      const pan = page.locator('[aria-labelledby="florence-framing"]');
      await pan.press("End");
      const frames = page.locator("figure:has(#florence-framing) img");
      assert.equal(await frames.count(), 2);
      for (const [index, img] of (await frames.all()).entries()) {
        await img.scrollIntoViewIfNeeded();
        await img.evaluate((el) => el.decode());
        const box = await img.boundingBox();
        assert(Math.abs(box.width / box.height - (index ? 0.8 : 1)) < 0.01);
        assert.match(
          await img.evaluate((el) => getComputedStyle(el).objectPosition),
          /^100%/,
        );
      }
      for (const guide of [
        "create-a-3d-city-diorama",
        "choose-a-diorama-area",
        "turn-a-travel-photo-into-art",
        "create-with-ai-chat",
        "turn-your-marathon-gpx-into-wall-art",
        "edit-map-art-with-ai-chat",
      ]) {
        await page.goto(base + prefix + "/guides/" + guide);
        const examples = page.locator('article img[src*="/2026-12/studio/"]');
        assert((await examples.count()) > 0, guide);
        for (const img of await examples.all()) {
          await img.scrollIntoViewIfNeeded();
          await img.evaluate((el) => el.decode());
        }
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          prefix + guide,
        );
      }
    }
    console.log("PASS Studio screenshots, desktop, mobile and RTL");
  }
  if (base === local) {
    for (const prefix of ["", "/pt", "/es"]) {
      for (const slug of ["neighborhoods", "landmark-builds", "real-terrain"]) {
        await page.goto(base + prefix + "/use-cases/minecraft-" + slug);
        const walk = page.locator("[data-world-walk]");
        const pins = walk.locator("a[data-stop]");
        assert.equal(await pins.count(), 3);
        for (const width of [1366, 390]) {
          await page.setViewportSize({ width, height: 844 });
          assert(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
          );
          // Keep the image centre available for the existing zoom control.
          await walk.locator("[data-marketing-lightbox-trigger]").click();
          await page
            .locator("[data-marketing-lightbox-image]")
            .waitFor({ state: "visible" });
          await page.keyboard.press("Escape");
          for (const [i, pin] of (await pins.all()).entries()) {
            await pin.click();
            assert.equal(new URL(page.url()).hash, "#stop-" + (i + 1));
            assert.equal(await walk.locator("li:target").count(), 1);
          }
        }
      }
    }
    console.log(
      "PASS World case markers, zoom and mobile layout in EN, PT and ES",
    );
  }
  assert.deepEqual(errors, []);
  console.log("PASS World on desktop, mobile and RTL");
  console.log(
    "PASS Chrome consent, theme, comparison slider, guide search, mobile RTL and lightbox",
  );
} finally {
  await browser.close();
}
