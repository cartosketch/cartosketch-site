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
  const errors = [];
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
    if (!req.url().startsWith(base + "/")) return route.abort();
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
  await page.goto(base + "/?utm_source=preview");
  assert.deepEqual(errors, []);
  await page.locator("button[data-consent=denied]").click({ timeout: 5000 });
  assert.equal(
    await page.evaluate(() => localStorage.getItem("cs-analytics-consent")),
    "denied",
  );
  await page.locator(".theme-toggle").first().click();
  assert.equal(await page.locator("html").getAttribute("class"), "");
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
      await page.goto(base + prefix + "/guides/create-with-ai-chat");
      await page.locator('article a[href$="#bedrock-luanti"]').click();
      await page.locator("#bedrock-luanti").waitFor({ state: "visible" });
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
  assert.deepEqual(errors, []);
  console.log("PASS World on desktop, mobile and RTL");
  console.log(
    "PASS Chrome consent, theme, comparison slider, guide search, mobile RTL and lightbox",
  );
} finally {
  await browser.close();
}
