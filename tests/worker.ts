import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(process.argv[2]);
const origin = "https://cartosketch-site.pages.dev";
const read = (name) => readFileSync(resolve(root, name));
const site = (await import(resolve(root, "_worker.js"))).default;
const routes = JSON.parse(read("../worker/generated.json"));
const sums = JSON.parse(read("../checksums.json"));
for (const [name, sum] of Object.entries(sums)) {
  assert.equal(
    createHash("sha256").update(read(name)).digest("hex"),
    sum,
    name,
  );
}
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
const cookie = { cookie: "demo=present" };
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

for (const path of routes.dynamic) {
  assert.equal((await visit(path)).status, 503);
  assert.equal((await visit(path, { method: "POST" })).status, 503);
}
for (const path of [
  "/.git/config",
  "/.env",
  "/_worker.js",
  "/src/pages/index.astro",
  "/unknown",
]) {
  assert.equal((await visit(path)).status, 404);
}
for (const path of ["/", "/zh/pricing", "/dash", "/missing"]) {
  assert.equal(
    (await site.fetch(new Request("https://example.com" + path), env)).status,
    403,
  );
}
console.log(
  "PASS",
  Object.keys(sums).length,
  "checksums, public routes, redirects and preview isolation",
);
