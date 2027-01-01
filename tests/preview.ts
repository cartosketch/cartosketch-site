import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
const dir = process.argv[3] ? process.argv[3] + "/" : "";
const base = process.argv[2] || "http://127.0.0.1:8907";
const local = base === "http://127.0.0.1:8907";
assert(
  local || /^https:\/\/[\w-]+\.cartosketch-marketing\.pages\.dev$/.test(base),
);
async function visit(path: string, expected: number) {
  // New Pages URLs can serve the root before all other paths are ready.
  const fetchOnce = async () => {
    const res = await fetch(base + path, {
      redirect: "manual",
      signal: AbortSignal.timeout(12000),
    });
    assert(!res.headers.has("set-cookie"), path);
    return res;
  };
  let res = await fetchOnce();
  if (!local && expected !== 404) {
    for (let retry = 1; retry <= 6 && res.status === 404; retry++) {
      console.warn("Preview returned 404, retrying", path, retry);
      await res.body?.cancel();
      await Bun.sleep(2000);
      res = await fetchOnce();
    }
  }
  assert.equal(res.status, expected, path);
  if (
    expected === 200 &&
    res.headers.get("content-type")?.includes("text/html")
  ) {
    assert.match(res.headers.get("cache-control") || "", /no-store/);
    assert.match(res.headers.get("x-robots-tag") || "", /noindex/);
  }
  return res;
}
for (const name of [
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Claude-Web",
  "anthropic-ai",
]) {
  const headers = { "user-agent": name + "/1.0" };
  const res = await fetch(base + "/zh/guides", { headers, redirect: "manual" });
  assert.equal(res.status, 403, name);
  assert.match(res.headers.get("cache-control") || "", /no-store/);
  const policy = await fetch(base + "/robots.txt", { headers });
  assert.equal(policy.status, 200);
  assert(
    (await policy.text()).includes("User-agent: " + name + "\nDisallow: /"),
  );
}
for (const path of [
  "/login",
  "/dash",
  "/api",
  "/api/example/nested",
  "/auth/github",
  "/webhooks/polar",
  "/up",
  "/p2-assets/app.js",
])
  await visit(path, 503);
for (const path of [
  "/internal/example",
  "/.env",
  "/src/components/Home.astro",
  "/_worker.js",
  "/not-a-page",
])
  await visit(path, 404);
const redirect = await visit("/en/pricing?x=1&x=2", 301);
assert.equal(
  new URL(redirect.headers.get("location")!, base).pathname +
    new URL(redirect.headers.get("location")!, base).search,
  "/pricing?x=1&x=2",
);
const files = JSON.parse(
  readFileSync(dir + "pages/generated.json", "utf8"),
).files;
const sums = JSON.parse(readFileSync(dir + "checksums.json", "utf8"));
const pages = local
  ? Object.keys(files)
  : [
      "/",
      "/ar",
      "/zh/pricing",
      "/de/blog",
      "/guides",
      "/gallery/watercolor-map-art",
      "/sitemap.xml",
      "/llms.txt",
      "/gallery/feed.xml",
      "/blog/feed",
      "/pinterest/blog.xml",
      "/pinterest/gallery.xml",
      ...Object.keys(files).filter((k) => k.startsWith("/_astro/")),
    ];
const count = pages.length;
await Promise.all(
  Array.from({ length: local ? 8 : 3 }, async () => {
    while (pages.length) {
      const key = pages.pop()!;
      const response = await visit(key, 200);
      const bytes = await response.arrayBuffer();
      assert.equal(
        createHash("sha256").update(new Uint8Array(bytes)).digest("hex"),
        sums[files[key].file],
        key,
      );
    }
  }),
);
console.log(
  "PASS",
  count,
  "Pages routes, noindex, redirect queries, origin isolation and artifact checksums",
);
