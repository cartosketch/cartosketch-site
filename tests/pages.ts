import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import site from "../pages/preview";
const root = resolve(process.argv[2]);
const origin = "https://preview.cartosketch-marketing.pages.dev";
const read = (name) => readFileSync(resolve(root, name));
const preview = process.env.PAGES_ENVIRONMENT === "pages-preview";
assert.equal(existsSync(resolve(root, "_worker.js")), preview);
for (const path of ["_headers", "_redirects", "404.html"])
  assert(read(path).length);
const routes = JSON.parse(read("../pages/generated.json"));
const sums = JSON.parse(read("../checksums.json"));
for (const [name, sum] of Object.entries(sums)) {
  assert.equal(
    createHash("sha256").update(read(name)).digest("hex"),
    sum,
    name,
  );
}

let calls = 0;
globalThis.fetch = async () => {
  calls++;
  throw new Error("unexpected network access");
};
const env = {
  ASSETS: {
    async fetch(req) {
      const url = new URL(req.url);
      assert(!url.search && !req.headers.has("cookie"));
      return new Response(
        req.method === "HEAD"
          ? null
          : read(routes.files[url.pathname]?.file || url.pathname.slice(1)),
      );
    },
  },
};
function visit(path, opt = {}, settings = env) {
  return site.fetch(new Request(origin + path, opt), settings);
}
const cookie = { cookie: "fixture=test" };
const crawlers = [
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Claude-Web",
  "anthropic-ai",
];
const policy = read("robots.txt").toString();
for (const agent of crawlers) {
  assert(policy.includes("User-agent: " + agent + "\nDisallow: /\n"), agent);
  const headers = {
    "User-Agent":
      "Mozilla/5.0 (compatible; " +
      agent.toLowerCase() +
      "/1.0; +https://example.com/)",
  };
  const rules = await visit("/robots.txt?check=1", { headers });
  assert.equal(rules.status, 200);
  assert.equal(await rules.text(), policy);
  for (const path of [
    "/",
    "/zh/guides/?utm_source=example",
    "/gallery/watercolor-map-art",
    "/llms.txt",
    "/sitemap.xml",
    "/blog/feed",
    "/favicon.ico",
    "/content-examples/2026-12/world/prague.webp",
  ]) {
    for (const method of ["GET", "HEAD"]) {
      const denied = await visit(
        path,
        { method, headers },
        {
          ...env,
          ASSETS: {
            fetch() {
              throw Error("Unexpected asset read");
            },
          },
        },
      );
      assert.equal(denied.status, 403, agent + path);
      assert.match(denied.headers.get("cache-control"), /no-store/);
      assert.equal(denied.headers.get("set-cookie"), null);
      assert.equal(await denied.text(), "");
    }
  }
  assert.equal((await visit("/dash", { headers }, env)).status, 503);
}
for (const agent of [
  "Googlebot",
  "GPTBot",
  "Claude-Agent",
  "NotClaudeBot",
  "ClaudeBotany",
  "Mozilla/5.0",
]) {
  assert.equal(
    (await visit("/guides", { headers: { ...cookie, "User-Agent": agent } }))
      .status,
    200,
    agent,
  );
}
assert.equal(calls, 0);
for (const [path, entry] of Object.entries(routes.files)) {
  const r = await visit(path + "?t=1", { headers: cookie });
  assert.equal(r.status, 200, path);
  assert.equal(r.headers.has("set-cookie"), false);
  if (entry.file.endsWith(".html"))
    assert.match(r.headers.get("cache-control"), /no-store/);
  for (const [k, v] of Object.entries(entry.headers))
    assert.equal(r.headers.get(k), v);
  assert.equal(
    createHash("sha256")
      .update(new Uint8Array(await r.arrayBuffer()))
      .digest("hex"),
    sums[entry.file],
  );
}
for (const rules of [routes.redirects, routes.prefixes]) {
  const suffix = rules === routes.prefixes ? "overview" : "";
  for (const [path, rule] of Object.entries(rules)) {
    const r = await visit(path + suffix + "?x=1&x=2");
    assert.equal(r.status, rule.status, path);
    assert.equal(r.headers.get("location"), rule.to + suffix + "?x=1&x=2");
  }
}

for (const path of ["/dash", "/api/example", "/r/sample", "/login", "/up"])
  assert.equal((await visit(path)).status, 503);
assert.equal((await visit("/internal/example")).status, 404);
assert.equal(calls, 0);
console.log(
  "PASS",
  Object.keys(sums).length,
  "checksums, static routes, redirects and preview isolation",
);
